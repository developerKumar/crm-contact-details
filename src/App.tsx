import React, { useState } from 'react';
import ContactDetailsTemplate from './components/templates/ContactDetailsTemplate';
import LoadingSpinner from './components/atoms/LoadingSpinner';
import { 
  useLayoutConfig, 
  useContactFieldsConfig, 
  useContactData, 
  useConversations, 
  useNotes 
} from './hooks/useData';
import type { ContactData } from './types';

function App() {
  const { data: layoutConfig, loading: layoutLoading, error: layoutError } = useLayoutConfig();
  const { data: contactFieldsConfig, loading: fieldsLoading, error: fieldsError } = useContactFieldsConfig();
  const { data: contactData, loading: contactLoading, error: contactError } = useContactData();
  const { data: conversations, loading: conversationsLoading, error: conversationsError } = useConversations();
  const { data: notes, loading: notesLoading, error: notesError } = useNotes();

  const [localContactData, setLocalContactData] = useState<ContactData | null>(null);

  // Use local state for contact data to allow editing
  React.useEffect(() => {
    if (contactData) {
      setLocalContactData(contactData);
    }
  }, [contactData]);

  const handleFieldChange = (key: string, value: string | string[]) => {
    if (localContactData) {
      setLocalContactData({
        ...localContactData,
        [key]: value
      });
    }
  };

  // Check if any data is still loading
  const isLoading = layoutLoading || fieldsLoading || contactLoading || conversationsLoading || notesLoading;
  
  // Check if any errors occurred
  const hasError = layoutError || fieldsError || contactError || conversationsError || notesError;

  if (isLoading) {
    return (
      <div className="h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <LoadingSpinner size="lg" className="mb-4" />
          <p className="text-gray-600">Loading contact details...</p>
        </div>
      </div>
    );
  }

  if (hasError) {
    return (
      <div className="h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-2">Error loading data</p>
          <p className="text-gray-600">Please try refreshing the page</p>
        </div>
      </div>
    );
  }

  if (!layoutConfig || !contactFieldsConfig || !localContactData || !conversations || !notes) {
    return (
      <div className="h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">No data available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="lg:h-full">
      <ContactDetailsTemplate
        layoutConfig={layoutConfig}
        contactFieldsConfig={contactFieldsConfig}
        contactData={localContactData}
        conversations={conversations}
        notes={notes}
        onFieldChange={handleFieldChange}
      />
    </div>
  );
}

export default App; 