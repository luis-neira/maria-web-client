import { Button, type ButtonProps, Text } from '@mantine/core'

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
      <Text role="alert">{message}</Text>
      <Button mt="sm" autoContrast onClick={onRetry} {...retryButtonProps}>
        {retryLabel}
      </Button>
    </div>
  )
}
