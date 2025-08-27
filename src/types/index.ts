export interface ContactField {
  key: string;
  label: string;
  type: 'string' | 'phone' | 'email' | 'radio' | 'multi-select';
}

export interface ContactFolder {
  name: string;
  fields: ContactField[];
}

export interface ContactFieldsConfig {
  folders: ContactFolder[];
}

export interface LayoutConfig {
  layout: string[];
}

export interface ContactData {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  address: string;
  businessName: string;
  streetAddress: string;
  city: string;
  country: string;
  owner: string;
  followers: string[];
  tags: string[];
}

export interface Conversation {
  id: string;
  subject: string;
  sender: string;
  recipient: string;
  timestamp: string;
  content: string;
  actions?: string[];
}

export interface Note {
  id: string;
  content: string;
  timestamp: string;
  isPinned?: boolean;
} 