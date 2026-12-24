import { useId } from 'react'
import { Label, Typography } from '@heroui/react'
import { Upload } from 'lucide-react'
import { Panel } from '../../components/Panel'

export function ArtworkPanel({ coverFile, coverPreview, coverError, error, selectCover }) {
  const inputId = useId()

  return (
    <Panel title="Release Artwork">
      <div data-release-error={Boolean(error)}>
        {/* The native file input remains keyboard accessible through its label. */}
        <input id={inputId} type="file" accept="image/jpeg,image/png" className="peer sr-only"
          onChange={(event) => {
            const file = event.target.files?.[0]
            event.target.value = ''
            selectCover(file)
          }} />
        <Label htmlFor={inputId} className="artwork-area peer-focus-visible:outline-2 peer-focus-visible:outline-accent">
          {coverPreview ? (
            <img src={coverPreview} alt="Release artwork preview" className="mb-3 size-56 rounded-xl object-cover" />
          ) : <Upload aria-hidden="true" className="mb-3 size-9 text-muted" />}
          <span className="text-center text-foreground">
            {coverFile ? coverFile.name : 'Click to upload artwork'}
          </span>
          <span className="mt-3 text-center text-xs text-muted">Square · Minimum 3000 × 3000 px · JPG or PNG</span>
        </Label>
      </div>
      {coverFile && <Typography type="body-sm" className="text-success">Artwork uploaded successfully.</Typography>}
      {(coverError || error) && <Typography type="body-sm" className="text-danger" role="alert">{coverError || error}</Typography>}
    </Panel>
  )
}
