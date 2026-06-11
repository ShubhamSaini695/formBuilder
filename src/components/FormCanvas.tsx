import React from 'react';
import { RotateCcw, Sparkles, AlertCircle } from 'lucide-react';
import type { FieldInstance } from '../types';
import { FormFieldCard } from './FormFieldCard';

interface FormCanvasProps {
  fields: FieldInstance[];
  isDragOverCanvas: boolean;
  dragOverIndex: number | null;
  deletingFieldId: string | null;
  selectedFieldId: string | null;
  canvasScrollRef: React.RefObject<HTMLDivElement | null>;
  onDragOver: (e: React.DragEvent) => void;
  onDragLeave: () => void;
  onDrop: (e: React.DragEvent) => void;
  onResetCanvas: () => void;
  setDeletingFieldId: (id: string | null) => void;
  handleConfirmDelete: (id: string) => void;
  handleSelectField: (id: string) => void;
  handleDuplicateField: (id: string) => void;
  triggerDeleteField: (id: string) => void;
  handlePlacedDragStart: (e: React.DragEvent, idx: number) => void;
  handleDragEnd: () => void;
}

export const FormCanvas: React.FC<FormCanvasProps> = ({
  fields,
  isDragOverCanvas,
  dragOverIndex,
  deletingFieldId,
  selectedFieldId,
  canvasScrollRef,
  onDragOver,
  onDragLeave,
  onDrop,
  onResetCanvas,
  setDeletingFieldId,
  handleConfirmDelete,
  handleSelectField,
  handleDuplicateField,
  triggerDeleteField,
  handlePlacedDragStart,
  handleDragEnd
}) => {
  return (
    <section className="canvas-panel glass">
      <div className="canvas-header">
        <span className="canvas-title">Layout drop zone</span>
        {fields.length > 0 && (
          <button
            type="button"
            onClick={onResetCanvas}
            className="icon-btn"
            title="Reset Canvas"
            style={{ fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--accent-red)' }}
          >
            <RotateCcw size={12} /> Clear Canvas
          </button>
        )}
      </div>

      <div
        className="canvas-scroll-container"
        ref={canvasScrollRef}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        style={{ position: 'relative' }}
      >
        {fields.length === 0 ? (
          <div className={`dropzone-canvas ${isDragOverCanvas ? 'active-drag-over' : ''}`}>
            <Sparkles className="dropzone-icon" size={32} />
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '6px' }}>Build your custom form</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Drag elements from the right panel to build your form →
            </p>
          </div>
        ) : (
          <>
            {isDragOverCanvas && dragOverIndex === 0 && <div className="drop-indicator-line" />}
            
            {fields.map((field, idx) => (
              <div key={field.id} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {deletingFieldId === field.id ? (
                  <div 
                    className="field-card"
                    style={{ 
                      borderColor: 'var(--accent-red)', 
                      background: 'rgba(239, 68, 68, 0.05)',
                      flexDirection: 'row', 
                      alignItems: 'center', 
                      justifyContent: 'space-between',
                      padding: '16px 20px',
                      animation: 'scaleIn 0.2s ease'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <AlertCircle style={{ color: 'var(--accent-red)' }} size={18} />
                      <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>Delete this field?</span>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button 
                        className="button-secondary" 
                        style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                        onClick={() => setDeletingFieldId(null)}
                      >
                        Cancel
                      </button>
                      <button 
                        className="button-danger" 
                        style={{ padding: '6px 12px', fontSize: '0.8rem', background: 'var(--accent-red)', color: 'white' }}
                        onClick={() => handleConfirmDelete(field.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ) : (
                  <FormFieldCard
                    field={field}
                    index={idx}
                    isSelected={selectedFieldId === field.id}
                    onSelect={() => handleSelectField(field.id)}
                    onDuplicate={handleDuplicateField}
                    onDelete={triggerDeleteField}
                    onDragStart={handlePlacedDragStart}
                    onDragOver={onDragOver}
                    onDragEnd={handleDragEnd}
                  />
                )}
                
                {isDragOverCanvas && dragOverIndex === idx + 1 && (
                  <div className="drop-indicator-line" />
                )}
              </div>
            ))}
          </>
        )}
      </div>
    </section>
  );
};
