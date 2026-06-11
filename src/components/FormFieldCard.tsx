import React from 'react';
import { 
  GripVertical, 
  Edit3, 
  Copy, 
  Trash2, 
  EyeOff,
  MapPin,
  Building2
} from 'lucide-react';
import type { FieldInstance } from '../types';
import { FIELD_DEFINITIONS } from '../fieldsData';

interface FormFieldCardProps {
  field: FieldInstance;
  index: number;
  isSelected: boolean;
  onSelect: () => void;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
  onDragStart: (e: React.DragEvent, index: number) => void;
  onDragOver: (e: React.DragEvent, index: number) => void;
  onDragEnd: () => void;
}

export const FormFieldCard: React.FC<FormFieldCardProps> = ({
  field,
  index,
  isSelected,
  onSelect,
  onDuplicate,
  onDelete,
  onDragStart,
  onDragOver,
  onDragEnd
}) => {
  const def = FIELD_DEFINITIONS.find((d) => d.type === field.type);
  const IconComponent = def ? def.icon : GripVertical;

  const handleCardClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('.card-action-btn')) {
      return;
    }
    onSelect();
  };

  const isStructural = ['title', 'description', 'newline', 'pagebreak', 'hidden'].includes(field.type);
  const structuralClass = isStructural ? `structural-${field.type}` : '';

  return (
    <div
      className={`field-card ${isSelected ? 'selected' : ''} ${structuralClass}`}
      onClick={handleCardClick}
      draggable
      onDragStart={(e) => onDragStart(e, index)}
      onDragOver={(e) => onDragOver(e, index)}
      onDragEnd={onDragEnd}
    >
      <div className="field-card-header">
        <div className="field-card-label">
          <IconComponent className="field-tile-icon" size={16} />
          <span>{field.type === 'description' ? 'Description Block' : field.label}</span>
          {field.required && !isStructural && <span className="required-star">*</span>}
        </div>

        <div className="field-card-actions">
          <button 
            className="card-action-btn move-btn" 
            title="Drag to Reorder"
            type="button"
          >
            <GripVertical size={14} />
          </button>
          <button 
            className="card-action-btn" 
            title="Configure Options"
            onClick={onSelect}
            type="button"
          >
            <Edit3 size={14} />
          </button>
          <button 
            className="card-action-btn" 
            title="Duplicate Field"
            onClick={() => onDuplicate(field.id)}
            type="button"
          >
            <Copy size={14} />
          </button>
          <button 
            className="card-action-btn delete-btn" 
            title="Delete Field"
            onClick={() => onDelete(field.id)}
            type="button"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <div className="field-card-body">
        {field.type === 'text' && (
          <input
            type="text"
            className="field-preview-input"
            placeholder={field.placeholder || 'Text Input placeholder'}
            disabled
          />
        )}

        {field.type === 'textarea' && (
          <textarea
            className="field-preview-input field-preview-textarea"
            placeholder={field.placeholder || 'Text Area placeholder'}
            disabled
          />
        )}

        {field.type === 'number' && (
          <input
            type="number"
            className="field-preview-input"
            placeholder={field.placeholder || 'Number Input placeholder'}
            disabled
          />
        )}

        {field.type === 'email' && (
          <input
            type="email"
            className="field-preview-input"
            placeholder={field.placeholder || 'Email Input placeholder'}
            disabled
          />
        )}

        {field.type === 'phone' && (
          <input
            type="tel"
            className="field-preview-input"
            placeholder={field.placeholder || 'Phone Input placeholder'}
            disabled
          />
        )}

        {field.type === 'date' && (
          <input
            type="date"
            className="field-preview-input"
            disabled
          />
        )}

        {field.type === 'file' && (
          <div className="field-preview-input" style={{ display: 'flex', alignItems: 'center', gap: '8px', opacity: 0.6 }}>
            <span style={{ fontSize: '0.85rem' }}>Select file to upload...</span>
          </div>
        )}

        {field.type === 'dropdown' && (
          <select className="field-preview-input" disabled defaultValue="">
            <option value="" disabled>{field.placeholder || 'Select option...'}</option>
            {field.options?.map((opt, i) => (
              <option key={i} value={opt}>{opt}</option>
            ))}
          </select>
        )}

        {field.type === 'radio' && (
          <div className="field-preview-options-grid">
            {field.options && field.options.length > 0 ? (
              field.options.map((opt, i) => (
                <div key={i} className="field-preview-option-item">
                  <input type="radio" disabled name={`preview-radio-${field.id}`} />
                  <span>{opt}</span>
                </div>
              ))
            ) : (
              <span className="field-preview-placeholder-text">No options defined</span>
            )}
          </div>
        )}

        {field.type === 'checkbox' && (
          <div className="field-preview-options-grid">
            {field.options && field.options.length > 0 ? (
              field.options.map((opt, i) => (
                <div key={i} className="field-preview-option-item">
                  <input type="checkbox" disabled />
                  <span>{opt}</span>
                </div>
              ))
            ) : (
              <span className="field-preview-placeholder-text">No options defined</span>
            )}
          </div>
        )}

        {field.type === 'title' && (
          <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-main)', borderBottom: '1px solid var(--border-color)', paddingBottom: '4px' }}>
            {field.label}
          </div>
        )}

        {field.type === 'description' && (
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
            {field.label}
          </div>
        )}

        {field.type === 'newline' && (
          <div style={{ height: '1px', borderTop: '1px dashed var(--border-hover)', opacity: 0.5 }} />
        )}

        {field.type === 'pagebreak' && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '0.7rem', color: 'var(--accent-purple)', textTransform: 'uppercase', fontWeight: 600 }}>Page Break</span>
            <div style={{ flex: 1, borderTop: '1px solid rgba(139, 92, 246, 0.3)' }} />
          </div>
        )}

        {field.type === 'hidden' && (
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <EyeOff size={12} />
            <span>Value: <code>{field.defaultValue || '[empty]'}</code></span>
          </div>
        )}

        {field.type === 'state' && (
          <select className="field-preview-input" disabled defaultValue="">
            <option value="" disabled>{field.placeholder || 'Select State...'}</option>
            {field.options?.map((opt, i) => (
              <option key={i} value={opt}>{opt}</option>
            ))}
          </select>
        )}

        {field.type === 'city' && (
          <select className="field-preview-input" disabled defaultValue="">
            <option value="" disabled>{field.placeholder || 'Select City...'}</option>
            {field.options?.map((opt, i) => (
              <option key={i} value={opt}>{opt}</option>
            ))}
          </select>
        )}

        {field.type === 'state_city' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <MapPin size={10} /> State
              </div>
              <select className="field-preview-input" disabled defaultValue="">
                <option value="" disabled>Select State...</option>
                {field.options?.map((opt, i) => (
                  <option key={i} value={opt}>{opt}</option>
                ))}
              </select>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Building2 size={10} /> City
              </div>
              <select className="field-preview-input" disabled defaultValue="">
                <option value="" disabled>Select City...</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {field.cssClass && (
        <div className="field-card-class-badge" title="Custom CSS Class">
          .{field.cssClass}
        </div>
      )}
    </div>
  );
};
