import type { Meta, StoryObj } from '@storybook/react-vite'
import { Input } from './input'

const meta = {
  title: 'UI-kit/Input',
  component: Input,
  args: { label: 'Start date', placeholder: 'dd.mm.yyyy' },
  decorators: [(Story) => <div className="max-w-sm"><Story /></div>],
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithHint: Story = { args: { hint: 'The change appears on the map on this date' } }
export const Filled: Story = { args: { defaultValue: '01.02.2027' } }
export const Error: Story = { args: { defaultValue: '31.02.2027', error: 'This date does not exist' } }
export const Disabled: Story = { args: { disabled: true, defaultValue: 'Olena Koval' } }
export const Search: Story = { args: { label: undefined, type: 'search', placeholder: 'Search people, teams, skills' } }
