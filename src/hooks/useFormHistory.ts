import { useState, useCallback, useRef } from 'react';
import type { FieldInstance } from '../types';

export function useFormHistory(initialState: FieldInstance[] = []) {
  const [fields, setFields] = useState<FieldInstance[]>(initialState);
  const [history, setHistory] = useState<FieldInstance[][]>([initialState]);
  const [historyIndex, setHistoryIndex] = useState<number>(0);
  const saveHistoryTimeoutRef = useRef<any>(null);

  const saveHistory = useCallback((newFields: FieldInstance[], immediate = false) => {
    if (saveHistoryTimeoutRef.current) {
      clearTimeout(saveHistoryTimeoutRef.current);
    }

    const updateStack = () => {
      setHistory((prev) => {
        const cleanHistory = prev.slice(0, historyIndex + 1);
        const newState = JSON.parse(JSON.stringify(newFields));
        cleanHistory.push(newState);
        
        if (cleanHistory.length > 40) {
          cleanHistory.shift();
        }
        
        setHistoryIndex(cleanHistory.length - 1);
        return cleanHistory;
      });
    };

    if (immediate) {
      updateStack();
    } else {
      saveHistoryTimeoutRef.current = setTimeout(updateStack, 450);
    }
  }, [historyIndex]);

  const undo = useCallback((addToast: (msg: string, type?: 'success' | 'info' | 'error') => void) => {
    if (historyIndex > 0) {
      const prevIdx = historyIndex - 1;
      setHistoryIndex(prevIdx);
      const prevFields = JSON.parse(JSON.stringify(history[prevIdx]));
      setFields(prevFields);
      addToast('Undone last action', 'info');
      return prevFields;
    }
    return null;
  }, [history, historyIndex]);

  const redo = useCallback((addToast: (msg: string, type?: 'success' | 'info' | 'error') => void) => {
    if (historyIndex < history.length - 1) {
      const nextIdx = historyIndex + 1;
      setHistoryIndex(nextIdx);
      const nextFields = JSON.parse(JSON.stringify(history[nextIdx]));
      setFields(nextFields);
      addToast('Redone action', 'info');
      return nextFields;
    }
    return null;
  }, [history, historyIndex]);

  return {
    fields,
    setFields,
    history,
    historyIndex,
    setHistory,
    setHistoryIndex,
    saveHistory,
    undo,
    redo
  };
}
