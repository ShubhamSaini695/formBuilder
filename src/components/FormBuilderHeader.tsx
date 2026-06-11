import React from 'react';
import { Undo2, Redo2, Play, Edit3 } from 'lucide-react';

interface FormBuilderHeaderProps {
  formTitle: string;
  setFormTitle: (val: string) => void;
  formUrl: string;
  setFormUrl: (val: string) => void;
  activeTab: 'editor' | 'settings';
  setActiveTab: (tab: 'editor' | 'settings') => void;
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  onOpenPreview: () => void;
}

export const FormBuilderHeader: React.FC<FormBuilderHeaderProps> = ({
  formTitle,
  setFormTitle,
  formUrl,
  setFormUrl,
  activeTab,
  setActiveTab,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
  onOpenPreview
}) => {
  return (
    <header className="header-bar glass">
      <div className="header-top">
        <div className="title-container">
          <div className="title-input-wrapper">
            <input
              type="text"
              className="title-input"
              value={formTitle}
              onChange={(e) => setFormTitle(e.target.value.substring(0, 200))}
              placeholder="Enter Form Title"
              style={{ paddingRight: '85px' }}
            />
            <div style={{ position: 'absolute', right: '4px', top: '50%', transform: 'translateY(-50%)', display: 'flex', alignItems: 'center', gap: '8px', pointerEvents: 'none' }}>
              <span className={`${formTitle.length >= 180 ? 'warning' : ''}`} style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {formTitle.length}/200
              </span>
              <Edit3 size={14} style={{ color: 'var(--text-muted)', opacity: 0.6 }} />
            </div>
          </div>
          <div className="url-label">
            <span>Submits to:</span>
            <input
              type="text"
              style={{ background: 'transparent', border: 'none', color: 'var(--accent-blue)', textDecoration: 'underline', width: '250px', outline: 'none', padding: '0 4px', fontSize: '0.8rem' }}
              value={formUrl}
              onChange={(e) => setFormUrl(e.target.value)}
              placeholder="/api/submit"
            />
          </div>
        </div>

        <div className="header-actions">
          <div className="history-buttons">
            <button
              className="icon-btn-square"
              onClick={onUndo}
              disabled={!canUndo}
              title="Undo (Ctrl+Z)"
            >
              <Undo2 size={16} />
            </button>
            <button
              className="icon-btn-square"
              onClick={onRedo}
              disabled={!canRedo}
              title="Redo (Ctrl+Y)"
            >
              <Redo2 size={16} />
            </button>
          </div>

          <button
            className="button-secondary"
            onClick={onOpenPreview}
            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <Play size={15} style={{ fill: 'currentColor' }} /> Form Preview
          </button>
        </div>
      </div>

      <div className="tabs-bar">
        <button
          className={`tab-button ${activeTab === 'editor' ? 'active' : ''}`}
          onClick={() => setActiveTab('editor')}
        >
          Form Editor
        </button>
        <button
          className={`tab-button ${activeTab === 'settings' ? 'active' : ''}`}
          onClick={() => setActiveTab('settings')}
        >
          Settings
        </button>
      </div>
    </header>
  );
};
