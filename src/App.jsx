import { Alert, Chip, Form, Button, Typography } from '@heroui/react'
import { ArtworkPanel } from './features/releases/ArtworkPanel'
import { ReleaseInformation } from './features/releases/ReleaseInformation'
import { TracksPanel } from './features/releases/TracksPanel'
import { StoresPanel } from './features/releases/StoresPanel'
import { ReleaseList } from './features/releases/ReleaseList'
import { useReleaseForm } from './features/releases/useReleaseForm'

function App() {
  const release = useReleaseForm()
  const { form, errors } = release

  return (
    <div className="app-shell">
      <header className="border-b border-border px-5 py-5 md:px-10">
        <div className="mx-auto max-w-6xl">
          <img src="/logo.png" alt="Grootin" className="h-auto w-28 object-contain" />
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-9 md:px-10">
        <div className="mb-8">
          <div className="flex items-center gap-3">
            <Typography type="h1" className="text-3xl font-semibold">New Release</Typography>
            <Chip color="accent" size="sm">{form.tracks.length} {form.tracks.length === 1 ? 'track' : 'tracks'}</Chip>
          </div>
          <Typography type="body-sm" className="mt-2 text-muted">Your progress is saved on this device.</Typography>
        </div>
        {release.success && (
          <Alert status="success" className="mb-7">
            <Alert.Indicator />
            <Alert.Content><Alert.Title>Release submitted successfully.</Alert.Title></Alert.Content>
          </Alert>
        )}
        <Form validationBehavior="aria" onSubmit={release.submit} className="flex flex-col gap-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <ReleaseInformation form={form} errors={errors} updateField={release.updateField}
              changeReleaseType={release.changeReleaseType} />
            <ArtworkPanel coverFile={release.coverFile} coverPreview={release.coverPreview}
              coverError={release.coverError} error={errors.cover} selectCover={release.selectCover} />
          </div>
          <TracksPanel form={form} errors={errors} updateTrack={release.updateTrack}
            addTrack={release.addTrack} removeTrack={release.removeTrack} />
          <StoresPanel stores={form.stores} onChange={(stores) => release.updateField('stores', stores)} error={errors.stores} />
          <div className="flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
            <Typography type="body-sm" className="text-muted">
              {release.isValid ? 'All fields are valid. Ready to submit.' : `${release.issueCount} issue(s) remaining`}
            </Typography>
            <Button type="submit" size="lg" isPending={release.isSubmitting} className="w-full sm:w-auto">
              Submit Release
            </Button>
          </div>
        </Form>
        <ReleaseList releases={release.releases} onDelete={release.deleteRelease} />
      </main>
    </div>
  )
}

export default App
