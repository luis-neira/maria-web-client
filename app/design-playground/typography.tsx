import { Stack, Text, Title } from '@mantine/core'
import { RoleText, RoleTitle } from '../typography'
import { ViewportPreview } from './viewport-preview'

export function ApprovedTypography() {
  return (
    <section>
      <Title order={3}>Approved typography foundation</Title>
      <TypographySpecimens />
      <ViewportPreview scrollKey="foundations">
        <TypographySpecimens />
      </ViewportPreview>
    </section>
  )
}

function TypographySpecimens() {
  return (
    <div>
      <Text>Ceremonial title</Text>
      <RoleTitle order={4} variant="ceremonial-title">
        Examination of Conscience
      </RoleTitle>
      <Text>Chapter heading</Text>
      <RoleTitle order={4} variant="chapter-heading">
        The First Commandment
      </RoleTitle>
      <Text>Literary page heading</Text>
      <RoleTitle order={4} variant="literary-page-heading">
        In the presence of God
      </RoleTitle>
      <Text>Subordinate section heading</Text>
      <RoleTitle order={4} variant="subordinate-section-heading">
        Reflections
      </RoleTitle>
      <Text>Sage guidance</Text>
      <RoleText variant="sage-guidance">
        Consider the place God holds in your life.
      </RoleText>
      <Text>Primary menu choice</Text>
      <RoleText variant="primary-menu-choice">Begin Examination</RoleText>
      <Text>Latin greeting</Text>
      <RoleText variant="latin-greeting">Pax vobiscum</RoleText>
      <Text>Prayer</Text>
      <RoleText variant="prayer">Our Father, who art in heaven.</RoleText>
      <Text>Examination question</Text>
      <RoleText variant="examination-question">
        Have I made time for prayer?
      </RoleText>
      <Text>Navigation</Text>
      <RoleText variant="navigation">Continue</RoleText>
      <Text>Supporting text</Text>
      <RoleText variant="supporting-text">Take your time.</RoleText>
      <Text>Context label</Text>
      <RoleText variant="context-label">First Commandment</RoleText>
      <Text>Eyebrow label</Text>
      <RoleText variant="eyebrow-label">Before we begin</RoleText>
      <Text>Progress indicator</Text>
      <RoleText variant="progress-indicator">Step 1 of 3</RoleText>
      <Text>Metadata</Text>
      <RoleText variant="metadata">Visited</RoleText>
    </div>
  )
}

export function TypographyPattern() {
  return (
    <section>
      <Title order={3}>Composition specimens</Title>
      <ViewportPreview scrollKey="patterns">
        <Stack p="md" gap="xl">
          <RoleTitle order={4} variant="ceremonial-title">
            Examination
          </RoleTitle>
          <RoleTitle order={4} variant="ceremonial-title">
            Examination of Conscience for Those Who Seek to Live in the Love and
            Mercy of God
          </RoleTitle>
          <RoleText variant="context-label">Catholic Social Teaching</RoleText>
          <RoleTitle order={4} variant="chapter-heading">
            Solidarity
          </RoleTitle>
          <RoleTitle order={4} variant="chapter-heading">
            You shall humbly receive your Creator in Holy Communion at least
            during the Easter season.
          </RoleTitle>
          <RoleText variant="sage-guidance">
            Consider the place God holds in your life.
          </RoleText>
          <RoleText variant="examination-question">
            Have I neglected to care for those in need, or failed to show
            compassion and kindness to the people around me?
          </RoleText>
          <RoleText variant="primary-menu-choice">Begin Examination</RoleText>
          <RoleText variant="navigation">Continue to the examination</RoleText>
        </Stack>
      </ViewportPreview>
    </section>
  )
}
