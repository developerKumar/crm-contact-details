import React from 'react';
import Icon from '../atoms/Icon';
import type { Note } from '../../types';

interface NoteItemProps {
  note: Note;
  className?: string;
}

const NoteItem: React.FC<NoteItemProps> = ({
  note,
  className = ''
}) => {
  return (
    <div className={`border-b border-gray-200 pb-3 ${className}`}>
      <div className="text-sm text-gray-700 mb-2 leading-relaxed break-words">
        {note.content}
      </div>
      
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-500">
          {note.timestamp}
        </span>
        
        <div className="flex items-center space-x-1">
          <button className="text-gray-400 hover:text-gray-600 p-1">
            <Icon name="pin" size="sm" />
          </button>
          <button className="text-gray-400 hover:text-gray-600 p-1">
            <Icon name="edit" size="sm" />
          </button>
          <button className="text-gray-400 hover:text-red-600 p-1">
            <Icon name="trash" size="sm" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoteItem; 