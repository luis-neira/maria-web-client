import { Text, type TextProps, Title, type TitleProps } from '@mantine/core'
import type { ComponentPropsWithoutRef } from 'react'

export type TitleRole =
  | 'ceremonial-title'
  | 'chapter-heading'
  | 'literary-page-heading'
  | 'subordinate-section-heading'

export type TextRole =
  | 'sage-guidance'
  | 'primary-menu-choice'
  | 'selected-menu-choice'
  | 'latin-greeting'
  | 'prayer'
  | 'examination-question'
  | 'navigation'
  | 'supporting-text'
  | 'context-label'
  | 'eyebrow-label'
  | 'progress-indicator'
  | 'metadata'

export function RoleTitle(
  props: Omit<TitleProps, 'variant'> & {
    variant: TitleRole
    component?: 'strong'
  }
) {
  return <Title {...props} />
}

export function RoleText({
  component = 'p',
  ...props
}: Omit<TextProps, 'variant'> &
  ComponentPropsWithoutRef<'p'> & {
    variant: TextRole
    component?: 'p' | 'span' | 'div'
  }) {
  return <Text component={component} {...props} />
}
