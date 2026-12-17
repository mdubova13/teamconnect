import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from './badge'

const meta = { title: 'UI-kit/Badge', component: Badge, args: { children: 'Pending' } } satisfies Meta<typeof Badge>
export default meta
type Story = StoryObj<typeof meta>

export const Neutral: Story = {}
export const Success: Story = { args: { tone: 'success', children: 'Approved' } }
export const Warning: Story = { args: { tone: 'warning', children: 'Pending' } }
export const Error: Story = { args: { tone: 'error', children: 'Rejected' } }
export const Brand: Story = { args: { tone: 'brand', children: 'Figma' } }
