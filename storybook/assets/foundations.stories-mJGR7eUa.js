import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";var n,r,i,a,o,s;function c(){return(c=e((()=>{n=t(),r={title:`Design tokens/Foundations`},i=[{group:`Primary`,tokens:[`primary`,`primary-hover`,`primary-active`]},{group:`Secondary`,tokens:[`secondary`,`accent`]},{group:`Neutral`,tokens:[`background`,`surface`,`muted`,`border`,`input-border`,`muted-foreground`,`foreground`,`heading`]},{group:`Semantic`,tokens:[`success`,`success-soft`,`warning`,`warning-soft`,`error`,`error-soft`]}],a={render:()=>n.jsx(`div`,{className:`flex flex-col gap-6`,children:i.map(({group:e,tokens:t})=>n.jsxs(`section`,{children:[n.jsx(`h3`,{className:`mb-2`,children:e}),n.jsx(`div`,{className:`flex flex-wrap gap-3`,children:t.map(e=>n.jsxs(`div`,{className:`w-32`,children:[n.jsx(`div`,{className:`h-16 rounded-md border border-border`,style:{background:`var(--color-${e})`}}),n.jsx(`p`,{className:`mt-1 text-xs`,children:e})]},e))})]},e))})},o={render:()=>n.jsxs(`div`,{className:`flex flex-col gap-4`,children:[n.jsx(`h1`,{children:`H1 · Team map (30px, 600)`}),n.jsx(`h2`,{children:`H2 · Payments platform (20px, 600)`}),n.jsx(`h3`,{children:`H3 · Team roles (16px, 600)`}),n.jsx(`p`,{className:`text-sm`,children:`Body · Main interface text, Instrument Sans 14px, 400`}),n.jsx(`p`,{className:`text-xs text-muted-foreground`,children:`Caption · Supporting text and labels, 12px`})]})},s=[`Colors`,`Typography`],a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-col gap-6">
      {PALETTE.map(({ group, tokens }) => (
        <section key={group}>
          <h3 className="mb-2">{group}</h3>
          <div className="flex flex-wrap gap-3">
            {tokens.map((token) => (
              <div key={token} className="w-32">
                <div className="h-16 rounded-md border border-border" style={{ background: \`var(--color-\${token})\` }} />
                <p className="mt-1 text-xs">{token}</p>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  ),
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-col gap-4">
      <h1>H1 · Team map (30px, 600)</h1>
      <h2>H2 · Payments platform (20px, 600)</h2>
      <h3>H3 · Team roles (16px, 600)</h3>
      <p className="text-sm">Body · Main interface text, Instrument Sans 14px, 400</p>
      <p className="text-xs text-muted-foreground">Caption · Supporting text and labels, 12px</p>
    </div>
  ),
}`,...o.parameters?.docs?.source}}}})))()}c();export{a as Colors,o as Typography,s as __namedExportsOrder,r as default};