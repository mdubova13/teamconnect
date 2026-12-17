import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = { title: 'Design tokens/Foundations' } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

const PALETTE = [
  { group: 'Primary', tokens: ['primary', 'primary-hover', 'primary-active'] },
  { group: 'Secondary', tokens: ['secondary', 'accent'] },
  { group: 'Neutral', tokens: ['background', 'surface', 'muted', 'border', 'input-border', 'muted-foreground', 'foreground', 'heading'] },
  { group: 'Semantic', tokens: ['success', 'success-soft', 'warning', 'warning-soft', 'error', 'error-soft'] },
]

export const Colors: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      {PALETTE.map(({ group, tokens }) => (
        <section key={group}>
          <h3 className="mb-2">{group}</h3>
          <div className="flex flex-wrap gap-3">
            {tokens.map((token) => (
              <div key={token} className="w-32">
                <div className="h-16 rounded-md border border-border" style={{ background: `var(--color-${token})` }} />
                <p className="mt-1 text-xs">{token}</p>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  ),
}

export const Typography: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <h1>H1 · Team map (30px, 600)</h1>
      <h2>H2 · Payments platform (20px, 600)</h2>
      <h3>H3 · Team roles (16px, 600)</h3>
      <p className="text-sm">Body · Main interface text, Instrument Sans 14px, 400</p>
      <p className="text-xs text-muted-foreground">Caption · Supporting text and labels, 12px</p>
    </div>
  ),
}
