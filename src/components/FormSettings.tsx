import React from 'react';
import { Settings, CheckCircle2 } from 'lucide-react';

interface FormSettingsProps {
  submitBtnText: string;
  setSubmitBtnText: (val: string) => void;
  themeMode: 'default' | 'neon' | 'glass';
  setThemeMode: (val: 'default' | 'neon' | 'glass') => void;
  successMsg: string;
  setSuccessMsg: (val: string) => void;
}

export const FormSettings: React.FC<FormSettingsProps> = ({
  submitBtnText,
  setSubmitBtnText,
  themeMode,
  setThemeMode,
  successMsg,
  setSuccessMsg
}) => {
  return (
    <section className="canvas-panel glass">
      <div className="settings-tab-view">
        <div style={{ maxWidth: '500px', display: 'flex', flexDirection: 'column', gap: '20px', textAlign: 'left', width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
            <Settings style={{ color: 'var(--accent-blue)' }} size={22} />
            <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-main)' }}>Form Global Settings</h2>
          </div>

          <div className="config-group">
            <label className="config-label">Submit Button Label</label>
            <input
              type="text"
              className="config-input"
              value={submitBtnText}
              onChange={(e) => setSubmitBtnText(e.target.value)}
              placeholder="Submit"
            />
          </div>

          <div className="config-group">
            <label className="config-label">Form Theme Selection</label>
            <select
              className="config-input"
              value={themeMode}
              onChange={(e) => setThemeMode(e.target.value as any)}
            >
              <option value="default">Midnight Navy (Default)</option>
              <option value="neon">Cyberpunk Neon</option>
              <option value="glass">Glassmorphic Blur</option>
            </select>
          </div>

          <div className="config-group">
            <label className="config-label">Successful Submission message</label>
            <textarea
              className="config-input"
              style={{ minHeight: '80px', resize: 'vertical' }}
              value={successMsg}
              onChange={(e) => setSuccessMsg(e.target.value)}
              placeholder="Enter message..."
            />
          </div>

          <div style={{ background: 'rgba(59, 130, 246, 0.05)', border: '1px solid rgba(59, 130, 246, 0.15)', padding: '16px', borderRadius: 'var(--radius-md)', display: 'flex', gap: '12px' }}>
            <CheckCircle2 style={{ color: 'var(--accent-blue)', flexShrink: 0 }} size={18} />
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
              Form preferences are saved automatically in your browser's local storage database. Custom classes and fields update in real time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
