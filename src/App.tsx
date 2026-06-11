import { useState, useEffect, useRef, useCallback } from 'react';
import type { FieldInstance, FormSchema } from './types';
import { FIELD_DEFINITIONS } from './fieldsData';
import { FormPreviewModal } from './components/FormPreviewModal';
import { useFormHistory } from './hooks/useFormHistory';
import { FormBuilderHeader } from './components/FormBuilderHeader';
import { FormSidebar } from './components/FormSidebar';
import { FormCanvas } from './components/FormCanvas';
import { FormBuilderFooter } from './components/FormBuilderFooter';
import { FormSettings } from './components/FormSettings';
import { ToastList } from './components/ToastList';
import './App.css';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

function App() {
  const {
    fields,
    setFields,
    history,
    historyIndex,
    setHistory,
    setHistoryIndex,
    saveHistory,
    undo,
    redo
  } = useFormHistory([]);

  const [formTitle, setFormTitle] = useState('My Custom Form');
  const [formUrl, setFormUrl] = useState('/api/submit/contact-form');
  
  const [activeTab, setActiveTab] = useState<'editor' | 'settings'>('editor');
  const [rightSubTab, setRightSubTab] = useState<'add_fields' | 'field_options'>('add_fields');
  const [selectedFieldId, setSelectedFieldId] = useState<string | null>(null);

  const [isDragOverCanvas, setIsDragOverCanvas] = useState(false);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const [submitBtnText, setSubmitBtnText] = useState('Submit');
  const [successMsg, setSuccessMsg] = useState('Thank you! Your submission has been received.');
  const [themeMode, setThemeMode] = useState<'default' | 'neon' | 'glass'>('default');

  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [deletingFieldId, setDeletingFieldId] = useState<string | null>(null);

  const canvasScrollRef = useRef<HTMLDivElement>(null);
  const isLoadedRef = useRef(false);

  const addToast = (message: string, type: 'success' | 'info' | 'error' = 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const handleUndo = useCallback(() => {
    const prevFields = undo(addToast);
    if (prevFields && selectedFieldId && !prevFields.some((f: FieldInstance) => f.id === selectedFieldId)) {
      setSelectedFieldId(null);
    }
  }, [undo, selectedFieldId]);

  const handleRedo = useCallback(() => {
    redo(addToast);
  }, [redo]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isZ = e.key.toLowerCase() === 'z';
      const isY = e.key.toLowerCase() === 'y';
      const isCmdOrCtrl = e.metaKey || e.ctrlKey;

      if (isCmdOrCtrl && isZ) {
        e.preventDefault();
        if (e.shiftKey) {
          handleRedo();
        } else {
          handleUndo();
        }
      } else if (isCmdOrCtrl && isY) {
        e.preventDefault();
        handleRedo();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleUndo, handleRedo]);

  useEffect(() => {
    const savedFields = localStorage.getItem('form_builder_fields');
    const savedTitle = localStorage.getItem('form_builder_title');
    const savedUrl = localStorage.getItem('form_builder_url');
    const savedSubmitBtn = localStorage.getItem('form_builder_submit_btn');
    const savedSuccessMsg = localStorage.getItem('form_builder_success_msg');
    const savedTheme = localStorage.getItem('form_builder_theme');

    if (savedTitle) setFormTitle(savedTitle);
    if (savedUrl) setFormUrl(savedUrl);
    if (savedSubmitBtn) setSubmitBtnText(savedSubmitBtn);
    if (savedSuccessMsg) setSuccessMsg(savedSuccessMsg);
    if (savedTheme) setThemeMode(savedTheme as any);

    if (savedFields) {
      try {
        const parsed = JSON.parse(savedFields);
        setFields(parsed);
        setHistory([parsed]);
        setHistoryIndex(0);
      } catch (err) {
        console.error('Failed parsing saved fields', err);
        setHistory([[]]);
        setHistoryIndex(0);
      }
    } else {
      setHistory([[]]);
      setHistoryIndex(0);
    }
    
    isLoadedRef.current = true;
  }, []);

  useEffect(() => {
    if (!isLoadedRef.current) return;
    localStorage.setItem('form_builder_fields', JSON.stringify(fields));
  }, [fields]);

  useEffect(() => {
    if (!isLoadedRef.current) return;
    localStorage.setItem('form_builder_title', formTitle);
  }, [formTitle]);

  useEffect(() => {
    if (!isLoadedRef.current) return;
    localStorage.setItem('form_builder_url', formUrl);
  }, [formUrl]);

  useEffect(() => {
    if (!isLoadedRef.current) return;
    localStorage.setItem('form_builder_submit_btn', submitBtnText);
    localStorage.setItem('form_builder_success_msg', successMsg);
    localStorage.setItem('form_builder_theme', themeMode);
  }, [submitBtnText, successMsg, themeMode]);

  const getInsertionIndex = (clientY: number): number => {
    const container = canvasScrollRef.current;
    if (!container) return 0;
    
    const cards = Array.from(container.querySelectorAll('.field-card:not(.dragging)')) as HTMLElement[];
    if (cards.length === 0) return 0;
    
    for (let i = 0; i < cards.length; i++) {
      const rect = cards[i].getBoundingClientRect();
      const middleY = rect.top + rect.height / 2;
      if (clientY < middleY) {
        return i;
      }
    }
    
    return cards.length;
  };

  const handlePaletteDragStart = (e: React.DragEvent, type: string) => {
    e.dataTransfer.setData('text/plain', `palette_tile:${type}`);
    e.dataTransfer.effectAllowed = 'copy';
  };

  const handlePlacedDragStart = (e: React.DragEvent, idx: number) => {
    e.dataTransfer.setData('text/plain', `placed_card:${idx}`);
    e.dataTransfer.effectAllowed = 'move';
    
    setTimeout(() => {
      const cards = canvasScrollRef.current?.querySelectorAll('.field-card');
      if (cards && cards[idx]) {
        cards[idx].classList.add('dragging');
      }
    }, 0);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOverCanvas(true);
    
    const idx = getInsertionIndex(e.clientY);
    setDragOverIndex(idx);
  };

  const handleDragLeave = () => {
    setIsDragOverCanvas(false);
    setDragOverIndex(null);
  };

  const handleDragEnd = () => {
    setIsDragOverCanvas(false);
    setDragOverIndex(null);
    
    const cards = canvasScrollRef.current?.querySelectorAll('.field-card');
    cards?.forEach(card => card.classList.remove('dragging'));
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const data = e.dataTransfer.getData('text/plain');
    const targetIdx = dragOverIndex !== null ? dragOverIndex : fields.length;

    let updatedFields = [...fields];

    if (data.startsWith('palette_tile:')) {
      const type = data.split(':')[1];
      const def = FIELD_DEFINITIONS.find((d) => d.type === type);
      if (def) {
        const newField: FieldInstance = {
          ...JSON.parse(JSON.stringify(def.defaultConfig)),
          id: `field_${Math.random().toString(36).substring(2, 9)}`,
          label: `${def.label} ${fields.filter((f) => f.type === type).length + 1}`
        };

        updatedFields.splice(targetIdx, 0, newField);
        setFields(updatedFields);
        setSelectedFieldId(newField.id);
        setRightSubTab('field_options');
        saveHistory(updatedFields, true);
        addToast(`Placed ${newField.label}`, 'success');
      }
    } else if (data.startsWith('placed_card:')) {
      const srcIdx = parseInt(data.split(':')[1], 10);
      if (!isNaN(srcIdx) && srcIdx !== targetIdx) {
        const [draggedCard] = updatedFields.splice(srcIdx, 1);
        const insertIdx = srcIdx < targetIdx ? targetIdx - 1 : targetIdx;
        updatedFields.splice(insertIdx, 0, draggedCard);
        
        setFields(updatedFields);
        saveHistory(updatedFields, true);
        addToast(`Moved ${draggedCard.label}`, 'info');
      }
    }

    setIsDragOverCanvas(false);
    setDragOverIndex(null);
  };

  const handleSelectField = (id: string) => {
    setSelectedFieldId(id);
    setRightSubTab('field_options');
  };

  const handleDuplicateField = (id: string) => {
    const idx = fields.findIndex((f) => f.id === id);
    if (idx === -1) return;

    const original = fields[idx];
    const copy: FieldInstance = {
      ...JSON.parse(JSON.stringify(original)),
      id: `field_${Math.random().toString(36).substring(2, 9)}`,
      label: `${original.label} (Copy)`
    };

    const updatedFields = [...fields];
    updatedFields.splice(idx + 1, 0, copy);
    setFields(updatedFields);
    setSelectedFieldId(copy.id);
    setRightSubTab('field_options');
    saveHistory(updatedFields, true);
    addToast(`Duplicated ${original.label}`, 'success');
  };

  const triggerDeleteField = (id: string) => {
    const field = fields.find(f => f.id === id);
    if (!field) return;
    setDeletingFieldId(id);
  };

  const handleConfirmDelete = (id: string) => {
    const field = fields.find(f => f.id === id);
    if (!field) return;

    const updatedFields = fields.filter((f) => f.id !== id);
    setFields(updatedFields);
    if (selectedFieldId === id) {
      setSelectedFieldId(null);
      setRightSubTab('add_fields');
    }
    setDeletingFieldId(null);
    saveHistory(updatedFields, true);
    addToast(`Removed ${field.label}`, 'error');
  };

  const handleUpdateFieldConfig = (updatedField: FieldInstance) => {
    const updated = fields.map((f) => (f.id === updatedField.id ? updatedField : f));
    setFields(updated);
    saveHistory(updated, false);
  };

  const handleResetCanvas = () => {
    if (fields.length === 0) return;
    if (window.confirm('Are you sure you want to clear the entire form canvas?')) {
      setFields([]);
      setSelectedFieldId(null);
      setRightSubTab('add_fields');
      saveHistory([], true);
      addToast('Cleared all form fields', 'info');
    }
  };

  const handleNextAction = () => {
    const schema: FormSchema = {
      title: formTitle,
      submissionUrl: formUrl,
      fields: fields
    };
    
    console.log('--- Form JSON Schema ---', JSON.stringify(schema, null, 2));
    alert(`Form JSON Schema Generated!\n\nCheck browser developer console (F12) to copy full schema.\n\nForm Title: ${schema.title}\nFields Count: ${schema.fields.length}\nDestination: ${schema.submissionUrl}`);
  };

  const selectedField = fields.find((f) => f.id === selectedFieldId);

  const categories = {
    Inputs: FIELD_DEFINITIONS.filter(d => d.category === 'Inputs'),
    Choices: FIELD_DEFINITIONS.filter(d => d.category === 'Choices'),
    Layout: FIELD_DEFINITIONS.filter(d => d.category === 'Layout'),
    Location: FIELD_DEFINITIONS.filter(d => d.category === 'Location')
  };

  return (
    <div className={`app-container theme-${themeMode}`}>
      <FormBuilderHeader
        formTitle={formTitle}
        setFormTitle={setFormTitle}
        formUrl={formUrl}
        setFormUrl={setFormUrl}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onUndo={handleUndo}
        onRedo={handleRedo}
        canUndo={historyIndex > 0}
        canRedo={historyIndex < history.length - 1}
        onOpenPreview={() => setIsPreviewOpen(true)}
      />

      <div className="main-layout">
        {activeTab === 'editor' ? (
          <FormCanvas
            fields={fields}
            isDragOverCanvas={isDragOverCanvas}
            dragOverIndex={dragOverIndex}
            deletingFieldId={deletingFieldId}
            selectedFieldId={selectedFieldId}
            canvasScrollRef={canvasScrollRef}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onResetCanvas={handleResetCanvas}
            setDeletingFieldId={setDeletingFieldId}
            handleConfirmDelete={handleConfirmDelete}
            handleSelectField={handleSelectField}
            handleDuplicateField={handleDuplicateField}
            triggerDeleteField={triggerDeleteField}
            handlePlacedDragStart={handlePlacedDragStart}
            handleDragEnd={handleDragEnd}
          />
        ) : (
          <FormSettings
            submitBtnText={submitBtnText}
            setSubmitBtnText={setSubmitBtnText}
            themeMode={themeMode}
            setThemeMode={setThemeMode}
            successMsg={successMsg}
            setSuccessMsg={setSuccessMsg}
          />
        )}

        <FormSidebar
          rightSubTab={rightSubTab}
          setRightSubTab={setRightSubTab}
          selectedFieldId={selectedFieldId}
          selectedField={selectedField}
          categories={categories}
          onPaletteDragStart={handlePaletteDragStart}
          onUpdateFieldConfig={handleUpdateFieldConfig}
          triggerDeleteField={triggerDeleteField}
          addToast={addToast}
        />
      </div>

      <FormBuilderFooter
        fieldsCount={fields.length}
        onCancel={() => {
          if (fields.length > 0 && window.confirm('Reset the canvas? Your unsaved draft will be lost.')) {
            setFields([]);
            setSelectedFieldId(null);
            setRightSubTab('add_fields');
            saveHistory([], true);
            addToast('Form draft reset', 'info');
          }
        }}
        onNext={handleNextAction}
      />

      <FormPreviewModal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        schema={{
          title: formTitle,
          submissionUrl: formUrl,
          fields: fields
        }}
      />

      <ToastList toasts={toasts} onRemove={removeToast} />
    </div>
  );
}

export default App;
