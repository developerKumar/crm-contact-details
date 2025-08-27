import React, { useState } from 'react';
import ContactField from './ContactField';
import Icon from '../atoms/Icon';
import type { ContactFolder as ContactFolderType, ContactData } from '../../types';

interface ContactFolderProps {
  folder: ContactFolderType;
  contactData: ContactData;
  onFieldChange: (key: string, value: string | string[]) => void;
  className?: string;
}

const ContactFolder: React.FC<ContactFolderProps> = ({
  folder,
  contactData,
  onFieldChange,
  className = ''
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className={`border border-gray-200 rounded-lg bg-white ${className}`}>
      <div className="flex items-center justify-between p-2 sm:p-3 bg-gray-50 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="text-gray-500 hover:text-gray-700"
          >
            <Icon 
              name={isCollapsed ? 'chevron-down' : 'chevron-up'} 
              size="sm" 
            />
          </button>
          <h3 className="text-sm font-medium text-gray-900">{folder.name}</h3>
        </div>
        <div className="flex items-center space-x-1">
          <button className="text-gray-400 hover:text-gray-600">
            <Icon name="plus" size="sm" />
          </button>
          <span className="text-xs text-gray-500 hidden sm:inline">Add</span>
        </div>
      </div>
      
      {!isCollapsed && (
        <div className="p-2 sm:p-3 space-y-2 sm:space-y-3">
          {folder.fields.map((field) => (
            <ContactField
              key={field.key}
              field={field}
              value={contactData[field.key as keyof ContactData] || ''}
              onChange={onFieldChange}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ContactFolder; 