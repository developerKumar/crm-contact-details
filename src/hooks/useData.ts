import { useState, useEffect } from 'react';
import layoutConfig from '../data/layout.json';
import contactFieldsConfig from '../data/contactFields.json';
import contactData from '../data/contactData.json';
import conversationsData from '../data/conversations.json';
import notesData from '../data/notes.json';
import type { LayoutConfig, ContactFieldsConfig, ContactData, Conversation, Note } from '../types';

// Cache for storing fetched data
const cache = new Map();

export const useData = <T>(key: string, data: T): { data: T | null; loading: boolean; error: string | null } => {
  const [state, setState] = useState<{ data: T | null; loading: boolean; error: string | null }>({
    data: null,
    loading: true,
    error: null
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Check cache first
        if (cache.has(key)) {
          setState({ data: cache.get(key), loading: false, error: null });
          return;
        }

        // Simulate successful API call
        cache.set(key, data);
        setState({ data, loading: false, error: null });
      } catch (error) {
        setState({ data: null, loading: false, error: 'Failed to fetch data' });
      }
    };

    fetchData();
  }, [key, data]);

  return state;
};

export const useLayoutConfig = () => useData('layout', layoutConfig as LayoutConfig);
export const useContactFieldsConfig = () => useData('contactFields', contactFieldsConfig as ContactFieldsConfig);
export const useContactData = () => useData('contactData', contactData as ContactData);
export const useConversations = () => useData('conversations', conversationsData as Conversation[]);
export const useNotes = () => useData('notes', notesData as Note[]); 