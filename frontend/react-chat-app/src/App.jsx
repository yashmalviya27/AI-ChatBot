import { useState } from 'react';
import Header from './components/Header';
import ChatArea from './components/ChatArea';
import MessageInput from './components/MessageInput';

function App() {
  const [messages, setMessages] = useState([]);

  const sendMessage = (messageContent) => {
    const newMessage = {
      id: Date.now(),
      content: messageContent,
      sender: 'user', // or 'contact' based on your logic
    };
    setMessages((prevMessages) => [...prevMessages, newMessage]);
  };

  return (
    <div className="flex flex-col h-screen">
      <Header />
      <ChatArea messages={messages} />
      <MessageInput onSendMessage={sendMessage} />
    </div>
  );
}

export default App;