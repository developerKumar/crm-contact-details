import React, { useState } from 'react';
import ConversationItem from '../molecules/ConversationItem';

import Icon from '../atoms/Icon';
import Input from '../atoms/Input';
import type { Conversation } from '../../types';

interface ConversationsPanelProps {
  conversations: Conversation[];
  className?: string;
}

const ConversationsPanel: React.FC<ConversationsPanelProps> = ({
  conversations,
  className = ''
}) => {
  const [message, setMessage] = useState('');
  const [isTyping] = useState(false);

  const handleSendMessage = () => {
    if (message.trim()) {
      // In a real app, this would send the message
      console.log('Sending message:', message);
      setMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className={`bg-white border border-gray-200 rounded-lg flex flex-col lg:h-full lg:overflow-y-auto lg:max-h-[calc(100vh-3.2rem)] ${className}`}>
      {/* Header */}
      <div className="p-3 sm:p-4 border-b border-gray-200 flex-shrink-0">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-semibold text-gray-900">Conversations</h2>
          <button className="text-gray-400 hover:text-gray-600">
            <Icon name="chevron-down" size="sm" />
          </button>
        </div>
      </div>

      {/* Conversations List */}
      <div className="lg:flex-1 lg:overflow-y-auto lg:min-h-0">
        <div className="p-3 sm:p-4 space-y-2 sm:space-y-3">
          {conversations.map((conversation) => (
            <ConversationItem
              key={conversation.id}
              conversation={conversation}
            />
          ))}
          
          {/* Typing indicator */}
          {isTyping && (
            <div className="text-xs text-gray-500 italic">
              Olivia is typing...
            </div>
          )}
        </div>
      </div>

      {/* Message Input */}
      <div className="p-3 sm:p-4 border-t border-gray-200 flex-shrink-0">
        <div className="flex items-end space-x-2">
          <div className="flex-1">
            <div className="relative">
              <Input
                type="text"
                value={message}
                onChange={setMessage}
                placeholder="Type your message..."
                onKeyPress={handleKeyPress}
                className="pr-16 sm:pr-20"
              />
              <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center space-x-1">
                <button className="text-gray-400 hover:text-gray-600">
                  <Icon name="edit" size="sm" />
                </button>
                <button
                  onClick={handleSendMessage}
                  disabled={!message.trim()}
                  className="text-blue-600 hover:text-blue-700 disabled:text-gray-400 disabled:cursor-not-allowed"
                >
                  <Icon name="paper-airplane" size="sm" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConversationsPanel; 