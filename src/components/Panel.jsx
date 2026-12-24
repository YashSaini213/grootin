import { Card, Typography } from '@heroui/react'

export function Panel({ title, description, action, children, className = '' }) {
  return (
    <Card className={`release-panel ${className}`}>
      <Card.Header className="flex flex-row items-start justify-between gap-3">
        <div>
          <Typography type="h2" className="text-lg font-semibold">{title}</Typography>
          {description && <Typography type="body-sm" className="mt-1 text-muted">{description}</Typography>}
        </div>
        {action}
      </Card.Header>
      <Card.Content className="flex flex-col gap-5">{children}</Card.Content>
    </Card>
  )
}
