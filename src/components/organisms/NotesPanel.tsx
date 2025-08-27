import React, { useState } from 'react';
import NoteItem from '../molecules/NoteItem';
import Button from '../atoms/Button';
import Icon from '../atoms/Icon';
import type { Note } from '../../types';

interface NotesPanelProps {
  notes: Note[];
  className?: string;
}

const NotesPanel: React.FC<NotesPanelProps> = ({
  notes,
  className = ''
}) => {
  const [isAddingNote, setIsAddingNote] = useState(false);
  const [newNoteContent, setNewNoteContent] = useState('');

  const handleAddNote = () => {
    if (newNoteContent.trim()) {
      // In a real app, this would add the note
      console.log('Adding note:', newNoteContent);
      setNewNoteContent('');
      setIsAddingNote(false);
    }
  };

  const handleCancelAdd = () => {
    setNewNoteContent('');
    setIsAddingNote(false);
  };

  return (
    <div className={`bg-white border border-gray-200 rounded-lg flex flex-col lg:h-full lg:overflow-y-auto lg:max-h-[calc(100vh-3.2rem)] ${className}`}>
      {/* Header */}
      <div className="p-3 sm:p-4 border-b border-gray-200 flex-shrink-0">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-semibold text-gray-900">Notes</h2>
          <div className="flex items-center space-x-2">
            <button className="text-gray-400 hover:text-gray-600">
              <Icon name="refresh" size="sm" />
            </button>
            <button
              className="text-gray-400 hover:text-gray-600"
              onClick={() => setIsAddingNote(true)}
            >
              <Icon name="plus" size="sm" />
            </button>
          </div>
        </div>
      </div>

      {/* Notes List */}
      <div className="lg:flex-1 lg:overflow-y-auto lg:min-h-0">
        <div className="p-3 sm:p-4 space-y-2 sm:space-y-3">
          {isAddingNote && (
            <div className="border border-gray-200 rounded-lg p-4">
              <textarea
                value={newNoteContent}
                onChange={(e) => setNewNoteContent(e.target.value)}
                placeholder="Add a new note..."
                className="w-full h-24 p-2 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                autoFocus
              />
              <div className="flex justify-end space-x-2 mt-2">
                <Button variant="outline" size="sm" onClick={handleCancelAdd}>
                  Cancel
                </Button>
                <Button variant="primary" size="sm" onClick={handleAddNote}>
                  Add Note
                </Button>
              </div>
            </div>
          )}
          
          {notes.map((note) => (
            <NoteItem
              key={note.id}
              note={note}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default NotesPanel; 