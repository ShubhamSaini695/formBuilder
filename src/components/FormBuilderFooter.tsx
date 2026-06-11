import React from 'react';
import { FileJson } from 'lucide-react';

interface FormBuilderFooterProps {
  fieldsCount: number;
  onCancel: () => void;
  onNext: () => void;
}

export const FormBuilderFooter: React.FC<FormBuilderFooterProps> = ({
  fieldsCount,
  onCancel,
  onNext
}) => {
  return (
    <footer className="footer-actions glass">
      <button
        className="button-secondary"
        onClick={onCancel}
        disabled={fieldsCount === 0}
      >
        Cancel
      </button>

      <button
        className="button-primary"
        onClick={onNext}
        disabled={fieldsCount === 0}
      >
        <FileJson size={16} /> Next
      </button>
    </footer>
  );
};
