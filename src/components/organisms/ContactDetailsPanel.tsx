import React, { useState } from 'react';
import ContactFolder from '../molecules/ContactFolder';
import Tag from '../atoms/Tag';
import Icon from '../atoms/Icon';
import Input from '../atoms/Input';
import type { ContactFieldsConfig, ContactData } from '../../types';

interface ContactDetailsPanelProps {
  contactFieldsConfig: ContactFieldsConfig;
  contactData: ContactData;
  onFieldChange: (key: string, value: string | string[]) => void;
  className?: string;
}

const ContactDetailsPanel: React.FC<ContactDetailsPanelProps> = ({
  contactFieldsConfig,
  contactData,
  onFieldChange,
  className = ''
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFolders = contactFieldsConfig.folders.filter(folder => {
    if (!searchQuery) return true;
    return folder.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
           folder.fields.some(field => 
             field.label.toLowerCase().includes(searchQuery.toLowerCase())
           );
  });

  return (
    <div className={`bg-white border border-gray-200 rounded-lg flex flex-col lg:h-full lg:overflow-y-auto lg:max-h-[calc(100vh-3.2rem)] ${className}`}>
      {/* Header */}
      <div className="p-4 border-b border-gray-200 flex-shrink-0">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <button className="text-gray-400 hover:text-gray-600">
              <Icon name="chevron-left" size="sm" />
            </button>
            <h2 className="text-lg font-semibold text-gray-900">Contact Details</h2>
            <span className="text-sm text-gray-500">1 of 356</span>
            <div className="flex items-center space-x-1">
              <button className="text-gray-400 hover:text-gray-600">
                <Icon name="chevron-left" size="sm" />
              </button>
              <button className="text-gray-400 hover:text-gray-600">
                <Icon name="chevron-right" size="sm" />
              </button>
            </div>
          </div>
        </div>

        {/* Contact Profile Section */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2 sm:space-x-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold text-base sm:text-lg">
              {contactData.firstName.charAt(0)}{contactData.lastName.charAt(0)}
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-gray-900">
                {contactData.firstName} {contactData.lastName}
              </h1>
            </div>
          </div>
          <button className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
            <Icon name="phone" size="sm" className="text-white" />
          </button>
        </div>

        {/* Owner & Followers */}
        <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 mb-3">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-gray-300 rounded-full"></div>
            <span className="text-sm text-gray-600">Owner:</span>
            <span className="text-sm font-medium text-gray-900">{contactData.owner}</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="flex -space-x-1">
              <div className="w-5 h-5 bg-gray-300 rounded-full border-2 border-white"></div>
              <div className="w-5 h-5 bg-gray-400 rounded-full border-2 border-white"></div>
            </div>
            <span className="text-sm text-gray-600">15+</span>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          {contactData.tags.map((tag, index) => (
            <Tag key={index} variant="primary" className="text-xs">
              {tag}
            </Tag>
          ))}
          <Tag variant="primary" className="text-xs">+15</Tag>
        </div>

        {/* Action Tabs */}
        <div className="flex items-center space-x-1 mb-4 overflow-x-auto">
          <button className="px-2 sm:px-3 py-1 bg-blue-600 text-white text-xs sm:text-sm rounded-md hover:bg-blue-700 whitespace-nowrap">All Fields</button>
          <button className="px-2 sm:px-3 py-1 text-gray-600 text-xs sm:text-sm hover:bg-gray-100 rounded-md whitespace-nowrap">DND</button>
          <button className="px-2 sm:px-3 py-1 text-gray-600 text-xs sm:text-sm hover:bg-gray-100 rounded-md whitespace-nowrap">Actions</button>
        </div>

        {/* Search */}
        <div className="relative">
          <Input
            type="text"
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search Fields and Folders"
            className="w-full pl-10 pr-10"
          />
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
            <Icon name="search" size="sm" className="text-gray-400" />
          </div>
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            <Icon name="filter" size="sm" className="text-gray-400" />
          </div>
        </div>
      </div>

      {/* Folders */}
      <div className="lg:flex-1 lg:overflow-y-auto lg:min-h-0">
        <div className="p-4 space-y-4 pb-8">
          {filteredFolders.map((folder) => (
            <ContactFolder
              key={folder.name}
              folder={folder}
              contactData={contactData}
              onFieldChange={onFieldChange}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContactDetailsPanel; 