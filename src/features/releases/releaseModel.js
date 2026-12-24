export const PLATFORMS = [
  { name: 'Spotify', logo: '/logos/spotify.png' },
  { name: 'Apple Music', logo: '/logos/apple-music.png' },
  { name: 'JioSaavn', logo: '/logos/jiosaavn.png' },
  { name: 'YouTube Music', logo: '/logos/youtube-music.svg' },
  { name: 'Amazon Music', logo: '/logos/amazon-music.png' },
]

export const GENRES = ['Pop', 'Hip Hop', 'Rock', 'Electronic', 'Classical', 'Jazz', 'Folk', 'Other']
export const RELEASE_TYPES = ['Single', 'EP']
export const MAX_TRACKS = 6

export function createTrack() {
  return { id: crypto.randomUUID(), title: '', isrc: '', explicit: 'No' }
}

export function createReleaseForm() {
  return {
    title: '', artist: '', genre: '', releaseType: 'Single', releaseDate: '',
    tracks: [createTrack()], stores: [],
  }
}

export function getMinimumDate() {
  const date = new Date()
  // Exclude today and the following seven calendar days.
  date.setDate(date.getDate() + 8)
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0')].join('-')
}

export function readSaved(key, fallback) {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

export function validateRelease(form, coverFile, coverError) {
  const errors = {}
  if (!form.title.trim()) errors.title = 'Please enter a release title.'
  if (!form.artist.trim()) errors.artist = 'Please enter the primary artist.'
  if (!form.genre) errors.genre = 'Please select a genre.'
  if (!form.releaseDate) errors.releaseDate = 'Please select a release date.'
  else if (form.releaseDate < getMinimumDate()) {
    errors.releaseDate = 'Release date must be more than 7 days from today.'
  }
  if (!coverFile) errors.cover = coverError || 'Please upload valid cover art.'
  if (form.releaseType === 'Single' && form.tracks.length !== 1) {
    errors.tracks = 'A Single must have exactly one track.'
  }
  if (form.releaseType === 'EP' && (form.tracks.length < 2 || form.tracks.length > MAX_TRACKS)) {
    errors.tracks = 'An EP must contain 2 to 6 tracks.'
  }
  form.tracks.forEach((track, index) => {
    if (!track.title.trim()) errors[`track-${index}`] = 'Please enter the track title.'
    if (track.isrc.trim() && !/^[A-Z]{2}[A-Z0-9]{3}\d{7}$/i.test(track.isrc.trim())) {
      errors[`isrc-${index}`] = 'ISRC must be 12 characters: 2 letters, 3 letters or digits, and 7 digits.'
    }
  })
  if (!form.stores.length) errors.stores = 'Select at least one music platform.'
  return errors
}

export function inspectCover(file) {
  return new Promise((resolve, reject) => {
    const image = new Image()
    const url = URL.createObjectURL(file)
    image.onload = () => {
      URL.revokeObjectURL(url)
      resolve(image.width === image.height && image.width >= 3000)
    }
    image.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('Unable to read this image.'))
    }
    image.src = url
  })
}

export function createCoverThumbnail(file) {
  return new Promise((resolve, reject) => {
    const image = new Image()
    const url = URL.createObjectURL(file)
    image.onload = () => {
      URL.revokeObjectURL(url)
      const canvas = document.createElement('canvas')
      canvas.width = 160
      canvas.height = 160
      const context = canvas.getContext('2d')
      if (!context) {
        reject(new Error('Could not create thumbnail.'))
        return
      }
      context.drawImage(image, 0, 0, 160, 160)
      resolve(canvas.toDataURL('image/jpeg', 0.65))
    }
    image.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('Could not read cover image.'))
    }
    image.src = url
  })
}
