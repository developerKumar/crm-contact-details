import React from 'react';
import ContactDetailsPanel from '../organisms/ContactDetailsPanel';
import ConversationsPanel from '../organisms/ConversationsPanel';
import NotesPanel from '../organisms/NotesPanel';
import type { LayoutConfig, ContactFieldsConfig, ContactData, Conversation, Note } from '../../types';

interface ContactDetailsTemplateProps {
  layoutConfig: LayoutConfig;
  contactFieldsConfig: ContactFieldsConfig;
  contactData: ContactData;
  conversations: Conversation[];
  notes: Note[];
  onFieldChange: (key: string, value: string | string[]) => void;
  className?: string;
}

const ContactDetailsTemplate: React.FC<ContactDetailsTemplateProps> = ({
  layoutConfig,
  contactFieldsConfig,
  contactData,
  conversations,
  notes,
  onFieldChange,
  className = ''
}) => {
  const renderPanel = (panelType: string) => {
    switch (panelType) {
      case 'contactDetails':
        return (
          <ContactDetailsPanel
            contactFieldsConfig={contactFieldsConfig}
            contactData={contactData}
            onFieldChange={onFieldChange}
          />
        );
      case 'conversations':
        return (
          <ConversationsPanel
            conversations={conversations}
          />
        );
      case 'notes':
        return (
          <NotesPanel
            notes={notes}
          />
        );
      default:
        return null;
    }
  };

  const getPanelWidth = (panelType: string) => {
    switch (panelType) {
      case 'contactDetails':
        return 'col-span-12 lg:col-span-3'; // Full width on mobile, 25% on large screens
      case 'conversations':
        return 'col-span-12 lg:col-span-6'; // Full width on mobile, 50% on large screens
      case 'notes':
        return 'col-span-12 lg:col-span-3'; // Full width on mobile, 25% on large screens
      default:
        return 'col-span-12';
    }
  };

  const getPanelClasses = (panelType: string) => {
    return `${getPanelWidth(panelType)} h-full lg:overflow-y-auto lg:max-h-[calc(100vh-3.2rem)]`;
  };

  return (
    <div className={`lg:h-full bg-gray-50 p-2 sm:p-4 lg:p-6 ${className}`}>
      <div className="max-w-7xl mx-auto lg:h-full">
        <div className="grid grid-cols-12 gap-2 sm:gap-4 lg:gap-6 lg:h-full">
          {layoutConfig.layout.map((panelType) => (
            <div key={panelType} className={getPanelClasses(panelType)}>
              {renderPanel(panelType)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContactDetailsTemplate; 