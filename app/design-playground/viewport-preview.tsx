import { NativeSelect, useComputedColorScheme } from '@mantine/core'
import { type ReactNode, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

export function ViewportPreview({
  children,
  scrollKey
}: {
  children: ReactNode
  scrollKey: string
}) {
  const [width, setWidth] = useState('390')
  const [frame, setFrame] = useState<HTMLIFrameElement | null>(null)
  const scheme = useComputedColorScheme('light')
  function handleWidth(event: React.ChangeEvent<HTMLSelectElement>) {
    setWidth(event.currentTarget.value)
  }

  function handleLoad(event: React.SyntheticEvent<HTMLIFrameElement>) {
    setFrame(event.currentTarget)
  }

  useEffect(() => {
    const doc = frame?.contentDocument

    if (!doc) {
      return
    }

    doc.documentElement.setAttribute('data-mantine-color-scheme', scheme)
    doc.head.querySelectorAll('[data-playground-style]').forEach(node => {
      node.remove()
    })
    document
      .querySelectorAll(
        'head style, head link[rel="stylesheet"], style[data-mantine-styles="true"]'
      )
      .forEach(node => {
        const copy = node.cloneNode(true) as HTMLElement
        copy.setAttribute('data-playground-style', '')
        doc.head.appendChild(copy)
      })
  }, [frame, scheme])

  useEffect(() => {
    const doc = frame?.contentDocument

    if (doc && scrollKey) {
      doc.documentElement.scrollTop = 0
      doc.body.scrollTop = 0
    }
  }, [frame, scrollKey])

  return (
    <>
      <NativeSelect
        label="Preview viewport width"
        value={width}
        onChange={handleWidth}
        data={['320', '375', '390', '768', '1440'].map(value => ({
          value,
          label: `${value}px`
        }))}
      />
      <div style={{ overflowX: 'auto', maxWidth: '100%', marginTop: '1rem' }}>
        <iframe
          title="Literary hierarchy preview"
          width={width}
          height="720"
          onLoad={handleLoad}
          srcDoc="<!doctype html><html lang='en'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width, initial-scale=1'></head><body><div id='preview'></div></body></html>"
          style={{
            display: 'block',
            border: '1px solid var(--mantine-color-default-border)',
            boxSizing: 'content-box',
            maxWidth: 'none',
            marginInline: 'auto'
          }}
        />
      </div>
      {frame?.contentDocument?.getElementById('preview') &&
        createPortal(
          children,
          frame.contentDocument.getElementById('preview') as HTMLElement
        )}
    </>
  )
}
