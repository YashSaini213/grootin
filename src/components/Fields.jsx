import {
  Calendar, DateField, DatePicker, Description, FieldError, Input, Label, ListBox, Select, TextField,
} from '@heroui/react'
import { parseDate } from '@internationalized/date'

export function TextInput({ label, value, onChange, placeholder, error, required = false }) {
  return (
    <div data-release-error={Boolean(error)}>
      <TextField value={value} onChange={onChange} isRequired={required} isInvalid={Boolean(error)} fullWidth>
        <Label>{label}</Label>
        <Input placeholder={placeholder} variant="secondary" />
        <FieldError>{error}</FieldError>
      </TextField>
    </div>
  )
}

export function SelectInput({ label, value, options, onChange, placeholder, error, required = false }) {
  return (
    <div data-release-error={Boolean(error)}>
      <Select
        value={value || null} onChange={(key) => onChange(key ?? '')}
        placeholder={placeholder} isRequired={required} isInvalid={Boolean(error)}
        variant="secondary" fullWidth
      >
        <Label>{label}</Label>
        <Select.Trigger>
          <Select.Value />
          <Select.Indicator />
        </Select.Trigger>
        <FieldError>{error}</FieldError>
        <Select.Popover>
          <ListBox>
            {options.map((option) => (
              <ListBox.Item key={option} id={option} textValue={option}>
                {option}
                <ListBox.ItemIndicator />
              </ListBox.Item>
            ))}
          </ListBox>
        </Select.Popover>
      </Select>
    </div>
  )
}

function parseOptionalDate(value) {
  try {
    return value ? parseDate(value) : null
  } catch {
    return null
  }
}

export function ReleaseDateInput({ value, onChange, error, minimumDate }) {
  return (
    <div data-release-error={Boolean(error)}>
      <DatePicker
        value={parseOptionalDate(value)}
        onChange={(date) => onChange(date && date.compare(parseDate(minimumDate)) >= 0 ? date.toString() : '')}
        minValue={parseDate(minimumDate)} isRequired isInvalid={Boolean(error)} fullWidth
      >
        <Label>Release Date</Label>
        <DateField.Group fullWidth className="w-full">
          <DateField.Input>{(segment) => <DateField.Segment segment={segment} />}</DateField.Input>
          <DateField.Suffix>
            <DatePicker.Trigger><DatePicker.TriggerIndicator /></DatePicker.Trigger>
          </DateField.Suffix>
        </DateField.Group>
        <Description>Choose a date more than 7 days from today.</Description>
        <FieldError>{error}</FieldError>
        <DatePicker.Popover>
          <Calendar aria-label="Release date" minValue={parseDate(minimumDate)}>
            <Calendar.Header>
              <Calendar.Heading />
              <Calendar.NavButton slot="previous" />
              <Calendar.NavButton slot="next" />
            </Calendar.Header>
            <Calendar.Grid>
              <Calendar.GridHeader>
                {(day) => <Calendar.HeaderCell>{day}</Calendar.HeaderCell>}
              </Calendar.GridHeader>
              <Calendar.GridBody>{(date) => <Calendar.Cell date={date} />}</Calendar.GridBody>
            </Calendar.Grid>
          </Calendar>
        </DatePicker.Popover>
      </DatePicker>
    </div>
  )
}
