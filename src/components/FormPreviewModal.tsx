import React, { useState, useEffect } from 'react';
import { X, CheckCircle, Upload } from 'lucide-react';
import type { FormSchema } from '../types';

interface FormPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  schema: FormSchema;
}

const STATES = ['Karnataka', 'Maharashtra', 'Delhi', 'Uttar Pradesh', 'Gujarat'];

const CITIES_BY_STATE: Record<string, string[]> = {
  Karnataka: ['Bengaluru', 'Mysuru', 'Mangaluru', 'Hubli'],
  Maharashtra: ['Mumbai', 'Pune', 'Nagpur', 'Nashik'],
  Delhi: ['New Delhi', 'Dwarka', 'Rohini', 'Connaught Place'],
  'Uttar Pradesh': ['Lucknow', 'Kanpur', 'Noida', 'Ghaziabad'],
  Gujarat: ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot']
};

const parseStateCityOptions = (options?: string[]) => {
  if (!options || options.length === 0) {
    return { states: STATES, citiesByState: CITIES_BY_STATE };
  }

  const states: string[] = [];
  const citiesByState: Record<string, string[]> = {};
  let hasValidFormat = false;

  options.forEach((opt) => {
    if (opt.includes(':')) {
      hasValidFormat = true;
      const [statePart, citiesPart] = opt.split(':');
      const stateName = statePart.trim();
      if (stateName) {
        states.push(stateName);
        citiesByState[stateName] = citiesPart
          .split(',')
          .map((c) => c.trim())
          .filter((c) => c.length > 0);
      }
    } else {
      const stateName = opt.trim();
      if (stateName) {
        states.push(stateName);
        citiesByState[stateName] = [];
      }
    }
  });

  if (!hasValidFormat) {
    states.forEach((st) => {
      citiesByState[st] = CITIES_BY_STATE[st] || [];
    });
  }

  return { states, citiesByState };
};

export const FormPreviewModal: React.FC<FormPreviewModalProps> = ({
  isOpen,
  onClose,
  schema
}) => {
  const [formValues, setFormValues] = useState<Record<string, any>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedData, setSubmittedData] = useState<Record<string, any> | null>(null);

  useEffect(() => {
    if (isOpen) {
      const initialValues: Record<string, any> = {};
      schema.fields.forEach((field) => {
        if (field.defaultValue !== undefined && field.defaultValue !== '') {
          initialValues[field.id] = field.defaultValue;
        }
      });
      setFormValues(initialValues);
      setErrors({});
      setSubmittedData(null);
    }
  }, [isOpen, schema]);

  if (!isOpen) return null;

  const handleInputChange = (fieldId: string, value: any) => {
    setFormValues((prev) => ({ ...prev, [fieldId]: value }));
    if (errors[fieldId]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[fieldId];
        return next;
      });
    }
  };

  const handleStateChange = (fieldId: string, state: string, isCombined: boolean) => {
    setFormValues((prev) => {
      const updated = { ...prev };
      if (isCombined) {
        updated[`${fieldId}_state`] = state;
        updated[`${fieldId}_city`] = '';
      } else {
        updated[fieldId] = state;
      }
      return updated;
    });

    const errorKey = isCombined ? `${fieldId}_state` : fieldId;
    if (errors[errorKey]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[errorKey];
        return next;
      });
    }
  };

  const handleCityChange = (fieldId: string, city: string, isCombined: boolean) => {
    const key = isCombined ? `${fieldId}_city` : fieldId;
    setFormValues((prev) => ({ ...prev, [key]: city }));

    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleCheckboxGroupChange = (fieldId: string, option: string, checked: boolean) => {
    const currentList: string[] = formValues[fieldId] || [];
    let newList: string[];
    if (checked) {
      newList = [...currentList, option];
    } else {
      newList = currentList.filter((item) => item !== option);
    }
    handleInputChange(fieldId, newList);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    schema.fields.forEach((field) => {
      const isInput = ['text', 'textarea', 'number', 'email', 'phone', 'date', 'file', 'dropdown', 'radio', 'checkbox', 'state', 'city', 'state_city'].includes(field.type);
      if (!isInput) return;

      if (field.type === 'state_city') {
        const stateVal = formValues[`${field.id}_state`] || '';
        const cityVal = formValues[`${field.id}_city`] || '';
        
        if (field.required) {
          if (!stateVal) newErrors[`${field.id}_state`] = 'State is required';
          if (!cityVal) newErrors[`${field.id}_city`] = 'City is required';
        }
        return;
      }

      const val = formValues[field.id];
      const hasValue = val !== undefined && val !== null && (Array.isArray(val) ? val.length > 0 : String(val).trim() !== '');

      if (field.required && !hasValue) {
        newErrors[field.id] = `${field.label} is required`;
        return;
      }

      if (hasValue) {
        if (field.type === 'email') {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(val)) {
            newErrors[field.id] = 'Please enter a valid email address';
            return;
          }
        }

        if (field.type === 'text' || field.type === 'textarea') {
          const charCount = String(val).length;
          if (field.minChars !== undefined && charCount < field.minChars) {
            newErrors[field.id] = `Must be at least ${field.minChars} characters`;
            return;
          }
          if (field.maxChars !== undefined && charCount > field.maxChars) {
            newErrors[field.id] = `Cannot exceed ${field.maxChars} characters`;
            return;
          }
        }
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const submission: Record<string, any> = {};
    schema.fields.forEach((field) => {
      if (field.type === 'state_city') {
        submission[`${field.label} (State)`] = formValues[`${field.id}_state`] || '';
        submission[`${field.label} (City)`] = formValues[`${field.id}_city`] || '';
      } else if (['title', 'description', 'newline', 'pagebreak'].includes(field.type)) {
        // Skip structural fields
      } else if (field.type === 'hidden') {
        submission[field.label] = field.defaultValue || '';
      } else {
        submission[field.label] = formValues[field.id] !== undefined ? formValues[field.id] : (field.defaultValue || '');
      }
    });

    setSubmittedData(submission);
  };

  const handleReset = () => {
    setFormValues({});
    setErrors({});
    setSubmittedData(null);
  };

  return (
    <div className="preview-modal-overlay" onClick={onClose}>
      <div className="preview-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="preview-modal-header">
          <div className="preview-modal-title">
            Preview: {schema.title || 'Untitled Form'}
          </div>
          <button className="icon-btn" onClick={onClose} title="Close Preview">
            <X size={20} />
          </button>
        </div>

        <div className="preview-modal-body">
          {submittedData ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 20px', gap: '20px', animation: 'scaleIn 0.3s ease' }}>
              <CheckCircle size={64} style={{ color: 'var(--accent-green)' }} />
              <h3 style={{ fontSize: '1.4rem', fontWeight: 700 }}>Submission Successful!</h3>
              <p style={{ color: 'var(--text-muted)', textAlign: 'center', maxWidth: '450px', fontSize: '0.95rem' }}>
                Your form submitted successfully to <br />
                <code style={{ background: 'rgba(59, 130, 246, 0.15)', color: 'var(--accent-blue)', padding: '2px 6px', borderRadius: '4px', marginTop: '6px', display: 'inline-block' }}>
                  {schema.submissionUrl || '/submit'}
                </code>
              </p>
              
              <div style={{ width: '100%', marginTop: '16px' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '8px' }}>
                  Payload Submitted:
                </div>
                <pre style={{ background: 'rgba(0,0,0,0.4)', border: '1px solid var(--border-color)', padding: '16px', borderRadius: 'var(--radius-md)', overflowX: 'auto', fontSize: '0.85rem', color: 'var(--text-secondary)', maxHeight: '200px' }}>
                  {JSON.stringify(submittedData, null, 2)}
                </pre>
              </div>

              <button className="button-primary" onClick={handleReset} style={{ marginTop: '20px' }}>
                Fill Again
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="preview-form">
              {schema.fields.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
                  This form has no fields. Drag some elements in the editor to view them here.
                </div>
              ) : (
                schema.fields.map((field) => {
                  const errorMsg = errors[field.id];
                  const stateError = errors[`${field.id}_state`];
                  const cityError = errors[`${field.id}_city`];
                  const isRequired = field.required;

                  return (
                    <div 
                      key={field.id} 
                      className={`preview-field-container ${field.cssClass}`}
                    >
                      {!['title', 'description', 'newline', 'pagebreak', 'hidden'].includes(field.type) && (
                        <label className="preview-field-label">
                          {field.label}
                          {isRequired && <span className="required-star">*</span>}
                        </label>
                      )}

                      {field.type === 'text' && (
                        <>
                          <input
                            type="text"
                            className={`preview-input ${errorMsg ? 'error' : ''}`}
                            placeholder={field.placeholder || ''}
                            value={formValues[field.id] || ''}
                            onChange={(e) => handleInputChange(field.id, e.target.value)}
                          />
                          {errorMsg && <div className="preview-input-error-msg">{errorMsg}</div>}
                        </>
                      )}

                      {field.type === 'textarea' && (
                        <>
                          <textarea
                            className={`preview-input preview-textarea ${errorMsg ? 'error' : ''}`}
                            placeholder={field.placeholder || ''}
                            value={formValues[field.id] || ''}
                            onChange={(e) => handleInputChange(field.id, e.target.value)}
                          />
                          {errorMsg && <div className="preview-input-error-msg">{errorMsg}</div>}
                        </>
                      )}

                      {field.type === 'number' && (
                        <>
                          <input
                            type="number"
                            className={`preview-input ${errorMsg ? 'error' : ''}`}
                            placeholder={field.placeholder || ''}
                            value={formValues[field.id] || ''}
                            onChange={(e) => handleInputChange(field.id, e.target.value)}
                          />
                          {errorMsg && <div className="preview-input-error-msg">{errorMsg}</div>}
                        </>
                      )}

                      {field.type === 'email' && (
                        <>
                          <input
                            type="email"
                            className={`preview-input ${errorMsg ? 'error' : ''}`}
                            placeholder={field.placeholder || ''}
                            value={formValues[field.id] || ''}
                            onChange={(e) => handleInputChange(field.id, e.target.value)}
                          />
                          {errorMsg && <div className="preview-input-error-msg">{errorMsg}</div>}
                        </>
                      )}

                      {field.type === 'phone' && (
                        <>
                          <input
                            type="tel"
                            className={`preview-input ${errorMsg ? 'error' : ''}`}
                            placeholder={field.placeholder || ''}
                            value={formValues[field.id] || ''}
                            onChange={(e) => handleInputChange(field.id, e.target.value)}
                          />
                          {errorMsg && <div className="preview-input-error-msg">{errorMsg}</div>}
                        </>
                      )}

                      {field.type === 'date' && (
                        <>
                          <input
                            type="date"
                            className={`preview-input ${errorMsg ? 'error' : ''}`}
                            value={formValues[field.id] || ''}
                            onChange={(e) => handleInputChange(field.id, e.target.value)}
                          />
                          {errorMsg && <div className="preview-input-error-msg">{errorMsg}</div>}
                        </>
                      )}

                      {field.type === 'file' && (
                        <>
                          <div style={{ position: 'relative' }}>
                            <input
                              type="file"
                              id={`file-input-${field.id}`}
                              style={{ display: 'none' }}
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                handleInputChange(field.id, file ? file.name : '');
                              }}
                            />
                            <label
                              htmlFor={`file-input-${field.id}`}
                              className={`preview-input ${errorMsg ? 'error' : ''}`}
                              style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
                            >
                              <Upload size={16} style={{ color: 'var(--accent-blue)' }} />
                              <span style={{ fontSize: '0.9rem', color: formValues[field.id] ? 'var(--text-main)' : 'var(--text-muted)' }}>
                                {formValues[field.id] || 'Select file to upload...'}
                              </span>
                            </label>
                          </div>
                          {errorMsg && <div className="preview-input-error-msg">{errorMsg}</div>}
                        </>
                      )}

                      {field.type === 'dropdown' && (
                        <>
                          <select
                            className={`preview-input ${errorMsg ? 'error' : ''}`}
                            value={formValues[field.id] || ''}
                            onChange={(e) => handleInputChange(field.id, e.target.value)}
                          >
                            <option value="">{field.placeholder || 'Select option...'}</option>
                            {field.options?.map((opt, i) => (
                              <option key={i} value={opt}>{opt}</option>
                            ))}
                          </select>
                          {errorMsg && <div className="preview-input-error-msg">{errorMsg}</div>}
                        </>
                      )}

                      {field.type === 'radio' && (
                        <>
                          <div className="preview-choice-list">
                            {field.options?.map((opt, i) => (
                              <label key={i} className="preview-choice-item">
                                <input
                                  type="radio"
                                  className="config-checkbox"
                                  name={`radio-group-${field.id}`}
                                  value={opt}
                                  checked={formValues[field.id] === opt}
                                  onChange={() => handleInputChange(field.id, opt)}
                                />
                                <span>{opt}</span>
                              </label>
                            ))}
                          </div>
                          {errorMsg && <div className="preview-input-error-msg">{errorMsg}</div>}
                        </>
                      )}

                      {field.type === 'checkbox' && (
                        <>
                          <div className="preview-choice-list">
                            {field.options?.map((opt, i) => {
                              const list: string[] = formValues[field.id] || [];
                              return (
                                <label key={i} className="preview-choice-item">
                                  <input
                                    type="checkbox"
                                    className="config-checkbox"
                                    value={opt}
                                    checked={list.includes(opt)}
                                    onChange={(e) => handleCheckboxGroupChange(field.id, opt, e.target.checked)}
                                  />
                                  <span>{opt}</span>
                                </label>
                              );
                            })}
                          </div>
                          {errorMsg && <div className="preview-input-error-msg">{errorMsg}</div>}
                        </>
                      )}

                      {field.type === 'title' && (
                        <div className="preview-title-block">{field.label}</div>
                      )}

                      {field.type === 'description' && (
                        <div className="preview-desc-block">{field.label}</div>
                      )}

                      {field.type === 'newline' && (
                        <div className="preview-newline-block" />
                      )}

                      {field.type === 'pagebreak' && (
                        <div className="preview-pagebreak-block">
                          <div className="preview-pagebreak-line" />
                          <span className="preview-pagebreak-badge">Next Page</span>
                          <div className="preview-pagebreak-line" />
                        </div>
                      )}

                      {field.type === 'hidden' && (
                        <input type="hidden" value={field.defaultValue || ''} />
                      )}

                      {field.type === 'state' && (
                        <>
                          <select
                            className={`preview-input ${errorMsg ? 'error' : ''}`}
                            value={formValues[field.id] || ''}
                            onChange={(e) => handleInputChange(field.id, e.target.value)}
                          >
                            <option value="">{field.placeholder || 'Select State...'}</option>
                            {(field.options && field.options.length > 0 ? field.options : STATES).map((st) => (
                              <option key={st} value={st}>{st}</option>
                            ))}
                          </select>
                          {errorMsg && <div className="preview-input-error-msg">{errorMsg}</div>}
                        </>
                      )}

                      {field.type === 'city' && (
                        <>
                          <select
                            className={`preview-input ${errorMsg ? 'error' : ''}`}
                            value={formValues[field.id] || ''}
                            onChange={(e) => handleInputChange(field.id, e.target.value)}
                          >
                            <option value="">{field.placeholder || 'Select City...'}</option>
                            {(field.options && field.options.length > 0 ? field.options : Object.values(CITIES_BY_STATE).flat()).map((ct, idx) => (
                              <option key={idx} value={ct}>{ct}</option>
                            ))}
                          </select>
                          {errorMsg && <div className="preview-input-error-msg">{errorMsg}</div>}
                        </>
                      )}

                      {field.type === 'state_city' && (() => {
                        const { states: parsedStates, citiesByState: parsedCitiesByState } = parseStateCityOptions(field.options);
                        const selectedState = formValues[`${field.id}_state`];
                        return (
                          <div className="preview-location-combo">
                            <div>
                              <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>State</label>
                              <select
                                className={`preview-input ${stateError ? 'error' : ''}`}
                                value={selectedState || ''}
                                onChange={(e) => handleStateChange(field.id, e.target.value, true)}
                              >
                                <option value="">Select State...</option>
                                {parsedStates.map((st) => (
                                  <option key={st} value={st}>{st}</option>
                                ))}
                              </select>
                              {stateError && <div className="preview-input-error-msg">{stateError}</div>}
                            </div>
                            <div>
                              <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>City</label>
                              <select
                                className={`preview-input ${cityError ? 'error' : ''}`}
                                value={formValues[`${field.id}_city`] || ''}
                                onChange={(e) => handleCityChange(field.id, e.target.value, true)}
                                disabled={!selectedState}
                              >
                                <option value="">Select City...</option>
                                {selectedState && 
                                  (parsedCitiesByState[selectedState] || []).map((ct) => (
                                    <option key={ct} value={ct}>{ct}</option>
                                  ))
                                }
                              </select>
                              {cityError && <div className="preview-input-error-msg">{cityError}</div>}
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  );
                })
              )}

              {schema.fields.length > 0 && (
                <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                  <button type="button" className="button-secondary" onClick={handleReset}>
                    Clear
                  </button>
                  <button type="submit" className="button-primary">
                    Submit Form
                  </button>
                </div>
              )}
            </form>
          )}
        </div>

        <div className="preview-modal-footer">
          <button className="button-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
