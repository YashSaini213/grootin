import { AlertDialog, Button, Card, Chip, Typography } from '@heroui/react'
import { Disc3, Music2, Trash2 } from 'lucide-react'

function DeleteReleaseDialog({ release, onDelete }) {
  return (
    <AlertDialog>
      <Button type="button" isIconOnly size="sm" variant="danger"
        aria-label={`Delete ${release.title}`}>
        <Trash2 aria-hidden="true" size={18} />
      </Button>
      <AlertDialog.Backdrop>
        <AlertDialog.Container>
          <AlertDialog.Dialog className="sm:max-w-[400px]">
            <AlertDialog.Header>
              <AlertDialog.Icon status="danger" />
              <AlertDialog.Heading>Delete release?</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              This will permanently remove “{release.title}” from this device.
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <Button slot="close" variant="tertiary">Cancel</Button>
              <Button slot="close" variant="danger-soft" onPress={() => onDelete(release.id)}>Delete release</Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog>
  )
}

export function ReleaseList({ releases, onDelete }) {
  return (
    <section className="mt-14">
      <Typography type="h2" className="mb-6 text-2xl font-semibold">My Releases</Typography>
      {releases.length === 0 ? (
        <Card className="release-panel">
          <Card.Content className="flex flex-col items-center py-10 text-center">
            <Disc3 aria-hidden="true" className="mb-3 size-9 text-accent" />
            <Typography className="font-semibold">No releases submitted yet.</Typography>
          </Card.Content>
        </Card>
      ) : (
        <div className="flex flex-col gap-4">
          {releases.map((release) => (
            <Card key={release.id} className="release-panel">
              <Card.Content className="flex flex-row items-center gap-4">
                <div className="release-thumbnail">
                  {release.coverThumbnail
                    ? <img src={release.coverThumbnail} alt={`${release.title} cover art`} className="size-full object-cover" />
                    : <Music2 aria-hidden="true" className="size-7 text-accent" />}
                </div>
                <div className="min-w-0 flex-1">
                  <Typography type="h3" className="truncate text-base font-semibold">{release.title}</Typography>
                  <Typography type="body-xs" className="text-muted">
                    {release.releaseType} · {release.tracks.length} {release.tracks.length === 1 ? 'track' : 'tracks'}
                  </Typography>
                  <Typography type="body-xs" className="text-muted">{release.releaseDate}</Typography>
                </div>
                <Chip color="success" variant="soft" size="sm">Submitted</Chip>
                <DeleteReleaseDialog release={release} onDelete={onDelete} />
              </Card.Content>
            </Card>
          ))}
        </div>
      )}
    </section>
  )
}
