import React from 'react';

const MessageBubble = ({ message, sender }) => {
  const isSender = sender === 'me'; // Adjust this condition based on your logic

  return (
    <div className={`flex ${isSender ? 'justify-end' : 'justify-start'} mb-2`}>
      <div className={`max-w-xs rounded-lg p-2 text-white ${isSender ? 'bg-blue-500' : 'bg-gray-500'}`}>
        <p>{message}</p>
      </div>
    </div>
  );
};

export default MessageBubble;