import { Button, Card, Typography } from '@heroui/react'
import { Plus, Trash2 } from 'lucide-react'
import { SelectInput, TextInput } from '../../components/Fields'
import { Panel } from '../../components/Panel'
import { MAX_TRACKS } from './releaseModel'

function TrackEditor({ track, index, errors, isEP, canRemove, updateTrack, removeTrack }) {
  return (
    <Card variant="secondary" className="track-card">
      <Card.Content className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <Typography type="h3" className="text-base font-semibold">Track {index + 1}</Typography>
          {isEP && (
            <Button isIconOnly size="sm" variant="danger-soft" aria-label={`Remove track ${index + 1}`}
              isDisabled={!canRemove} onPress={() => removeTrack(track.id)}>
              <Trash2 aria-hidden="true" size={18} />
            </Button>
          )}
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <TextInput label="Track Title" required value={track.title} placeholder="Enter track title"
            onChange={(value) => updateTrack(track.id, 'title', value)} error={errors[`track-${index}`]} />
          <TextInput label="ISRC (Optional)" value={track.isrc} placeholder="INGR02600143"
            onChange={(value) => updateTrack(track.id, 'isrc', value)} error={errors[`isrc-${index}`]} />
          <SelectInput label="Explicit" required value={track.explicit} options={['No', 'Yes']}
            onChange={(value) => updateTrack(track.id, 'explicit', value)} />
        </div>
      </Card.Content>
    </Card>
  )
}

export function TracksPanel({ form, errors, updateTrack, addTrack, removeTrack }) {
  const isEP = form.releaseType === 'EP'
  const action = isEP && (
    <Button size="sm" variant="danger-soft" isDisabled={form.tracks.length >= MAX_TRACKS} onPress={addTrack}>
      <Plus aria-hidden="true" size={17} /> Add Track ({form.tracks.length}/{MAX_TRACKS})
    </Button>
  )
  return (
    <Panel title="Tracks" action={action}
      description={isEP ? 'An EP contains 2 to 6 tracks.' : 'A Single contains exactly one track.'}>
      {errors.tracks && <Typography className="text-danger" role="alert">{errors.tracks}</Typography>}
      {form.tracks.map((track, index) => (
        <TrackEditor key={track.id} track={track} index={index} errors={errors} isEP={isEP}
          canRemove={form.tracks.length > 2} updateTrack={updateTrack} removeTrack={removeTrack} />
      ))}
    </Panel>
  )
}
