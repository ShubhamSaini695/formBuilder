export type FieldType =
  | 'text'
  | 'textarea'
  | 'number'
  | 'email'
  | 'phone'
  | 'dropdown'
  | 'radio'
  | 'checkbox'
  | 'date'
  | 'file'
  | 'title'
  | 'description'
  | 'newline'
  | 'pagebreak'
  | 'hidden'
  | 'state'
  | 'city'
  | 'state_city';

export interface FieldInstance {
  id: string;
  type: FieldType;
  label: string;
  placeholder?: string;
  required: boolean;
  cssClass: string;
  defaultValue?: string;
  minChars?: number;
  maxChars?: number;
  options?: string[]; // Used for dropdown, radio, checkbox options list
}

export interface FormSchema {
  title: string;
  submissionUrl: string;
  fields: FieldInstance[];
}

export interface HistoryState {
  fields: FieldInstance[];
}
