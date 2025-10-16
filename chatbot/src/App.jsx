import { useState } from "react";
import axios from "axios";

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:8000/ask", { question: input });
      const botMsg = { sender: "bot", text: res.data.answer };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "⚠️ Error connecting to server." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex items-center justify-center h-screen w-screen overflow-hidden">
      {/* 🎥 Background Video */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
        src="/Naruto.mp4"
        autoPlay
        loop
        muted
      />

      {/* 🟧 Chat Container */}
      <div className="relative z-10 bg-white/80 backdrop-blur-md w-full sm:w-[500px] rounded-2xl shadow-lg p-4 flex flex-col border-2 border-gray-200">
        <h1 className="text-2xl font-bold text-center text-orange-600 mb-4 drop-shadow-md">
          🦊 Naruto Chatbot
        </h1>

        {/* Chat Box */}
        <div className="flex-1 overflow-y-auto max-h-[60vh] space-y-2 p-2 bg-gray-50/70 rounded-md shadow-inner">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`px-3 py-2 rounded-2xl max-w-[75%] text-sm ${
                  msg.sender === "user"
                    ? "bg-orange-500 text-white rounded-br-none"
                    : "bg-gray-200 text-gray-800 rounded-bl-none"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* Input Bar */}
        <div className="flex mt-3">
          <input
            className="flex-1 border border-gray-300 rounded-l-lg p-2 outline-none focus:ring-2 focus:ring-orange-400"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask Naruto something..."
          />
          <button
            onClick={handleSend}
            className="bg-orange-500 text-white px-4 py-2 rounded-r-lg hover:bg-orange-600 transition"
          >
            {loading ? "..." : "Send"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
