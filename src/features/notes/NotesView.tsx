import { useState, useMemo } from 'react'
import { useNoteContext } from '../../contexts/NoteContext'
import type { Note, NoteFormValues } from '../../types/note'
import { Button } from '../../components/Button'
import { Modal } from '../../components/Modal'
import { EmptyState } from '../../components/EmptyState'
import { NoteCard } from './NoteCard'
import { NoteDetail } from './NoteDetail'
import { NoteForm } from './NoteForm'
import styles from './notes.module.css'

export function NotesView() {
  const { notes, addNote, updateNote, deleteNote } = useNoteContext()

  const [search,       setSearch]       = useState('')
  const [selectedNote, setSelectedNote] = useState<Note | null>(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingNote,  setEditingNote]  = useState<Note | null>(null)
  const [deletingId,   setDeletingId]   = useState<string | null>(null)

  const filtered = useMemo(() => {
    if (!search.trim()) return notes
    const q = search.toLowerCase()
    return notes.filter(n =>
      n.title.toLowerCase().includes(q) || n.body.toLowerCase().includes(q)
    )
  }, [notes, search])

  const handleAdd = (values: NoteFormValues) => {
    addNote(values)
    setShowAddModal(false)
  }

  const handleEdit = (values: NoteFormValues) => {
    if (editingNote) {
      updateNote(editingNote.id, values)
      // Update selected note reference
      setSelectedNote(prev => prev?.id === editingNote.id ? { ...editingNote, ...values, updatedAt: new Date().toISOString() } : prev)
      setEditingNote(null)
    }
  }

  const handleDelete = () => {
    if (deletingId) {
      deleteNote(deletingId)
      if (selectedNote?.id === deletingId) setSelectedNote(null)
      setDeletingId(null)
    }
  }

  return (
    <div className={styles.notesView}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className="page-title">Notes</h1>
          <p className="page-subtitle">Your academic notes and study resources.</p>
        </div>
        <Button variant="primary" icon="+" onClick={() => setShowAddModal(true)}>
          Add Note
        </Button>
      </div>

      <div className={styles.notesLayout}>
        {/* Sidebar: list + search */}
        <aside className={styles.notesList}>
          <div className={styles.searchBar}>
            <span className={styles.searchIcon}>🔍</span>
            <input
              type="search"
              className={styles.searchInput}
              placeholder="Search notes…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              aria-label="Search notes"
            />
            {search && (
              <button className={styles.searchClear} onClick={() => setSearch('')} aria-label="Clear search">✕</button>
            )}
          </div>

          {notes.length === 0 ? (
            <EmptyState
              icon="📝"
              title="No notes yet"
              message="Create your first note to get started."
              actionLabel="Add Note"
              onAction={() => setShowAddModal(true)}
            />
          ) : filtered.length === 0 ? (
            <EmptyState icon="🔍" title="No results" message={`No notes match "${search}".`} />
          ) : (
            <ul className={styles.notesListItems}>
              {filtered.map(note => (
                <li key={note.id}>
                  <NoteCard
                    note={note}
                    isSelected={selectedNote?.id === note.id}
                    onClick={setSelectedNote}
                  />
                </li>
              ))}
            </ul>
          )}
        </aside>

        {/* Detail panel */}
        <section className={styles.noteDetailPanel}>
          {selectedNote ? (
            <NoteDetail
              note={selectedNote}
              onEdit={note => setEditingNote(note)}
              onDelete={id => setDeletingId(id)}
            />
          ) : (
            <EmptyState
              icon="👈"
              title="Select a note"
              message="Choose a note from the list to read it here."
            />
          )}
        </section>
      </div>

      {/* Add modal */}
      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="New Note" size="large">
        <NoteForm onSubmit={handleAdd} onCancel={() => setShowAddModal(false)} />
      </Modal>

      {/* Edit modal */}
      <Modal isOpen={!!editingNote} onClose={() => setEditingNote(null)} title="Edit Note" size="large">
        {editingNote && (
          <NoteForm
            initialValues={editingNote}
            onSubmit={handleEdit}
            onCancel={() => setEditingNote(null)}
          />
        )}
      </Modal>

      {/* Delete confirmation */}
      <Modal isOpen={!!deletingId} onClose={() => setDeletingId(null)} title="Delete Note" size="small">
        <p style={{ marginBottom: 'var(--space-6)', color: 'var(--color-text-secondary)' }}>
          Delete this note permanently? This cannot be undone.
        </p>
        <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'flex-end' }}>
          <Button variant="ghost" onClick={() => setDeletingId(null)}>Cancel</Button>
          <Button variant="danger" onClick={handleDelete}>Delete</Button>
        </div>
      </Modal>
    </div>
  )
}
