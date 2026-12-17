import type { Meta, StoryObj } from '@storybook/react-vite'
import { Avatar } from './avatar'
import { Badge } from './badge'
import { Card } from './card'

const meta = { title: 'UI-kit/Card', component: Card } satisfies Meta<typeof Card>
export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = { args: { children: 'Simple card content', className: 'max-w-sm' } }

export const TeamCard: Story = {
  render: () => (
    <Card className="max-w-xs">
      <div className="flex items-start justify-between">
        <h3>Payments platform</h3>
        <Badge tone="warning">2 open roles</Badge>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">Product · 8 people</p>
      <div className="mt-4 flex items-center gap-2 text-sm"><Avatar name="Andrii Melnyk" size="sm" /> Andrii Melnyk, team lead</div>
    </Card>
  ),
}

export const StatCard: Story = {
  render: () => (
    <Card className="max-w-[200px]">
      <p className="text-sm text-muted-foreground">Open roles</p>
      <p className="mt-1 text-3xl font-semibold text-heading">14</p>
    </Card>
  ),
}
