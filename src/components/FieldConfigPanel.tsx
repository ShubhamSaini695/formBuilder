import React from 'react';
import type { FieldInstance } from '../types';
import { Plus, Trash2, Sliders } from 'lucide-react';

interface FieldConfigPanelProps {
  field: FieldInstance;
  onUpdate: (updatedField: FieldInstance) => void;
  onDelete: (id: string) => void;
}

export const FieldConfigPanel: React.FC<FieldConfigPanelProps> = ({
  field,
  onUpdate,
  onDelete
}) => {
  const isTextType = field.type === 'text' || field.type === 'textarea';
  const isInputType = ['text', 'textarea', 'number', 'email', 'phone', 'date', 'file', 'dropdown', 'radio', 'checkbox', 'state', 'city', 'state_city'].includes(field.type);
  const hasPlaceholder = ['text', 'textarea', 'number', 'email', 'phone', 'state', 'city'].includes(field.type);
  const hasOptions = ['dropdown', 'radio', 'checkbox', 'state', 'city', 'state_city'].includes(field.type);
  const hasDefaultValue = ['text', 'number', 'email', 'hidden'].includes(field.type);

  const handleLabelChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdate({ ...field, label: e.target.value });
  };

  const handlePlaceholderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdate({ ...field, placeholder: e.target.value });
  };

  const handleRequiredChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdate({ ...field, required: e.target.checked });
  };

  const handleCssClassChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdate({ ...field, cssClass: e.target.value.trim() });
  };

  const handleDefaultValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdate({ ...field, defaultValue: e.target.value });
  };

  const handleMinCharsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value === '' ? undefined : parseInt(e.target.value, 10);
    onUpdate({ ...field, minChars: isNaN(Number(val)) ? undefined : val });
  };

  const handleMaxCharsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value === '' ? undefined : parseInt(e.target.value, 10);
    onUpdate({ ...field, maxChars: isNaN(Number(val)) ? undefined : val });
  };

  const handleOptionChange = (index: number, value: string) => {
    if (!field.options) return;
    const updatedOptions = [...field.options];
    updatedOptions[index] = value;
    onUpdate({ ...field, options: updatedOptions });
  };

  const handleAddOption = () => {
    const updatedOptions = field.options ? [...field.options] : [];
    updatedOptions.push(`Option ${updatedOptions.length + 1}`);
    onUpdate({ ...field, options: updatedOptions });
  };

  const handleRemoveOption = (index: number) => {
    if (!field.options) return;
    const updatedOptions = field.options.filter((_, idx) => idx !== index);
    onUpdate({ ...field, options: updatedOptions });
  };

  return (
    <div className="config-container">
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
        <Sliders className="field-tile-icon" size={18} />
        <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>Configure: {field.type.replace('_', ' ').toUpperCase()}</h3>
      </div>

      <div className="config-group">
        <label className="config-label">
          {field.type === 'description' ? 'Description Text' : 'Field Label / Text'}
        </label>
        <input
          type="text"
          className="config-input"
          value={field.label}
          onChange={handleLabelChange}
          placeholder="e.g. Full Name"
        />
      </div>

      {hasPlaceholder && (
        <div className="config-group">
          <label className="config-label">Placeholder Text</label>
          <input
            type="text"
            className="config-input"
            value={field.placeholder || ''}
            onChange={handlePlaceholderChange}
            placeholder="e.g. Enter your name..."
          />
        </div>
      )}

      {hasDefaultValue && (
        <div className="config-group">
          <label className="config-label">Default Value</label>
          <input
            type="text"
            className="config-input"
            value={field.defaultValue || ''}
            onChange={handleDefaultValueChange}
            placeholder="Pre-filled value"
          />
        </div>
      )}

      {isTextType && (
        <div className="config-row">
          <div className="config-group" style={{ flex: 1 }}>
            <label className="config-label">Min Characters</label>
            <input
              type="number"
              className="config-input"
              value={field.minChars !== undefined ? field.minChars : ''}
              onChange={handleMinCharsChange}
              placeholder="None"
              min="0"
            />
          </div>
          <div className="config-group" style={{ flex: 1 }}>
            <label className="config-label">Max Characters</label>
            <input
              type="number"
              className="config-input"
              value={field.maxChars !== undefined ? field.maxChars : ''}
              onChange={handleMaxCharsChange}
              placeholder="None"
              min="1"
            />
          </div>
        </div>
      )}

      {hasOptions && (
        <div className="config-group">
          <label className="config-label" style={{ marginBottom: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>Choices/Options</span>
            <button
              type="button"
              className="icon-btn"
              onClick={handleAddOption}
              title="Add Option"
              style={{ padding: '2px 6px', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', border: '1px solid var(--border-color)' }}
            >
              <Plus size={12} /> Add
            </button>
          </label>
          
          <div className="options-list-editor">
            {field.options && field.options.length > 0 ? (
              field.options.map((opt, i) => (
                <div key={i} className="option-edit-row">
                  <input
                    type="text"
                    className="config-input"
                    value={opt}
                    onChange={(e) => handleOptionChange(i, e.target.value)}
                    placeholder={`Option ${i + 1}`}
                  />
                  <button
                    type="button"
                    className="icon-btn remove-opt-btn"
                    onClick={() => handleRemoveOption(i)}
                    title="Remove Option"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))
            ) : (
              <div style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-muted)', padding: '12px 0', border: '1px dashed var(--border-color)', borderRadius: 'var(--radius-sm)' }}>
                No options yet. Click "Add" above.
              </div>
            )}
          </div>
        </div>
      )}

      {isInputType && (
        <div className="config-group">
          <label className="checkbox-label-wrapper">
            <input
              type="checkbox"
              className="config-checkbox"
              checked={field.required}
              onChange={handleRequiredChange}
            />
            <span style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-secondary)' }}>
              Required field validation
            </span>
          </label>
        </div>
      )}

      <div className="config-group">
        <label className="config-label">CSS Custom Classes</label>
        <input
          type="text"
          className="config-input"
          value={field.cssClass || ''}
          onChange={handleCssClassChange}
          placeholder="e.g. col-span-2 form-card-special"
        />
      </div>

      <div style={{ marginTop: '12px', borderTop: '1px solid var(--border-color)', paddingTop: '20px' }}>
        <button
          type="button"
          className="button-danger"
          style={{ width: '100%', justifyContent: 'center' }}
          onClick={() => onDelete(field.id)}
        >
          <Trash2 size={16} /> Remove Field
        </button>
      </div>
    </div>
  );
};
