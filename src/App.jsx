
import { useEffect, useState } from 'react'
import {
  Upload,
  Plus,
  Trash2,
  Disc3,
  Music2,
} from 'lucide-react'

const PLATFORMS = [
  'Spotify',
  'Apple Music',
  'JioSaavn',
  'YouTube Music',
  'Amazon Music',
]

const STORE_LOGOS = {
  Spotify: '/logos/spotify.png',
  'Apple Music': '/logos/apple-music.png',
  JioSaavn: '/logos/jiosaavn.png',
  'YouTube Music': '/logos/youtube-music.svg',
  'Amazon Music': '/logos/amazon-music.png',
}

const INITIAL_FORM = {
  title: '',
  artist: '',
  genre: '',
  releaseType: 'Single',
  releaseDate: '',
  tracks: [
    {
      title: '',
      isrc: '',
      explicit: 'No',
    },
  ],
  stores: [],
}

const getSavedData = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}

const getMinimumDate = () => {
  const date = new Date()
  date.setDate(date.getDate() + 7)

  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

// Create a small thumbnail for the submitted release
const createCoverThumbnail = (file) => {
  return new Promise((resolve, reject) => {
    const image = new Image()
    const imageURL = URL.createObjectURL(file)

    image.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = 160
      canvas.height = 160

      const context = canvas.getContext('2d')

      if (!context) {
        URL.revokeObjectURL(imageURL)
        reject(new Error('Could not create thumbnail.'))
        return
      }

      context.drawImage(image, 0, 0, 160, 160)

      URL.revokeObjectURL(imageURL)

      resolve(canvas.toDataURL('image/jpeg', 0.65))
    }

    image.onerror = () => {
      URL.revokeObjectURL(imageURL)
      reject(new Error('Could not read cover image.'))
    }

    image.src = imageURL
  })
}

function App() {
  const [form, setForm] = useState(() => {
    const saved = getSavedData('grootin_form', INITIAL_FORM)

    return {
      ...INITIAL_FORM,
      ...saved,
    }
  })

  const [releases, setReleases] = useState(() =>
    getSavedData('grootin_releases', [])
  )

  const [coverFile, setCoverFile] = useState(null)
  const [coverPreview, setCoverPreview] = useState('')
  const [coverError, setCoverError] = useState('')
  const [success, setSuccess] = useState(false)
  const [attemptedSubmit, setAttemptedSubmit] = useState(false)

  // Save form progress
  useEffect(() => {
    localStorage.setItem('grootin_form', JSON.stringify(form))
  }, [form])

  // Save submitted releases
  useEffect(() => {
    localStorage.setItem(
      'grootin_releases',
      JSON.stringify(releases)
    )
  }, [releases])

  // Cover preview
  useEffect(() => {
    if (!coverFile) {
      setCoverPreview('')
      return
    }

    const imageURL = URL.createObjectURL(coverFile)
    setCoverPreview(imageURL)

    return () => URL.revokeObjectURL(imageURL)
  }, [coverFile])

  // Update release details
  const updateField = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  // Change release type
  const changeReleaseType = (type) => {
    setForm((prev) => {
      let updatedTracks = prev.tracks

      if (type === 'Single') {
        updatedTracks = [prev.tracks[0]]
      } else if (prev.tracks.length < 2) {
        updatedTracks = [
          ...prev.tracks,
          {
            title: '',
            isrc: '',
            explicit: 'No',
          },
        ]
      }

      return {
        ...prev,
        releaseType: type,
        tracks: updatedTracks,
      }
    })
  }

  // Update track
  const updateTrack = (index, field, value) => {
    setForm((prev) => ({
      ...prev,
      tracks: prev.tracks.map((track, i) =>
        i === index
          ? { ...track, [field]: value }
          : track
      ),
    }))
  }

  // Add track
  const addTrack = () => {
    if (form.tracks.length >= 6) return

    updateField('tracks', [
      ...form.tracks,
      {
        title: '',
        isrc: '',
        explicit: 'No',
      },
    ])
  }

  // Remove track
  const removeTrack = (index) => {
    if (form.tracks.length <= 2) return

    updateField(
      'tracks',
      form.tracks.filter((_, i) => i !== index)
    )
  }

  // Cover art validation
  const handleCoverUpload = (event) => {
    const file = event.target.files?.[0]

    if (!file) return

    setCoverFile(null)
    setCoverError('')

    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      setCoverError('Only JPG and PNG images are accepted.')
      event.target.value = ''
      return
    }

    const image = new Image()
    const imageURL = URL.createObjectURL(file)

    image.onload = () => {
      const valid =
        image.width === image.height &&
        image.width >= 3000 &&
        image.height >= 3000

      URL.revokeObjectURL(imageURL)

      if (!valid) {
        setCoverError(
          'Image must be square and at least 3000 × 3000 pixels.'
        )
        event.target.value = ''
        return
      }

      setCoverFile(file)
      setCoverError('')
    }

    image.onerror = () => {
      URL.revokeObjectURL(imageURL)
      setCoverError('Unable to read this image.')
      event.target.value = ''
    }

    image.src = imageURL
  }

  // Store selection
  const toggleStore = (store) => {
    setForm((prev) => ({
      ...prev,
      stores: prev.stores.includes(store)
        ? prev.stores.filter((item) => item !== store)
        : [...prev.stores, store],
    }))
  }

  const selectAllStores = (checked) => {
    updateField('stores', checked ? [...PLATFORMS] : [])
  }

  // Validation
  const errors = {}

  if (!form.title.trim()) {
    errors.title = 'Please enter a release title.'
  }

  if (!form.artist.trim()) {
    errors.artist = 'Please enter the primary artist.'
  }

  if (!form.genre) {
    errors.genre = 'Please select a genre.'
  }

  if (!form.releaseDate) {
    errors.releaseDate = 'Please select a release date.'
  } else if (form.releaseDate < getMinimumDate()) {
    errors.releaseDate =
      'Release date must be at least 7 days from today.'
  }

  if (!coverFile) {
    errors.cover = coverError || 'Please upload valid cover art.'
  }

  if (form.releaseType === 'Single' && form.tracks.length !== 1) {
    errors.tracks = 'A Single must have exactly one track.'
  }

  if (
    form.releaseType === 'EP' &&
    (form.tracks.length < 2 || form.tracks.length > 6)
  ) {
    errors.tracks = 'An EP must contain 2 to 6 tracks.'
  }

  form.tracks.forEach((track, index) => {
    if (!track.title.trim()) {
      errors[`track-${index}`] = 'Please enter the track title.'
    }

    if (
      track.isrc.trim() &&
      !/^[A-Z]{2}[A-Z0-9]{3}\d{7}$/i.test(track.isrc.trim())
    ) {
      errors[`isrc-${index}`] =
        'ISRC must be 12 characters: 2 letters, 3 letters or digits, and 7 digits.'
    }
  })

  if (form.stores.length === 0) {
    errors.stores = 'Select at least one music platform.'
  }

  const isValid = Object.keys(errors).length === 0

  // Submit release
  const handleSubmit = async (event) => {
    event.preventDefault()
    setAttemptedSubmit(true)

    if (!isValid) {
      const firstError = document.querySelector('.error')

      firstError?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      })

      return
    }

    let coverThumbnail = ''

    try {
      coverThumbnail = await createCoverThumbnail(coverFile)
    } catch {
      setCoverError(
        'Could not create cover thumbnail. Please upload again.'
      )
      return
    }

    const newRelease = {
      id: Date.now(),
      title: form.title.trim(),
      artist: form.artist.trim(),
      genre: form.genre,
      releaseType: form.releaseType,
      releaseDate: form.releaseDate,
      tracks: form.tracks,
      stores: form.stores,
      coverThumbnail,
      status: 'Submitted',
    }

    setReleases((prev) => [newRelease, ...prev])

    setForm(INITIAL_FORM)
    setCoverFile(null)
    setCoverError('')
    setAttemptedSubmit(false)
    setSuccess(true)

    localStorage.removeItem('grootin_form')

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  const allStoresSelected =
    form.stores.length === PLATFORMS.length

  return (
    <div className="min-h-screen bg-[#090909] text-white">

      {/* Header */}
      <header className="border-b border-[#252525] px-5 md:px-10 py-5">
        <div className="max-w-6xl mx-auto">
          <img
            src="/logo.png"
            alt="Grootin"
            className="w-28 h-auto object-contain"
          />
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-5 md:px-10 py-9">

        {/* Page heading */}
        <div className="mb-8">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-semibold">
              New Release
            </h1>

            <span className="bg-[#ff642d] text-white text-xs font-semibold px-3 py-1.5 rounded-full">
              {form.tracks.length}{' '}
              {form.tracks.length === 1 ? 'track' : 'tracks'}
            </span>
          </div>

          <p className="text-sm text-[#777] mt-2">
            Your progress is saved on this device.
          </p>
        </div>

        {success && (
          <div className="mb-7 rounded-xl border border-[#315a3a] bg-[#142318] text-[#9bdaa6] p-4">
            Release submitted successfully.
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>

          {/* Release details and artwork */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">

            {/* Release information */}
            <section className="form-section">

              <h2 className="section-heading">
                Release Information
              </h2>

              <div className="mb-5" id="title">
                <label className="field-label">
                  Release Title <span className="required">*</span>
                </label>

                <input
                  className="form-input"
                  placeholder='e.g. "Midnight Echoes"'
                  value={form.title}
                  onChange={(e) =>
                    updateField('title', e.target.value)
                  }
                />

                {attemptedSubmit && errors.title && (
                  <p className="error">{errors.title}</p>
                )}
              </div>

              <div className="mb-5" id="artist">
                <label className="field-label">
                  Primary Artist <span className="required">*</span>
                </label>

                <input
                  className="form-input"
                  placeholder="Enter artist name"
                  value={form.artist}
                  onChange={(e) =>
                    updateField('artist', e.target.value)
                  }
                />

                {attemptedSubmit && errors.artist && (
                  <p className="error">{errors.artist}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">

                <div id="genre">
                  <label className="field-label">
                    Genre <span className="required">*</span>
                  </label>

                  <select
                    className="form-input"
                    value={form.genre}
                    onChange={(e) =>
                      updateField('genre', e.target.value)
                    }
                  >
                    <option value="">Select genre</option>
                    <option>Pop</option>
                    <option>Hip Hop</option>
                    <option>Rock</option>
                    <option>Electronic</option>
                    <option>Classical</option>
                    <option>Jazz</option>
                    <option>Folk</option>
                    <option>Other</option>
                  </select>

                  {attemptedSubmit && errors.genre && (
                    <p className="error">{errors.genre}</p>
                  )}
                </div>

                <div id="releaseType">
                  <label className="field-label">
                    Release Type <span className="required">*</span>
                  </label>

                  <select
                    className="form-input"
                    value={form.releaseType}
                    onChange={(e) =>
                      changeReleaseType(e.target.value)
                    }
                  >
                    <option value="Single">Single</option>
                    <option value="EP">EP</option>
                  </select>
                </div>

              </div>

              <div id="releaseDate">
                <label className="field-label">
                  Release Date <span className="required">*</span>
                </label>

                <input
                  type="date"
                  min={getMinimumDate()}
                  className="form-input"
                  value={form.releaseDate}
                  onChange={(e) =>
                    updateField('releaseDate', e.target.value)
                  }
                />

                <p className="helper-text">
                  Release date must be at least 7 days from today.
                </p>

                {attemptedSubmit && errors.releaseDate && (
                  <p className="error">{errors.releaseDate}</p>
                )}
              </div>

            </section>

            {/* Artwork */}
            <section className="form-section">

              <h2 className="section-heading">
                Release Artwork
              </h2>

              <div id="cover">
                <label className="upload-area">

                  {coverPreview ? (
                    <img
                      src={coverPreview}
                      alt="Release artwork preview"
                      className="w-56 h-56 object-cover rounded-xl mb-4"
                    />
                  ) : (
                    <Upload
                      size={38}
                      className="text-[#777] mb-4"
                    />
                  )}

                  <span className="text-[#bdbdbd] text-center">
                    {coverFile
                      ? coverFile.name
                      : 'Click to upload artwork'}
                  </span>

                  <span className="text-[#777] text-xs text-center mt-3">
                    Square · Minimum 3000 × 3000 px
                    <br />
                    JPG or PNG
                  </span>

                  <input
                    type="file"
                    accept="image/jpeg,image/png"
                    onChange={handleCoverUpload}
                    className="hidden"
                  />

                </label>

                {coverFile && (
                  <p className="text-xs text-[#65b879] mt-3">
                    Artwork uploaded successfully.
                  </p>
                )}

                {attemptedSubmit && errors.cover && (
                  <p className="error mt-3">{errors.cover}</p>
                )}
              </div>

            </section>

          </div>

          {/* Tracks */}
          <section className="form-section mb-6">

            <div className="flex justify-between items-center mb-6">
              <h2 className="section-heading mb-0">
                Tracks
              </h2>

              {form.releaseType === 'EP' && (
                <button
                  type="button"
                  onClick={addTrack}
                  disabled={form.tracks.length >= 6}
                  className="flex items-center gap-2 text-sm text-[#ff642d] font-semibold disabled:opacity-40"
                >
                  <Plus size={17} />
                  Add Track ({form.tracks.length}/6)
                </button>
              )}
            </div>

            <p className="text-xs text-[#777] mb-5">
              {form.releaseType === 'Single'
                ? 'A Single contains exactly one track.'
                : 'An EP contains 2 to 6 tracks.'}
            </p>

            {attemptedSubmit && errors.tracks && (
              <p className="error mb-4">{errors.tracks}</p>
            )}

            <div className="space-y-5">

              {form.tracks.map((track, index) => (
                <div
                  key={index}
                  className="bg-[#191919] border border-[#292929] rounded-xl p-5"
                >

                  <div className="flex justify-between items-center mb-5">
                    <h3 className="font-semibold">
                      Track {index + 1}
                    </h3>

                    {form.releaseType === 'EP' && (
                      <button
                        type="button"
                        onClick={() => removeTrack(index)}
                        disabled={form.tracks.length <= 2}
                        className="text-[#999] hover:text-[#ff642d] disabled:opacity-30"
                      >
                        <Trash2 size={18} />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                    <div id={`track-${index}`}>
                      <label className="field-label">
                        Track Title *
                      </label>

                      <input
                        className="form-input"
                        placeholder="Enter track title"
                        value={track.title}
                        onChange={(e) =>
                          updateTrack(index, 'title', e.target.value)
                        }
                      />

                      {attemptedSubmit && errors[`track-${index}`] && (
                        <p className="error">
                          {errors[`track-${index}`]}
                        </p>
                      )}
                    </div>

                    <div id={`isrc-${index}`}>
                      <label className="field-label">
                        ISRC (Optional)
                      </label>

                      <input
                        className="form-input"
                        placeholder="INGR02600143"
                        value={track.isrc}
                        onChange={(e) =>
                          updateTrack(index, 'isrc', e.target.value)
                        }
                      />

                      {attemptedSubmit && errors[`isrc-${index}`] && (
                        <p className="error">
                          {errors[`isrc-${index}`]}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="field-label">
                        Explicit *
                      </label>

                      <select
                        className="form-input"
                        value={track.explicit}
                        onChange={(e) =>
                          updateTrack(index, 'explicit', e.target.value)
                        }
                      >
                        <option value="No">No</option>
                        <option value="Yes">Yes</option>
                      </select>
                    </div>

                  </div>

                </div>
              ))}

            </div>

          </section>

          {/* Stores */}
          <section className="form-section mb-8">

            <h2 className="section-heading">
              Stores
            </h2>

            <p className="text-sm text-[#777] mb-6">
              Select the platforms where your music will be distributed.
            </p>

            <div id="stores">

              <label className="flex items-center gap-3 mb-5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={allStoresSelected}
                  onChange={(e) =>
                    selectAllStores(e.target.checked)
                  }
                  className="accent-[#ff642d] w-4 h-4"
                />

                <span className="text-sm font-semibold">
                  Select all
                </span>
              </label>

              <div className="stores-grid">

                {PLATFORMS.map((platform) => (
                  <label
                    key={platform}
                    className={`store-card ${
                      form.stores.includes(platform)
                        ? 'store-card-selected'
                        : ''
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={form.stores.includes(platform)}
                      onChange={() => toggleStore(platform)}
                    />

                    <img
                      src={STORE_LOGOS[platform]}
                      alt={`${platform} logo`}
                      className={`store-logo ${
                        platform === 'JioSaavn'
                          ? 'store-logo-jiosaavn'
                          : platform === 'Amazon Music'
                            ? 'store-logo-amazon-music'
                            : ''
                      }`}
                    />

                    <span className="store-platform-name">
                      {platform}
                    </span>
                  </label>
                ))}

              </div>

            </div>

            {attemptedSubmit && errors.stores && (
              <p className="error mt-4">{errors.stores}</p>
            )}

          </section>

          {/* Submit */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#292929] pt-6">

            <p className="text-sm text-[#777]">
              {!isValid
                ? `${Object.keys(errors).length} issue(s) remaining`
                : 'All fields are valid. Ready to submit.'}
            </p>

            <button
              type="submit"
              className="w-full sm:w-auto px-10 py-4 rounded-xl bg-[#ff642d] text-white font-semibold hover:bg-[#e95724] transition"
            >
              Submit Release
            </button>

          </div>

        </form>

        {/* My Releases */}
        <section className="mt-14">

          <h2 className="text-2xl font-semibold mb-6">
            My Releases
          </h2>

          {releases.length === 0 ? (

            <div className="form-section text-center py-12">
              <Disc3
                size={35}
                className="text-[#ff642d] mx-auto mb-4"
              />

              <p className="font-semibold">
                No releases submitted yet.
              </p>
            </div>

          ) : (

            <div className="space-y-4">

              {releases.map((release) => (
                <div
                  key={release.id}
                  className="bg-[#111111] border border-[#292929] rounded-xl p-5 flex items-center gap-4"
                >

                  {/* Cover thumbnail */}
                  <div className="w-16 h-16 shrink-0 rounded-lg bg-[#252525] overflow-hidden flex items-center justify-center">

                    {release.coverThumbnail ? (
                      <img
                        src={release.coverThumbnail}
                        alt={`${release.title} cover art`}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Music2
                        size={27}
                        className="text-[#ff642d]"
                      />
                    )}

                  </div>

                  <div className="flex-1 min-w-0">

                    <h3 className="font-semibold truncate">
                      {release.title}
                    </h3>

                    <p className="text-xs text-[#888] mt-1">
                      {release.releaseType} · {release.tracks.length}{' '}
                      {release.tracks.length === 1 ? 'track' : 'tracks'}
                    </p>

                    <p className="text-xs text-[#888] mt-1">
                      {release.releaseDate}
                    </p>

                  </div>

                  <span className="text-xs bg-[#1c3321] text-[#8bd39a] rounded-full px-3 py-2 shrink-0">
                    Submitted
                  </span>

                </div>
              ))}

            </div>

          )}

        </section>

      </main>

    </div>
  )
}

export default App
