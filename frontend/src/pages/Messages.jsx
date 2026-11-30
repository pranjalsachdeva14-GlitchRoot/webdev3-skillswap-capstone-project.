import { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import { MessageSquare, Send } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export default function Messages() {
  const { user } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [activeConv, setActiveConv] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(true);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const socketRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    const socket = io('/', { withCredentials: true });
    socketRef.current = socket;

    if (user?._id) {
      socket.emit('userOnline', user._id);
    }

    socket.on('onlineUsers', (list) => setOnlineUsers(list || []));
    socket.on('newMessage', (msg) => {
      setMessages((prev) => {
        if (prev.some((m) => m._id === msg._id)) return prev;
        return [...prev, msg];
      });
    });

    return () => {
      socket.disconnect();
    };
  }, [user?._id]);

  useEffect(() => {
    api
      .get('/messages/conversations')
      .then((res) => {
        const list = res.data.conversations || [];
        setConversations(list);
        if (list.length > 0) setActiveConv(list[0]);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!activeConv?._id) return;
    socketRef.current?.emit('joinRoom', activeConv._id);
    api
      .get(`/messages/${activeConv._id}`)
      .then((res) => setMessages(res.data.messages || []))
      .catch(() => {});

    return () => {
      socketRef.current?.emit('leaveRoom', activeConv._id);
    };
  }, [activeConv?._id]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const getOther = (conv) =>
    conv.participants?.find((p) => p._id !== user?._id) || conv.participants?.[0];

  const handleSend = async (e) => {
    e.preventDefault();
    if (!text.trim() || !activeConv) return;
    try {
      const res = await api.post('/messages', {
        conversationId: activeConv._id,
        content: text.trim(),
      });
      const newMsg = res.data.message;
      setMessages((prev) => [...prev, newMsg]);
      socketRef.current?.emit('sendMessage', { ...newMsg, conversationId: activeConv._id });
      setText('');
    } catch {
      // ignore
    }
  };

  return (
    <DashboardLayout title="Messages" subtitle="Chat in real time with your skill exchange partners.">
      {loading ? (
        <LoadingSpinner message="Loading conversations..." />
      ) : (
        <div
          className="rounded-2xl border overflow-hidden grid grid-cols-1 md:grid-cols-3 min-h-[540px]"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
        >
          {/* Left: Conversation List */}
          <div className="border-r overflow-y-auto" style={{ borderColor: 'var(--border)' }}>
            <div className="p-4 border-b font-bold text-sm" style={{ borderColor: 'var(--border)', color: 'var(--text-primary)' }}>
              Conversations ({conversations.length})
            </div>
            {conversations.length === 0 ? (
              <div className="p-8 text-center text-xs" style={{ color: 'var(--text-secondary)' }}>
                No conversations yet. Accept an exchange request to start chatting!
              </div>
            ) : (
              conversations.map((conv) => {
                const other = getOther(conv);
                const selected = activeConv?._id === conv._id;
                const isOnline = onlineUsers.includes(other?._id);
                return (
                  <button
                    key={conv._id}
                    onClick={() => setActiveConv(conv)}
                    className={`w-full text-left p-4 border-b flex items-center gap-3 transition-colors cursor-pointer ${
                      selected ? 'bg-[#0D9488]/10' : 'hover:bg-[#0D9488]/5'
                    }`}
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <div className="relative shrink-0">
                      <div className="w-10 h-10 rounded-full bg-[#0D9488] text-white font-bold flex items-center justify-center uppercase">
                        {other?.fullName?.charAt(0) || 'U'}
                      </div>
                      {isOnline && (
                        <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[#10B981] border-2 border-white" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-bold truncate" style={{ color: 'var(--text-primary)' }}>
                        {other?.fullName || 'User'}
                      </div>
                      <div className="text-xs truncate" style={{ color: 'var(--text-secondary)' }}>
                        {conv.lastMessage || 'Start chatting...'}
                      </div>
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* Right: Chat Panel */}
          <div className="md:col-span-2 flex flex-col">
            {!activeConv ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                <MessageSquare className="w-10 h-10 mb-3 text-[#0D9488]/50" />
                <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Select a conversation
                </p>
                <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
                  Choose a peer on the left to view your message history.
                </p>
              </div>
            ) : (
              <>
                <div className="p-4 border-b flex items-center gap-3" style={{ borderColor: 'var(--border)' }}>
                  <div className="w-9 h-9 rounded-full bg-[#0D9488] text-white font-bold flex items-center justify-center uppercase">
                    {getOther(activeConv)?.fullName?.charAt(0) || 'U'}
                  </div>
                  <div>
                    <div className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                      {getOther(activeConv)?.fullName}
                    </div>
                    <div className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                      {onlineUsers.includes(getOther(activeConv)?._id) ? 'Online' : 'Offline'}
                    </div>
                  </div>
                </div>

                <div className="flex-1 p-4 overflow-y-auto space-y-3 max-h-[390px]">
                  {messages.map((msg) => {
                    const isMine = (msg.sender?._id || msg.sender) === user?._id;
                    return (
                      <div key={msg._id} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
                        <div
                          className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm ${
                            isMine ? 'bg-[#0D9488] text-white rounded-br-none' : 'rounded-bl-none border'
                          }`}
                          style={
                            !isMine
                              ? {
                                  backgroundColor: 'var(--bg-primary)',
                                  borderColor: 'var(--border)',
                                  color: 'var(--text-primary)',
                                }
                              : undefined
                          }
                        >
                          <p>{msg.content}</p>
                          <span className={`text-[10px] block mt-1 ${isMine ? 'text-white/70' : 'opacity-60'}`}>
                            {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                  <div ref={bottomRef} />
                </div>

                <form onSubmit={handleSend} className="p-3 border-t flex gap-2" style={{ borderColor: 'var(--border)' }}>
                  <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 px-4 py-2.5 rounded-xl border text-sm outline-none"
                    style={{
                      backgroundColor: 'var(--bg-primary)',
                      borderColor: 'var(--border)',
                      color: 'var(--text-primary)',
                    }}
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-xl bg-[#0D9488] text-white font-semibold hover:bg-[#0F766E] cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
