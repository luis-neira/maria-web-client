export type Question = { key: string; text: string }

export type Section = {
  key: string
  title: string
  commandmentNumber?: number
  citation?: string
  questions: Question[]
}

export type ExaminationContent = Section[]

export type ExaminationContentService = (
  path: string,
  signal: AbortSignal
) => Promise<ExaminationContent>
