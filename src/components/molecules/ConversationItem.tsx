import React from 'react';
import type { Conversation } from '../../types';

interface ConversationItemProps {
  conversation: Conversation;
  className?: string;
}

const ConversationItem: React.FC<ConversationItemProps> = ({
  conversation,
  className = ''
}) => {
  return (
    <div className={`border-b border-gray-200 pb-3 ${className}`}>
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-medium text-gray-900 truncate">
            {conversation.subject}
          </h4>
          <div className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-2 text-xs text-gray-500 mt-1">
            <span>{conversation.sender}</span>
            <span className="hidden sm:inline">•</span>
            <span>{conversation.recipient}</span>
            <span className="hidden sm:inline">•</span>
            <span>{conversation.timestamp}</span>
          </div>
        </div>
      </div>
      
      <div className="text-sm text-gray-700 mb-3 whitespace-pre-line break-words">
        {conversation.content}
      </div>
      
      {conversation.actions && conversation.actions.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {conversation.actions.map((action, index) => (
            <button
              key={index}
              className={`px-2 sm:px-3 py-1 text-xs rounded-md whitespace-nowrap ${
                action === 'Track Your Order' 
                  ? 'bg-blue-600 text-white hover:bg-blue-700' 
                  : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              {action}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ConversationItem; 