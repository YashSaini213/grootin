import { useEffect, useRef, useState } from 'react'
import {
  createCoverThumbnail, createReleaseForm, createTrack, inspectCover, MAX_TRACKS,
  readSaved, validateRelease,
} from './releaseModel'

export function useReleaseForm() {
  const [form, setForm] = useState(() => {
    const defaults = createReleaseForm()
    const saved = readSaved('grootin_form', {})
    return {
      ...defaults, ...saved,
      tracks: (saved?.tracks?.length ? saved.tracks : defaults.tracks)
        .map((track) => ({ ...track, id: track.id || crypto.randomUUID() })),
    }
  })
  const [releases, setReleases] = useState(() => readSaved('grootin_releases', []))
  const [coverFile, setCoverFile] = useState(null)
  const [coverPreview, setCoverPreview] = useState('')
  const [coverError, setCoverError] = useState('')
  const [attemptedSubmit, setAttemptedSubmit] = useState(false)
  const [success, setSuccess] = useState(false)
  const [isSubmitting, setSubmitting] = useState(false)
  const uploadVersion = useRef(0)
  const submitting = useRef(false)

  useEffect(() => {
    try {
      localStorage.setItem('grootin_form', JSON.stringify(form))
    } catch (error) {
      console.warn('Could not save release draft.', error)
    }
  }, [form])

  useEffect(() => {
    try {
      localStorage.setItem('grootin_releases', JSON.stringify(releases))
    } catch (error) {
      console.warn('Could not save releases.', error)
    }
  }, [releases])

  useEffect(() => () => {
    if (coverPreview) URL.revokeObjectURL(coverPreview)
  }, [coverPreview])

  function updateField(field, value) {
    setSuccess(false)
    setForm((previous) => ({ ...previous, [field]: value }))
  }

  function changeReleaseType(releaseType) {
    setSuccess(false)
    setForm((previous) => ({
      ...previous,
      releaseType,
      tracks: releaseType === 'Single' ? previous.tracks.slice(0, 1)
        : previous.tracks.length < 2 ? [...previous.tracks, createTrack()] : previous.tracks,
    }))
  }

  function updateTrack(id, field, value) {
    setSuccess(false)
    setForm((previous) => ({
      ...previous,
      tracks: previous.tracks.map((track) => track.id === id ? { ...track, [field]: value } : track),
    }))
  }

  function addTrack() {
    setForm((previous) => previous.releaseType === 'EP' && previous.tracks.length < MAX_TRACKS
      ? { ...previous, tracks: [...previous.tracks, createTrack()] } : previous)
    setSuccess(false)
  }

  function removeTrack(id) {
    setForm((previous) => previous.releaseType === 'EP' && previous.tracks.length > 2
      ? { ...previous, tracks: previous.tracks.filter((track) => track.id !== id) } : previous)
    setSuccess(false)
  }

  function deleteRelease(id) {
    setReleases((previous) => previous.filter((release) => release.id !== id))
    setSuccess(false)
  }

  async function selectCover(file) {
    if (!file) return
    const version = ++uploadVersion.current
    setSuccess(false)
    setCoverFile(null)
    setCoverPreview('')
    setCoverError('')
    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      setCoverError('Only JPG and PNG images are accepted.')
      return
    }
    try {
      const valid = await inspectCover(file)
      if (version !== uploadVersion.current) return
      if (!valid) {
        setCoverError('Image must be square and at least 3000 × 3000 pixels.')
        return
      }
      setCoverFile(file)
      setCoverPreview(URL.createObjectURL(file))
    } catch {
      if (version === uploadVersion.current) setCoverError('Unable to read this image.')
    }
  }

  const errors = validateRelease(form, coverFile, coverError)

  async function submit(event) {
    event.preventDefault()
    if (submitting.current) return
    setAttemptedSubmit(true)
    if (Object.keys(errors).length) {
      requestAnimationFrame(() => {
        const field = document.querySelector('[data-release-error="true"]')
        field?.scrollIntoView({ behavior: 'smooth', block: 'center' })
        field?.querySelector('input:not([type="hidden"]), button')?.focus({ preventScroll: true })
      })
      return
    }
    submitting.current = true
    setSubmitting(true)
    try {
      const coverThumbnail = await createCoverThumbnail(coverFile)
      const release = {
        ...form, id: Date.now(), title: form.title.trim(), artist: form.artist.trim(),
        coverThumbnail, status: 'Submitted',
      }
      setReleases((previous) => [release, ...previous])
      setForm(createReleaseForm())
      ++uploadVersion.current
      setCoverFile(null)
      setCoverPreview('')
      setCoverError('')
      setAttemptedSubmit(false)
      setSuccess(true)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch {
      setCoverError('Could not create cover thumbnail. Please upload again.')
      setCoverFile(null)
      setCoverPreview('')
    } finally {
      submitting.current = false
      setSubmitting(false)
    }
  }

  return {
    form, releases, coverFile, coverPreview, coverError, success, isSubmitting,
    errors: attemptedSubmit ? errors : {}, isValid: !Object.keys(errors).length,
    issueCount: Object.keys(errors).length, updateField, changeReleaseType,
    updateTrack, addTrack, removeTrack, deleteRelease, selectCover, submit,
  }
}
