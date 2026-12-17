import type { Meta, StoryObj } from '@storybook/react-vite'
import { BottomNav, Sidebar } from './navigation'

const meta = { title: 'UI-kit/Navigation', component: Sidebar, parameters: { layout: 'fullscreen' } } satisfies Meta<typeof Sidebar>
export default meta
type Story = StoryObj<typeof meta>

export const DesktopSidebar: Story = { render: () => <div className="flex h-96"><Sidebar /></div> }
export const MobileBottomNav: Story = {
  render: () => <div className="relative h-40"><BottomNav /></div>,
  parameters: { viewport: { defaultViewport: 'mobile1' } },
  globals: { viewport: { value: 'mobile1' } },
}
