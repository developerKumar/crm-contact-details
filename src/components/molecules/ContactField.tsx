import React, { useState } from 'react';
import Input from '../atoms/Input';
import Icon from '../atoms/Icon';
import type { ContactField as ContactFieldType } from '../../types';

interface ContactFieldProps {
  field: ContactFieldType;
  value: string | string[];
  onChange: (key: string, value: string | string[]) => void;
  className?: string;
}

const ContactField: React.FC<ContactFieldProps> = ({
  field,
  value,
  onChange,
  className = ''
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(Array.isArray(value) ? value.join(', ') : value);

  const handleSave = () => {
    if (field.type === 'multi-select') {
      const arrayValue = editValue.split(',').map(v => v.trim()).filter(v => v);
      onChange(field.key, arrayValue);
    } else {
      onChange(field.key, editValue);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditValue(Array.isArray(value) ? value.join(', ') : value);
    setIsEditing(false);
  };

  const renderFieldContent = () => {
    if (isEditing) {
      return (
        <div className="flex items-center space-x-2">
          <Input
            type={field.type === 'email' ? 'email' : field.type === 'phone' ? 'tel' : 'text'}
            value={editValue}
            onChange={setEditValue}
            className="flex-1"
          />
          <button
            onClick={handleSave}
            className="text-green-600 hover:text-green-800"
          >
            <Icon name="edit" size="sm" />
          </button>
          <button
            onClick={handleCancel}
            className="text-gray-600 hover:text-gray-800"
          >
            <Icon name="trash" size="sm" />
          </button>
        </div>
      );
    }

    const displayValue = Array.isArray(value) ? value.join(', ') : value;

    return (
      <div className="flex items-center justify-between group">
        <span className="text-gray-900">{displayValue}</span>
        <button
          onClick={() => setIsEditing(true)}
          className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 hover:text-gray-600"
        >
          <Icon name="edit" size="sm" />
        </button>
      </div>
    );
  };

  const renderFieldWithIcon = () => {
    const content = renderFieldContent();
    
    if (field.type === 'phone') {
      return (
        <div className="flex items-center space-x-2">
          <div className="flex-1">{content}</div>
          <div className="flex items-center space-x-1">
            <Icon name="flag" size="sm" className="text-gray-400" />
            <button className="text-green-600 hover:text-green-700">
              <Icon name="phone" size="sm" />
            </button>
          </div>
        </div>
      );
    }

    return content;
  };

  return (
    <div className={`py-1 ${className}`}>
      <div className="text-xs font-medium text-gray-600 mb-1">
        {field.label}
      </div>
      <div className="text-sm text-gray-900 break-words">
        {renderFieldWithIcon()}
      </div>
    </div>
  );
};

export default ContactField; 