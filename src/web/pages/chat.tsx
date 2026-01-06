import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";

interface Message {
  id: string;
  sender: string;
  avatar: string;
  content: string;
  timestamp: string;
  isOwn: boolean;
}

interface Conversation {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
  isGroup: boolean;
  isTyping: boolean;
  members?: string[];
}

const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: "1",
    name: "Study Group 🎓",
    avatar: "📚",
    lastMessage: "Does anyone have notes for chapter 5?",
    timestamp: "2 min ago",
    unread: 3,
    isGroup: true,
    isTyping: false,
    members: ["Alex", "Jordan", "Taylor", "You"],
  },
  {
    id: "2",
    name: "Sarah M.",
    avatar: "😊",
    lastMessage: "Thanks for listening yesterday 💛",
    timestamp: "15 min ago",
    unread: 0,
    isGroup: false,
    isTyping: true,
  },
  {
    id: "3",
    name: "Anxiety Support",
    avatar: "💪",
    lastMessage: "Remember: one day at a time!",
    timestamp: "1 hour ago",
    unread: 12,
    isGroup: true,
    isTyping: false,
    members: ["mentor_maya", "calm_carl", "support_sam", "+47 others"],
  },
  {
    id: "4",
    name: "Jamie K.",
    avatar: "🌟",
    lastMessage: "Good luck on your exam tomorrow!",
    timestamp: "3 hours ago",
    unread: 0,
    isGroup: false,
    isTyping: false,
  },
  {
    id: "5",
    name: "Gaming Squad",
    avatar: "🎮",
    lastMessage: "Anyone up for a game tonight?",
    timestamp: "5 hours ago",
    unread: 0,
    isGroup: true,
    isTyping: false,
    members: ["gamer_kai", "ninja_nat", "pixel_pat"],
  },
];

const MOCK_MESSAGES: Message[] = [
  {
    id: "m1",
    sender: "Sarah M.",
    avatar: "😊",
    content: "Hey! How are you feeling today?",
    timestamp: "10:32 AM",
    isOwn: false,
  },
  {
    id: "m2",
    sender: "You",
    avatar: "😊",
    content: "Honestly, a bit overwhelmed with midterms coming up",
    timestamp: "10:34 AM",
    isOwn: true,
  },
  {
    id: "m3",
    sender: "Sarah M.",
    avatar: "😊",
    content: "I totally get that. I've been stressed too. Want to study together sometime? It might help!",
    timestamp: "10:35 AM",
    isOwn: false,
  },
  {
    id: "m4",
    sender: "You",
    avatar: "😊",
    content: "That would actually be really nice. I always do better when I'm not studying alone",
    timestamp: "10:38 AM",
    isOwn: true,
  },
  {
    id: "m5",
    sender: "Sarah M.",
    avatar: "😊",
    content: "Perfect! How about tomorrow at the library, 2pm? We can grab coffee after ☕",
    timestamp: "10:40 AM",
    isOwn: false,
  },
  {
    id: "m6",
    sender: "You",
    avatar: "😊",
    content: "Sounds great! Thanks Sarah, you're the best 💛",
    timestamp: "10:41 AM",
    isOwn: true,
  },
  {
    id: "m7",
    sender: "Sarah M.",
    avatar: "😊",
    content: "Thanks for listening yesterday 💛",
    timestamp: "11:15 AM",
    isOwn: false,
  },
];

function Chat() {
  const [mounted, setMounted] = useState(false);
  const [conversations, setConversations] = useState(MOCK_CONVERSATIONS);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(MOCK_CONVERSATIONS[1]);
  const [messages, setMessages] = useState(MOCK_MESSAGES);
  const [newMessage, setNewMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const message: Message = {
      id: `m${Date.now()}`,
      sender: "You",
      avatar: "😊",
      content: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isOwn: true,
    };

    setMessages([...messages, message]);
    setNewMessage("");

    // Simulate typing response
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: `m${Date.now() + 1}`,
        sender: selectedConversation?.name || "Friend",
        avatar: selectedConversation?.avatar || "😊",
        content: "Thanks for sharing! I'm here for you 💛",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isOwn: false,
      }]);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF8F0] via-[#FFF5E6] to-[#FFEFD5]">
      {/* Navigation */}
      <nav className={`relative z-10 flex items-center justify-between px-6 py-5 md:px-12 transition-all duration-700 border-b border-amber-100 bg-white/50 backdrop-blur-md ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
        <Link href="/">
          <div className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-200/50">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <span className="font-semibold text-xl text-slate-800 tracking-tight font-['Nunito',sans-serif]">SafeSpace</span>
          </div>
        </Link>
        <div className="flex items-center gap-4">
          <Link href="/forum">
            <span className="hidden sm:block px-5 py-2.5 text-slate-600 hover:text-slate-800 font-medium transition-colors cursor-pointer">
              Forum
            </span>
          </Link>
          <Link href="/groups">
            <span className="hidden sm:block px-5 py-2.5 text-slate-600 hover:text-slate-800 font-medium transition-colors cursor-pointer">
              Groups
            </span>
          </Link>
          <Link href="/chat">
            <span className="hidden sm:block px-5 py-2.5 text-amber-600 font-semibold transition-colors cursor-pointer">
              Chat
            </span>
          </Link>
          <button className="px-5 py-2.5 bg-gradient-to-r from-amber-400 to-orange-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-amber-300/40 transition-all duration-300 hover:-translate-y-0.5">
            Sign In
          </button>
        </div>
      </nav>

      <div className="flex h-[calc(100vh-80px)]">
        {/* Sidebar - Conversations */}
        <aside className={`w-80 bg-white/70 backdrop-blur-md border-r border-amber-100 flex flex-col transition-all duration-700 delay-100 ${mounted ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}>
          <div className="p-4 border-b border-amber-100">
            <div className="relative">
              <input 
                type="text"
                placeholder="Search conversations..."
                className="w-full px-4 py-2.5 pl-10 rounded-xl bg-white/80 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent text-sm"
              />
              <svg className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {conversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => setSelectedConversation(conv)}
                className={`w-full p-4 flex items-start gap-3 hover:bg-amber-50/50 transition-colors border-b border-amber-50 ${
                  selectedConversation?.id === conv.id ? 'bg-amber-50' : ''
                }`}
              >
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-200 to-rose-200 flex items-center justify-center text-xl">
                    {conv.avatar}
                  </div>
                  {conv.isGroup && (
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-slate-600 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-slate-800 truncate">{conv.name}</span>
                    <span className="text-xs text-slate-400">{conv.timestamp}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    {conv.isTyping ? (
                      <span className="text-sm text-amber-600 italic flex items-center gap-1">
                        typing
                        <span className="flex gap-0.5">
                          <span className="w-1 h-1 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                          <span className="w-1 h-1 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                          <span className="w-1 h-1 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                        </span>
                      </span>
                    ) : (
                      <p className="text-sm text-slate-500 truncate">{conv.lastMessage}</p>
                    )}
                    {conv.unread > 0 && (
                      <span className="min-w-[20px] h-5 px-1.5 bg-amber-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                        {conv.unread}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* New Chat Button */}
          <div className="p-4 border-t border-amber-100">
            <button className="w-full py-3 bg-gradient-to-r from-amber-400 to-orange-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              New Conversation
            </button>
          </div>
        </aside>

        {/* Main Chat Area */}
        <main className={`flex-1 flex flex-col transition-all duration-700 delay-200 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
          {selectedConversation ? (
            <>
              {/* Chat Header */}
              <div className="px-6 py-4 bg-white/70 backdrop-blur-md border-b border-amber-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-200 to-rose-200 flex items-center justify-center text-lg">
                    {selectedConversation.avatar}
                  </div>
                  <div>
                    <h2 className="font-semibold text-slate-800">{selectedConversation.name}</h2>
                    {selectedConversation.isGroup && selectedConversation.members && (
                      <p className="text-xs text-slate-500">{selectedConversation.members.join(", ")}</p>
                    )}
                    {!selectedConversation.isGroup && selectedConversation.isTyping && (
                      <p className="text-xs text-amber-600">typing...</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2.5 rounded-xl hover:bg-amber-50 text-slate-600 hover:text-amber-600 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </button>
                  <Link href="/video">
                    <button className="p-2.5 rounded-xl hover:bg-amber-50 text-slate-600 hover:text-amber-600 transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    </button>
                  </Link>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.isOwn ? 'justify-end' : 'justify-start'}`}>
                    <div className={`flex items-end gap-2 max-w-md ${msg.isOwn ? 'flex-row-reverse' : ''}`}>
                      {!msg.isOwn && (
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-200 to-rose-200 flex items-center justify-center text-sm flex-shrink-0">
                          {selectedConversation.avatar}
                        </div>
                      )}
                      <div className={`px-4 py-3 rounded-2xl ${
                        msg.isOwn 
                          ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white rounded-br-md' 
                          : 'bg-white/80 text-slate-700 rounded-bl-md shadow-sm'
                      }`}>
                        <p className="text-sm leading-relaxed">{msg.content}</p>
                        <p className={`text-xs mt-1 ${msg.isOwn ? 'text-white/70' : 'text-slate-400'}`}>
                          {msg.timestamp}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="flex items-end gap-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-200 to-rose-200 flex items-center justify-center text-sm">
                        {selectedConversation.avatar}
                      </div>
                      <div className="px-4 py-3 bg-white/80 rounded-2xl rounded-bl-md shadow-sm">
                        <div className="flex gap-1">
                          <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                          <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                          <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Message Input */}
              <form onSubmit={handleSendMessage} className="p-4 bg-white/70 backdrop-blur-md border-t border-amber-100">
                <div className="flex items-center gap-3">
                  <button type="button" className="p-2.5 rounded-xl hover:bg-amber-50 text-slate-500 hover:text-amber-600 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </button>
                  <input 
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type your message..."
                    className="flex-1 px-4 py-3 rounded-xl bg-white/80 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                  />
                  <button 
                    type="submit"
                    className="p-3 bg-gradient-to-r from-amber-400 to-orange-500 text-white rounded-xl hover:shadow-lg transition-all duration-300"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">💬</div>
                <h3 className="text-xl font-semibold text-slate-700 mb-2">Select a conversation</h3>
                <p className="text-slate-500">Choose from your existing chats or start a new one</p>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Font import */}
      <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
    </div>
  );
}

export default Chat;
