import type { Meta, StoryObj } from '@storybook/react-vite'
import { Select } from './input'

const OPTIONS = (
  <>
    <option value="">Choose from the list</option>
    <option value="p13">Anna Kravets, Product Designer · 0% allocated</option>
    <option value="p3">Marta Boiko, Product Designer · 100% allocated</option>
  </>
)

const meta = {
  title: 'UI-kit/Select',
  component: Select,
  args: { label: 'Person', children: OPTIONS },
  decorators: [(Story) => <div className="max-w-sm"><Story /></div>],
} satisfies Meta<typeof Select>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithHint: Story = { args: { hint: 'Allocation shows how busy each person already is' } }
export const Error: Story = { args: { error: 'Choose a person' } }
export const Disabled: Story = { args: { disabled: true } }
