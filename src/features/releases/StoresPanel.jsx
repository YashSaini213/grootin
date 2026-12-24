import { Checkbox, Typography } from '@heroui/react'
import { Panel } from '../../components/Panel'
import { PLATFORMS } from './releaseModel'

export function StoresPanel({ stores, onChange, error }) {
  const allSelected = stores.length === PLATFORMS.length
  function toggleStore(name, selected) {
    onChange(selected ? [...stores, name] : stores.filter((store) => store !== name))
  }
  return (
    <Panel title="Stores" description="Select the platforms where your music will be distributed.">
      <Checkbox isSelected={allSelected} isIndeterminate={stores.length > 0 && !allSelected}
        onChange={(selected) => onChange(selected ? PLATFORMS.map((store) => store.name) : [])}>
        <Checkbox.Content>
          <Checkbox.Control><Checkbox.Indicator /></Checkbox.Control>
          Select all
        </Checkbox.Content>
      </Checkbox>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5" data-release-error={Boolean(error)}>
        {PLATFORMS.map(({ name, logo }) => (
          <Checkbox key={name} variant="secondary" isSelected={stores.includes(name)}
            onChange={(selected) => toggleStore(name, selected)}
            className="store-option">
            <Checkbox.Content className="flex items-center gap-2">
              <Checkbox.Control><Checkbox.Indicator /></Checkbox.Control>
              <img src={logo} alt="" className={`store-logo ${name === 'JioSaavn' ? 'jio-logo' : ''}`} />
              <span>{name}</span>
            </Checkbox.Content>
          </Checkbox>
        ))}
      </div>
      {error && <Typography className="text-danger" type="body-sm" role="alert">{error}</Typography>}
    </Panel>
  )
}
