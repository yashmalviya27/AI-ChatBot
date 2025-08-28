import React from 'react';
import MessageBubble from './MessageBubble';

const ChatArea = ({ messages }) => {
  return (
    <div className="flex-1 overflow-y-auto p-4">
      <div className="flex flex-col space-y-4">
        {messages.map((msg, index) => (
          <MessageBubble key={index} message={msg} />
        ))}
      </div>
    </div>
  );
};

export default ChatArea;