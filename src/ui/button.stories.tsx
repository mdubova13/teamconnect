import type { Meta, StoryObj } from '@storybook/react-vite'
import { Plus } from 'lucide-react'
import { Button } from './button'

const meta = {
  title: 'UI-kit/Button',
  component: Button,
  args: { children: 'Assign person' },
  argTypes: { variant: { control: 'select' }, size: { control: 'radio' } },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {}
export const Secondary: Story = { args: { variant: 'secondary' } }
export const Outline: Story = { args: { variant: 'outline' } }
export const Ghost: Story = { args: { variant: 'ghost' } }
export const Danger: Story = { args: { variant: 'danger', children: 'Reject' } }
export const WithIcon: Story = { args: { children: <><Plus size={16} /> Add role</> } }
export const Disabled: Story = { args: { disabled: true } }

const STATE_CLASSES = {
  primary: { hover: 'bg-primary-hover', active: 'bg-primary-active' },
  secondary: { hover: 'bg-[#d5edcc]', active: 'bg-[#c2e4b6]' },
  outline: { hover: 'bg-muted', active: 'bg-border' },
  danger: { hover: 'bg-[#a51f17]', active: 'bg-[#861912]' },
} as const

export const AllStates: Story = {
  render: () => (
    <table className="text-sm">
      <thead>
        <tr className="text-left text-muted-foreground">
          <th className="p-2">Variant</th><th className="p-2">Default</th><th className="p-2">Hover</th><th className="p-2">Active</th><th className="p-2">Disabled</th>
        </tr>
      </thead>
      <tbody>
        {(Object.keys(STATE_CLASSES) as (keyof typeof STATE_CLASSES)[]).map((variant) => (
          <tr key={variant}>
            <td className="p-2 font-medium">{variant}</td>
            <td className="p-2"><Button variant={variant}>Button</Button></td>
            <td className="p-2"><Button variant={variant} className={STATE_CLASSES[variant].hover}>Button</Button></td>
            <td className="p-2"><Button variant={variant} className={STATE_CLASSES[variant].active}>Button</Button></td>
            <td className="p-2"><Button variant={variant} disabled>Button</Button></td>
          </tr>
        ))}
      </tbody>
    </table>
  ),
}
