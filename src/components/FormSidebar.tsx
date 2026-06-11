import React from 'react';
import { HelpCircle } from 'lucide-react';
import type { FieldInstance } from '../types';
import { FieldConfigPanel } from './FieldConfigPanel';

interface FormSidebarProps {
  rightSubTab: 'add_fields' | 'field_options';
  setRightSubTab: (tab: 'add_fields' | 'field_options') => void;
  selectedFieldId: string | null;
  selectedField: FieldInstance | undefined;
  categories: Record<string, Array<{ type: string; label: string; icon: any; category: string; defaultConfig: any }>>;
  onPaletteDragStart: (e: React.DragEvent, type: string) => void;
  onUpdateFieldConfig: (field: FieldInstance) => void;
  triggerDeleteField: (id: string) => void;
  addToast: (message: string, type?: 'success' | 'info' | 'error') => void;
}

export const FormSidebar: React.FC<FormSidebarProps> = ({
  rightSubTab,
  setRightSubTab,
  selectedFieldId,
  selectedField,
  categories,
  onPaletteDragStart,
  onUpdateFieldConfig,
  triggerDeleteField,
  addToast
}) => {
  return (
    <aside className="right-panel glass">
      <div className="right-panel-header">
        <button
          className={`panel-tab ${rightSubTab === 'add_fields' ? 'active' : ''}`}
          onClick={() => setRightSubTab('add_fields')}
        >
          Add Fields
        </button>
        <button
          className={`panel-tab ${rightSubTab === 'field_options' ? 'active' : ''}`}
          onClick={() => {
            if (selectedFieldId) {
              setRightSubTab('field_options');
            } else {
              addToast('Select a placed field on the canvas to configure it', 'info');
            }
          }}
        >
          Field Options {selectedField ? `(${selectedField.type})` : ''}
        </button>
      </div>

      <div className="right-panel-content">
        {rightSubTab === 'add_fields' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {(Object.keys(categories) as Array<keyof typeof categories>).map((catName) => (
              <div key={catName} className="fields-category-section">
                <h4 className="fields-category-title">{catName}</h4>
                <div className="tiles-grid">
                  {categories[catName].map((tile) => {
                    const TileIcon = tile.icon;
                    return (
                      <div
                        key={tile.type}
                        className="field-tile"
                        draggable
                        onDragStart={(e) => onPaletteDragStart(e, tile.type)}
                      >
                        <TileIcon className="field-tile-icon" size={16} />
                        <span>{tile.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ) : (
          selectedField ? (
            <FieldConfigPanel
              field={selectedField}
              onUpdate={onUpdateFieldConfig}
              onDelete={triggerDeleteField}
            />
          ) : (
            <div className="config-empty-state">
              <HelpCircle size={32} style={{ opacity: 0.5 }} />
              <p style={{ fontSize: '0.9rem' }}>No field selected.</p>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Click the edit icon on a placed card to configure options.
              </span>
            </div>
          )
        )}
      </div>
    </aside>
  );
};
