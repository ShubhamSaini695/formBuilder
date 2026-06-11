import React from 'react';
import { X } from 'lucide-react';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

interface ToastListProps {
  toasts: Toast[];
  onRemove: (id: string) => void;
}

export const ToastList: React.FC<ToastListProps> = ({ toasts, onRemove }) => {
  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast toast-${toast.type}`}>
          <span>{toast.message}</span>
          <button className="icon-btn" style={{ marginLeft: 'auto', padding: '2px' }} onClick={() => onRemove(toast.id)}>
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
};
