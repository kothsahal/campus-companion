import { useState } from 'react'
import { useTimetableContext } from '../../contexts/TimetableContext'
import type { DayOfWeek, BlockFormValues } from '../../types/timetable'
import type { TimeBlock } from '../../types/timetable'
import { Button } from '../../components/Button'
import { Modal } from '../../components/Modal'
import { EmptyState } from '../../components/EmptyState'
import { WeekGrid } from './WeekGrid'
import { BlockForm } from './BlockForm'
import styles from './timetable.module.css'

interface SlotTarget { day: DayOfWeek; hour: number }

export function TimetablePlanner() {
  const { blocks, addBlock, updateBlock, deleteBlock, clearWeek } = useTimetableContext()

  const [addTarget,     setAddTarget]     = useState<SlotTarget | null>(null)
  const [editingBlock,  setEditingBlock]  = useState<TimeBlock | null>(null)
  const [confirmClear,  setConfirmClear]  = useState(false)

  const handleSlotClick = (day: DayOfWeek, hour: number) => setAddTarget({ day, hour })

  const handleAdd = (values: BlockFormValues) => {
    if (addTarget) {
      addBlock(addTarget.day, addTarget.hour, values)
      setAddTarget(null)
    }
  }

  const handleUpdate = (values: BlockFormValues) => {
    if (editingBlock) {
      updateBlock(editingBlock.id, values)
      setEditingBlock(null)
    }
  }

  const handleDelete = () => {
    if (editingBlock) {
      deleteBlock(editingBlock.id)
      setEditingBlock(null)
    }
  }

  const handleClearWeek = () => {
    clearWeek()
    setConfirmClear(false)
  }

  const addModalTitle = addTarget
    ? `Add Block — ${addTarget.day} ${String(addTarget.hour).padStart(2, '0')}:00`
    : 'Add Block'

  return (
    <div className={styles.planner}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className="page-title">Study Timetable</h1>
          <p className="page-subtitle">Plan your weekly classes and study sessions.</p>
        </div>
        {blocks.length > 0 && (
          <Button variant="secondary" size="medium" onClick={() => setConfirmClear(true)}>
            Clear Week
          </Button>
        )}
      </div>

      {blocks.length === 0 ? (
        <EmptyState
          icon="📅"
          title="Your week is empty"
          message="Click any time slot in the grid to add a class or study session."
        />
      ) : null}

      <WeekGrid
        blocks={blocks}
        onSlotClick={handleSlotClick}
        onBlockClick={setEditingBlock}
      />

      {/* Add block modal */}
      <Modal isOpen={!!addTarget} onClose={() => setAddTarget(null)} title={addModalTitle} size="small">
        <BlockForm
          onSubmit={handleAdd}
          onCancel={() => setAddTarget(null)}
        />
      </Modal>

      {/* Edit block modal */}
      <Modal isOpen={!!editingBlock} onClose={() => setEditingBlock(null)} title="Edit Block" size="small">
        {editingBlock && (
          <BlockForm
            initialValues={{ subject: editingBlock.subject, label: editingBlock.label, colour: editingBlock.colour }}
            onSubmit={handleUpdate}
            onCancel={() => setEditingBlock(null)}
            onDelete={handleDelete}
          />
        )}
      </Modal>

      {/* Clear week confirmation */}
      <Modal isOpen={confirmClear} onClose={() => setConfirmClear(false)} title="Clear Week" size="small">
        <p style={{ marginBottom: 'var(--space-6)', color: 'var(--color-text-secondary)' }}>
          Remove all study blocks from the timetable? This cannot be undone.
        </p>
        <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'flex-end' }}>
          <Button variant="ghost" onClick={() => setConfirmClear(false)}>Cancel</Button>
          <Button variant="danger" onClick={handleClearWeek}>Clear All</Button>
        </div>
      </Modal>
    </div>
  )
}
