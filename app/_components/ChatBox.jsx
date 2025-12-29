"use client";
import { useState } from "react";

export default function ChatBox() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hi! How can I help you today?" },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (input.trim() === "") return;

    const newMessages = [...messages, { sender: "user", text: input }];

    // رد تلقائي بسيط
    newMessages.push({ sender: "bot", text: "Thanks! We'll get back to you soon." });

    setMessages(newMessages);
    setInput("");
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {/* الزرار */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-indigo-600 text-white px-4 py-2 rounded shadow hover:bg-indigo-700 transition"
      >
        {isOpen ? "Close Chat" : "Open Chat"}
      </button>

      {/* مربع الشات */}
      {isOpen && (
        <div className="mt-2 w-80 bg-white shadow-lg border rounded-lg p-4">
          <h2 className="text-lg font-semibold mb-2">Chat With Us</h2>
          <div className="h-64 overflow-y-auto mb-2 border p-2 rounded text-sm">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`mb-2 ${
                  msg.sender === "user" ? "text-right text-blue-600" : "text-left text-gray-700"
                }`}
              >
                <span>{msg.text}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              className="flex-1 border px-2 py-1 rounded text-sm"
              placeholder="Type a message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <button
              onClick={handleSend}
              className="bg-indigo-600 text-white px-3 py-1 rounded text-sm"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
