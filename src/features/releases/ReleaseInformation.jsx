import { ReleaseDateInput, SelectInput, TextInput } from '../../components/Fields'
import { Panel } from '../../components/Panel'
import { GENRES, getMinimumDate, RELEASE_TYPES } from './releaseModel'

export function ReleaseInformation({ form, errors, updateField, changeReleaseType }) {
  return (
    <Panel title="Release Information">
      <TextInput label="Release Title" required value={form.title} placeholder='e.g. "Midnight Echoes"'
        onChange={(value) => updateField('title', value)} error={errors.title} />
      <TextInput label="Primary Artist" required value={form.artist} placeholder="Enter artist name"
        onChange={(value) => updateField('artist', value)} error={errors.artist} />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <SelectInput label="Genre" required value={form.genre} options={GENRES} placeholder="Select genre"
          onChange={(value) => updateField('genre', value)} error={errors.genre} />
        <SelectInput label="Release Type" required value={form.releaseType} options={RELEASE_TYPES}
          onChange={changeReleaseType} />
      </div>
      <ReleaseDateInput value={form.releaseDate} onChange={(value) => updateField('releaseDate', value)}
        minimumDate={getMinimumDate()} error={errors.releaseDate} />
    </Panel>
  )
}
