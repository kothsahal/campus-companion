export interface Note {
  id: string
  title: string
  body: string
  subject: string
  createdAt: string    // ISO 8601
  updatedAt: string    // ISO 8601
}

export interface NoteFormValues {
  title: string
  body: string
  subject: string
}
