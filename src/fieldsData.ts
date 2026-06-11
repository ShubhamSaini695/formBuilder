import {
  Type,
  AlignLeft,
  Hash,
  Mail,
  Phone,
  List,
  CircleDot,
  CheckSquare,
  Calendar,
  Upload,
  Heading,
  FileText,
  CornerDownLeft,
  FileDiff,
  EyeOff,
  MapPin,
  Building2,
  Map
} from 'lucide-react';
import type { FieldType, FieldInstance } from './types';

export interface FieldDefinition {
  type: FieldType;
  label: string;
  category: 'Inputs' | 'Choices' | 'Layout' | 'Location';
  icon: any;
  defaultConfig: Omit<FieldInstance, 'id'>;
}

export const FIELD_DEFINITIONS: FieldDefinition[] = [
  {
    type: 'text',
    label: 'Text Input',
    category: 'Inputs',
    icon: Type,
    defaultConfig: {
      type: 'text',
      label: 'Text Input',
      placeholder: 'Enter text...',
      required: false,
      cssClass: '',
      defaultValue: '',
      minChars: undefined,
      maxChars: undefined
    }
  },
  {
    type: 'textarea',
    label: 'Text Area',
    category: 'Inputs',
    icon: AlignLeft,
    defaultConfig: {
      type: 'textarea',
      label: 'Text Area',
      placeholder: 'Enter details...',
      required: false,
      cssClass: '',
      defaultValue: '',
      minChars: undefined,
      maxChars: undefined
    }
  },
  {
    type: 'number',
    label: 'Number Input',
    category: 'Inputs',
    icon: Hash,
    defaultConfig: {
      type: 'number',
      label: 'Number Input',
      placeholder: 'Enter number...',
      required: false,
      cssClass: '',
      defaultValue: ''
    }
  },
  {
    type: 'email',
    label: 'Email Input',
    category: 'Inputs',
    icon: Mail,
    defaultConfig: {
      type: 'email',
      label: 'Email Input',
      placeholder: 'name@example.com',
      required: false,
      cssClass: '',
      defaultValue: ''
    }
  },
  {
    type: 'phone',
    label: 'Phone Input',
    category: 'Inputs',
    icon: Phone,
    defaultConfig: {
      type: 'phone',
      label: 'Phone Input',
      placeholder: '+1 (555) 000-0000',
      required: false,
      cssClass: '',
      defaultValue: ''
    }
  },
  {
    type: 'dropdown',
    label: 'Dropdown',
    category: 'Choices',
    icon: List,
    defaultConfig: {
      type: 'dropdown',
      label: 'Select Option',
      required: false,
      cssClass: '',
      options: ['Option 1', 'Option 2', 'Option 3']
    }
  },
  {
    type: 'radio',
    label: 'Radio Buttons',
    category: 'Choices',
    icon: CircleDot,
    defaultConfig: {
      type: 'radio',
      label: 'Choose Option',
      required: false,
      cssClass: '',
      options: ['Option 1', 'Option 2']
    }
  },
  {
    type: 'checkbox',
    label: 'Checkboxes',
    category: 'Choices',
    icon: CheckSquare,
    defaultConfig: {
      type: 'checkbox',
      label: 'Check options',
      required: false,
      cssClass: '',
      options: ['Option A', 'Option B']
    }
  },
  {
    type: 'date',
    label: 'Date Picker',
    category: 'Inputs',
    icon: Calendar,
    defaultConfig: {
      type: 'date',
      label: 'Select Date',
      required: false,
      cssClass: ''
    }
  },
  {
    type: 'file',
    label: 'File Upload',
    category: 'Inputs',
    icon: Upload,
    defaultConfig: {
      type: 'file',
      label: 'Upload File',
      required: false,
      cssClass: ''
    }
  },
  {
    type: 'title',
    label: 'Title',
    category: 'Layout',
    icon: Heading,
    defaultConfig: {
      type: 'title',
      label: 'Section Title',
      required: false,
      cssClass: ''
    }
  },
  {
    type: 'description',
    label: 'Description',
    category: 'Layout',
    icon: FileText,
    defaultConfig: {
      type: 'description',
      label: 'This is a description text. Provide supplementary instructions here.',
      required: false,
      cssClass: ''
    }
  },
  {
    type: 'newline',
    label: 'New Line',
    category: 'Layout',
    icon: CornerDownLeft,
    defaultConfig: {
      type: 'newline',
      label: 'New Line Spacer',
      required: false,
      cssClass: ''
    }
  },
  {
    type: 'pagebreak',
    label: 'Page Break',
    category: 'Layout',
    icon: FileDiff,
    defaultConfig: {
      type: 'pagebreak',
      label: 'Page Break',
      required: false,
      cssClass: ''
    }
  },
  {
    type: 'hidden',
    label: 'Hidden Field',
    category: 'Layout',
    icon: EyeOff,
    defaultConfig: {
      type: 'hidden',
      label: 'Hidden Input',
      required: false,
      cssClass: '',
      defaultValue: 'secret-token'
    }
  },
  {
    type: 'state',
    label: 'State',
    category: 'Location',
    icon: MapPin,
    defaultConfig: {
      type: 'state',
      label: 'State/Region',
      required: false,
      cssClass: '',
      placeholder: 'Select State',
      options: ['Karnataka', 'Maharashtra', 'Delhi', 'Uttar Pradesh', 'Gujarat']
    }
  },
  {
    type: 'city',
    label: 'City',
    category: 'Location',
    icon: Building2,
    defaultConfig: {
      type: 'city',
      label: 'City/Town',
      required: false,
      cssClass: '',
      placeholder: 'Select City',
      options: ['Bengaluru', 'Mumbai', 'Pune', 'New Delhi', 'Lucknow', 'Ahmedabad']
    }
  },
  {
    type: 'state_city',
    label: 'State & City Combined',
    category: 'Location',
    icon: Map,
    defaultConfig: {
      type: 'state_city',
      label: 'State & City Combined',
      required: false,
      cssClass: '',
      options: [
        'Karnataka: Bengaluru, Mysuru, Mangaluru, Hubli',
        'Maharashtra: Mumbai, Pune, Nagpur, Nashik',
        'Delhi: New Delhi, Dwarka, Rohini, Connaught Place',
        'Uttar Pradesh: Lucknow, Kanpur, Noida, Ghaziabad',
        'Gujarat: Ahmedabad, Surat, Vadodara, Rajkot'
      ]
    }
  }
];
