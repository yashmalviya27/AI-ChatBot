import { useRef, useEffect, useState } from "react";
import { io } from "socket.io-client";
import "./App.css";
const CONTACT = {
  name: "Ai Boat",
  avatar: "https://randomuser.me/api/portraits/men/32.jpg",
};

function App() {
  const [messages, setMessages] = useState([]);
  const [socket, setSocket] = useState(null);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    const socketInstance = io("http://localhost:3000");
    setSocket(socketInstance);

    socketInstance.on("ai-message-response", (data) => {
      setIsTyping(false);
      typeWriterAddMessage(data);
    });

    return () => {
      socketInstance.disconnect();
    };
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Typewriter effect for AI message
  const typeWriterAddMessage = (fullText) => {
    let index = 0;
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        text: "",
        sender: "contact",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        isTyping: true,
      },
    ]);
    const interval = setInterval(() => {
      setMessages((prev) => {
        const lastMsg = prev[prev.length - 1];
        if (!lastMsg || lastMsg.sender !== "contact" || !lastMsg.isTyping) return prev;
        const updatedMsg = {
          ...lastMsg,
          text: fullText.slice(0, index + 1),
        };
        const newMsgs = [...prev.slice(0, -1), updatedMsg];
        return newMsgs;
      });
      index++;
      if (index >= fullText.length) {
        clearInterval(interval);
        setMessages((prev) => {
          const lastMsg = prev[prev.length - 1];
          if (!lastMsg) return prev;
          return [
            ...prev.slice(0, -1),
            { ...lastMsg, text: fullText, isTyping: false },
          ];
        });
      }
    }, 25); // speed of typing
  };

  const handleSend = () => {
    if (input.trim() === "" || !socket) return;
    setMessages([
      ...messages,
      {
        id: Date.now(),
        text: input,
        sender: "me",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
    setIsTyping(true);
    socket.emit("ai-massage", input);
    setInput("");
  };

  const handleInputKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="animated-gradient-bg flex items-center justify-center min-h-screen font-sans transition-colors duration-1000 w-full h-screen">
      <div className="w-full h-full flex flex-col rounded-none shadow-2xl bg-white/30 backdrop-blur-lg border border-white/40 md:rounded-3xl md:w-[95vw] md:h-[95vh] max-w-3xl mx-auto">
        {/* Header */}
        <div className="flex items-center px-4 py-4 bg-white/60 md:rounded-t-3xl shadow backdrop-blur-md border-b border-white/30">
          <img src={CONTACT.avatar} alt="avatar" className="w-11 h-11 rounded-full mr-3 border-2 border-indigo-300 shadow" />
          <span className="font-normal text-lg text-indigo-800 drop-shadow">💬 {CONTACT.name}</span>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto px-2 py-4 space-y-5 bg-transparent">
          {messages.map((msg, idx) =>
            msg.sender === "me" ? (
              <div key={msg.id} className="flex justify-end animate-fade-in">
                <div className="flex flex-col items-end">
                  <div className="flex items-center gap-1 mb-1">
                    <span className="text-xs text-gray-400">You</span>
                    <svg className="text-green-400" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 8l4 4 6-8" />
                    </svg>
                  </div>
                  <div className="max-w-[80vw] md:max-w-md bg-gradient-to-br from-indigo-500 to-blue-500 text-white rounded-2xl rounded-br-md px-5 py-3 shadow-lg backdrop-blur-md bg-opacity-80 font-normal text-base leading-relaxed drop-shadow">
                    <div className="break-words">{msg.text}</div>
                  </div>
                  <div className="text-xs text-indigo-600 mt-1 pr-2 font-normal drop-shadow-sm">{msg.timestamp}</div>
                </div>
              </div>
            ) : (
              <div key={msg.id} className="flex items-start animate-fade-in">
                <img src={CONTACT.avatar} alt="avatar" className="w-8 h-8 rounded-full mr-2 border border-indigo-200 shadow" />
                <div className="flex flex-col">
                  <span className="text-[11px] text-indigo-400 font-semibold mb-1 ml-1 flex items-center gap-1">
                    <svg className="inline-block" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="7" cy="7" r="6" />
                      <path d="M7 4v3l2 2" />
                    </svg>
                    AI Reply
                  </span>
                  <div className="max-w-[80vw] md:max-w-md bg-white/90 text-gray-900 rounded-2xl rounded-bl-md px-5 py-3 shadow-lg backdrop-blur-md border border-white/60 font-normal text-base leading-relaxed drop-shadow">
                    <div className="break-words">
                      {msg.text}
                      {msg.isTyping && <span className="animate-pulse">|</span>}
                    </div>
                  </div>
                  <div className="text-xs text-gray-600 mt-1 pl-2 font-normal drop-shadow-sm">{msg.timestamp}</div>
                </div>
              </div>
            )
          )}
          {/* Typing indicator */}
          {isTyping && (
            <div className="flex items-end animate-fade-in">
              <img src={CONTACT.avatar} alt="avatar" className="w-8 h-8 rounded-full mr-2 border border-indigo-200 shadow" />
              <div className="flex flex-col">
                <span className="text-[11px] text-indigo-400 font-semibold mb-1 ml-1 flex items-center gap-1">
                  <svg className="inline-block" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="7" cy="7" r="6" />
                    <path d="M7 4v3l2 2" />
                  </svg>
                  AI Reply
                </span>
                <div className="max-w-[80vw] md:max-w-md bg-white/80 text-gray-500 rounded-2xl rounded-bl-md px-5 py-3 shadow-lg backdrop-blur-md border border-white/60 font-normal text-base leading-relaxed drop-shadow">
                  <span className="flex items-center gap-2">
                    <span className="animate-bounce">●</span>
                    <span className="animate-bounce delay-150">●</span>
                    <span className="animate-bounce delay-300">●</span>
                    <span className="ml-2">{CONTACT.name} is typing...</span>
                  </span>
                </div>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Footer */}
        <div className="bg-white/60 md:rounded-b-3xl px-4 py-3 flex items-end gap-2 border-t border-white/30 backdrop-blur-md">
          <button className="text-indigo-400 hover:text-indigo-600 p-2 transition">
            <svg width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="13" cy="13" r="11" />
              <path d="M17 11l-4 4m0 0l-4-4m4 4V7" />
            </svg>
          </button>
          <textarea
            className="flex-1 resize-none rounded-2xl border border-indigo-100 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-white/80 text-gray-800 placeholder-gray-400 shadow font-normal text-base"
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="Type a message"
            style={{ minHeight: "40px", maxHeight: "100px" }}
          />
          <button
            className="bg-gradient-to-br from-indigo-500 to-blue-500 hover:from-indigo-600 hover:to-blue-600 text-white rounded-full p-3 flex items-center justify-center shadow-lg transition"
            onClick={handleSend}
          >
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 11l16-5-5 16-2.5-6.5L3 11z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
