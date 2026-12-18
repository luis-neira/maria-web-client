import { Button, type ButtonProps } from '@mantine/core'
import { RoleText } from '../../typography'

export function LoadFailure({
  message,
  onRetry,
  retryLabel,
  retryButtonProps
}: {
  message: string
  onRetry: () => void
  retryLabel: string
  retryButtonProps: Pick<ButtonProps, 'size' | 'mih' | 'loading'>
}) {
  return (
    <div>
      <RoleText variant="supporting-text" role="alert">
        {message}
      </RoleText>
      <Button mt="sm" autoContrast onClick={onRetry} {...retryButtonProps}>
        <RoleText component="span" variant="navigation">
          {retryLabel}
        </RoleText>
      </Button>
    </div>
  )
}
