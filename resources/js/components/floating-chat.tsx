import { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Minimize2, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { router, usePage } from '@inertiajs/react';
import axios from 'axios';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

interface Message {
  id: number;
  message: string;
  user: User;
  created_at: string;
}

interface Chat {
  id: number;
  name: string | null;
  is_group: boolean;
  users: User[];
  unread_count: number;
  latest_message?: Message;
  updated_at: string;
}

export default function FloatingChat() {
  const { props } = usePage();
  const currentUser = (props.auth as any)?.user;
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [chats, setChats] = useState<Chat[]>([]);
  const [activeChat, setActiveChat] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [showNewChat, setShowNewChat] = useState(false);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const totalUnread = chats.reduce((sum, chat) => sum + chat.unread_count, 0);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen && !isMinimized) {
      loadChats();
    }
  }, [isOpen, isMinimized]);

  useEffect(() => {
    if (activeChat) {
      loadMessages(activeChat.id);
    }
  }, [activeChat]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Auto-refresh every 5 seconds when open
  useEffect(() => {
    if (isOpen && !isMinimized) {
      const interval = setInterval(() => {
        loadChats();
        if (activeChat) {
          loadMessages(activeChat.id);
        }
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isOpen, isMinimized, activeChat]);

  const loadChats = async () => {
    try {
      const response = await axios.get('/sao/chat');
      setChats(response.data.chats || []);
    } catch (error) {
      console.error('Failed to load chats:', error);
    }
  };

  const loadMessages = async (chatId: number) => {
    try {
      const response = await axios.get(`/sao/chat/${chatId}`);
      setMessages(response.data.messages || []);
    } catch (error) {
      console.error('Failed to load messages:', error);
    }
  };

  const loadUsers = async () => {
    try {
      const response = await axios.get('/sao/chat/users/list');
      setUsers(response.data.users || []);
    } catch (error) {
      console.error('Failed to load users:', error);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeChat || !newMessage.trim() || loading) return;

    setLoading(true);
    try {
      await axios.post(`/sao/chat/${activeChat.id}/messages`, {
        message: newMessage.trim(),
      });
      setNewMessage('');
      await loadMessages(activeChat.id);
      await loadChats();
    } catch (error) {
      console.error('Failed to send message:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStartChat = async (userId: number) => {
    setLoading(true);
    try {
      const response = await axios.post('/sao/chat', { user_id: userId });
      const chat = response.data.chat;
      setActiveChat(chat);
      setShowNewChat(false);
      await loadChats();
    } catch (error) {
      console.error('Failed to start chat:', error);
    } finally {
      setLoading(false);
    }
  };

  const getChatName = (chat: Chat) => {
    if (chat.is_group) return chat.name;
    const otherUser = chat.users.find((u) => u.id !== currentUser?.id);
    return otherUser?.name || 'Unknown';
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString();
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-full p-4 shadow-xl hover:shadow-2xl transition-all hover:scale-110 z-50 group"
      >
        <MessageSquare className="w-6 h-6 group-hover:rotate-12 transition-transform" />
        {totalUnread > 0 && (
          <span className="absolute -top-2 -right-2 bg-gradient-to-r from-red-500 to-red-600 text-white text-xs font-bold rounded-full w-7 h-7 flex items-center justify-center shadow-lg animate-bounce">
            {totalUnread > 9 ? '9+' : totalUnread}
          </span>
        )}
      </button>
    );
  }

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 transition-all ${
        isMinimized ? 'w-80' : 'w-96'
      }`}
      style={{ height: isMinimized ? 'auto' : '600px' }}
    >
      <Card className="shadow-2xl flex flex-col h-full overflow-hidden border-2 border-blue-100">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg">
                {activeChat ? getChatName(activeChat) : 'Messages'}
              </h3>
              {totalUnread > 0 && !activeChat && (
                <span className="text-xs text-blue-100">
                  {totalUnread} unread message{totalUnread > 1 ? 's' : ''}
                </span>
              )}
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Button
              onClick={() => setIsMinimized(!isMinimized)}
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20 h-8 w-8 p-0 transition-all hover:scale-110"
            >
              <Minimize2 className="w-4 h-4" />
            </Button>
            <Button
              onClick={() => {
                setIsOpen(false);
                setActiveChat(null);
                setIsMinimized(false);
              }}
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20 h-8 w-8 p-0 transition-all hover:scale-110"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {!isMinimized && (
          <>
            {/* Chat List */}
            {!activeChat && !showNewChat && (
              <div className="flex-1 overflow-y-auto">
                <div className="p-3">
                  <Button
                    onClick={() => {
                      setShowNewChat(true);
                      loadUsers();
                    }}
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
                  >
                    <Users className="w-4 h-4 mr-2" />
                    New Message
                  </Button>
                </div>

                {chats.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
                    <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-full p-6 mb-4 shadow-inner">
                      <MessageSquare className="w-12 h-12 text-blue-600" />
                    </div>
                    <p className="text-gray-700 text-sm font-semibold">No conversations yet</p>
                    <p className="text-gray-500 text-xs mt-1">Click "New Message" to start chatting</p>
                  </div>
                ) : (
                  <div className="space-y-1 px-2 pb-2">
                    {chats.map((chat) => (
                      <button
                        key={chat.id}
                        onClick={() => setActiveChat(chat)}
                        className="w-full text-left p-3 rounded-xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100 transition-all group border border-transparent hover:border-blue-200 hover:shadow-md"
                      >
                        <div className="flex items-start gap-3">
                          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-full p-2.5 flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                            <MessageSquare className="w-4 h-4 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <h4 className="font-bold text-sm text-gray-900 truncate group-hover:text-blue-700">
                                {getChatName(chat)}
                              </h4>
                              {chat.unread_count > 0 && (
                                <span className="bg-gradient-to-r from-red-500 to-red-600 text-white text-xs font-bold rounded-full px-2.5 py-1 flex-shrink-0 shadow-md animate-pulse">
                                  {chat.unread_count}
                                </span>
                              )}
                            </div>
                            {chat.latest_message && (
                              <p className="text-xs text-gray-600 truncate group-hover:text-gray-700">
                                {chat.latest_message.message}
                              </p>
                            )}
                            <p className="text-xs text-gray-400 mt-1">
                              {formatTime(chat.updated_at)}
                            </p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* New Chat */}
            {showNewChat && (
              <div className="flex-1 overflow-y-auto p-4">
                <div className="mb-4">
                  <Button
                    onClick={() => setShowNewChat(false)}
                    variant="ghost"
                    size="sm"
                    className="text-gray-600"
                  >
                    ← Back
                  </Button>
                </div>
                <div className="space-y-2">
                  {users.map((user) => (
                    <button
                      key={user.id}
                      onClick={() => handleStartChat(user.id)}
                      disabled={loading}
                      className="w-full text-left p-3 rounded-xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100 transition-all disabled:opacity-50 group border border-transparent hover:border-blue-200 hover:shadow-md"
                    >
                      <div className="flex items-center gap-3">
                        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-full w-11 h-11 flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:scale-110 transition-transform">
                          {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-sm text-gray-900 group-hover:text-blue-700">{user.name}</p>
                          <p className="text-xs text-gray-500">{user.email}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Active Chat */}
            {activeChat && (
              <>
                <div className="p-3 bg-gradient-to-r from-gray-50 to-blue-50 border-b border-blue-100">
                  <Button
                    onClick={() => setActiveChat(null)}
                    variant="ghost"
                    size="sm"
                    className="text-blue-700 hover:text-blue-900 hover:bg-blue-100 font-medium"
                  >
                    ← Back to chats
                  </Button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gradient-to-b from-white to-gray-50">
                  {messages.map((message, index) => {
                    const isCurrentUser = message.user.id === currentUser?.id;
                    const showAvatar = index === 0 || messages[index - 1].user.id !== message.user.id;

                    return (
                      <div
                        key={message.id}
                        className={`flex gap-2 ${isCurrentUser ? 'flex-row-reverse' : ''}`}
                      >
                        <div className="flex-shrink-0">
                          {showAvatar ? (
                            <div
                              className={`w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-semibold shadow-md ${
                                isCurrentUser
                                  ? 'bg-gradient-to-br from-blue-500 to-blue-600'
                                  : 'bg-gradient-to-br from-gray-400 to-gray-500'
                              }`}
                            >
                              {message.user.name.charAt(0).toUpperCase()}
                            </div>
                          ) : (
                            <div className="w-7 h-7" />
                          )}
                        </div>

                        <div className={`flex flex-col ${isCurrentUser ? 'items-end' : 'items-start'} max-w-[75%]`}>
                          {showAvatar && !isCurrentUser && (
                            <span className="text-xs font-semibold text-gray-700 mb-1 px-2">
                              {message.user.name}
                            </span>
                          )}
                          <div
                            className={`rounded-2xl px-4 py-2.5 shadow-md ${
                              isCurrentUser
                                ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white'
                                : 'bg-white text-gray-900 border-2 border-gray-100'
                            }`}
                          >
                            <p className="text-sm whitespace-pre-wrap break-words leading-relaxed">{message.message}</p>
                          </div>
                          <span className="text-xs text-gray-500 mt-1 px-2 font-medium">
                            {formatTime(message.created_at)}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </div>

                <form onSubmit={handleSendMessage} className="p-4 bg-gradient-to-r from-white to-gray-50 border-t-2 border-blue-100">
                  <div className="flex gap-3">
                    <Textarea
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleSendMessage(e);
                        }
                      }}
                      placeholder="Type a message..."
                      className="flex-1 resize-none min-h-[44px] max-h-24 border-2 border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 rounded-xl"
                      rows={1}
                    />
                    <Button
                      type="submit"
                      disabled={loading || !newMessage.trim()}
                      className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 shadow-lg hover:shadow-xl transition-all hover:scale-105"
                      size="sm"
                    >
                      <Send className="w-5 h-5" />
                    </Button>
                  </div>
                  <p className="text-xs text-gray-500 mt-2 font-medium">Press Enter to send, Shift+Enter for new line</p>
                </form>
              </>
            )}
          </>
        )}
      </Card>
    </div>
  );
}
