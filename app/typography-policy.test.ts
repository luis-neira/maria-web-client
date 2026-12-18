import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import postcss from 'postcss'
import { describe, expect, it } from 'vitest'

const typographyProperties = new Set([
  'font-family',
  'font-size',
  'font-weight',
  'font-style',
  'line-height',
  'letter-spacing',
  'text-transform'
])

function cssModules(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const path = join(directory, entry.name)

    return entry.isDirectory()
      ? cssModules(path)
      : path.endsWith('.module.css')
        ? [path]
        : []
  })
}

describe('typography policy', () => {
  it('keeps typography declarations out of CSS Modules', () => {
    const violations: string[] = []
    for (const file of cssModules('app')) {
      postcss
        .parse(readFileSync(file, 'utf8'), { from: file })
        .walkDecls(declaration => {
          if (typographyProperties.has(declaration.prop.toLowerCase())) {
            violations.push(
              `${file}:${declaration.source?.start?.line}: ${declaration.prop}`
            )
          }
        })
    }

    expect(violations).toEqual([])
  })
})
