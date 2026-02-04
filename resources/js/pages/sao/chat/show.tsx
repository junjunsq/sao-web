import AppLayout from '@/layouts/app-layout';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { ArrowLeft, Send, Users, MessageSquare } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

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
}

interface ChatShowProps {
  chat: Chat;
  messages: Message[];
}

export default function ChatShow({ chat, messages: initialMessages }: ChatShowProps) {
  const { props } = usePage();
  const currentUser = (props.auth as any)?.user;
  const [messages, setMessages] = useState(initialMessages);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const { data, setData, post, processing, reset } = useForm({
    message: '',
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!data.message.trim()) return;

    post(`/sao/chat/${chat.id}/messages`, {
      onSuccess: () => {
        reset();
        // Refresh messages
        router.reload({ only: ['messages'] });
      },
    });
  };

  const getChatName = () => {
    if (chat.is_group) return chat.name;
    const otherUser = chat.users.find(u => u.id !== currentUser?.id);
    return otherUser?.name || 'Unknown';
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    }
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  // Group messages by date
  const groupedMessages = messages.reduce((groups: { [key: string]: Message[] }, message) => {
    const date = formatDate(message.created_at);
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(message);
    return groups;
  }, {});

  return (
    <AppLayout>
      <Head title={`Chat with ${getChatName()} - SAO`} />

      <div className="h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex flex-col">
        {/* Chat Header */}
        <div className="bg-white border-b border-gray-200 shadow-sm">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center gap-4">
              <Button
                onClick={() => router.visit('/sao/chat')}
                variant="ghost"
                size="sm"
                className="flex-shrink-0"
              >
                <ArrowLeft className="w-4 h-4" />
              </Button>
              
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-full p-2.5">
                {chat.is_group ? (
                  <Users className="w-5 h-5 text-white" />
                ) : (
                  <MessageSquare className="w-5 h-5 text-white" />
                )}
              </div>
              
              <div className="flex-1">
                <h1 className="text-xl font-bold text-gray-900">{getChatName()}</h1>
                <p className="text-sm text-gray-500">
                  {chat.is_group ? `${chat.users.length} participants` : 'Direct message'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {Object.entries(groupedMessages).map(([date, dateMessages]) => (
              <div key={date} className="mb-6">
                {/* Date Separator */}
                <div className="flex items-center justify-center mb-4">
                  <div className="bg-white px-4 py-1 rounded-full text-xs font-medium text-gray-500 shadow-sm border border-gray-200">
                    {date}
                  </div>
                </div>

                {/* Messages */}
                {dateMessages.map((message, index) => {
                  const isCurrentUser = message.user.id === currentUser?.id;
                  const showAvatar = index === 0 || dateMessages[index - 1].user.id !== message.user.id;

                  return (
                    <div
                      key={message.id}
                      className={`flex gap-3 mb-4 ${isCurrentUser ? 'flex-row-reverse' : ''}`}
                    >
                      {/* Avatar */}
                      <div className="flex-shrink-0">
                        {showAvatar ? (
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-semibold ${
                            isCurrentUser 
                              ? 'bg-gradient-to-br from-blue-500 to-blue-600' 
                              : 'bg-gradient-to-br from-gray-400 to-gray-500'
                          }`}>
                            {message.user.name.charAt(0).toUpperCase()}
                          </div>
                        ) : (
                          <div className="w-8 h-8" />
                        )}
                      </div>

                      {/* Message Bubble */}
                      <div className={`flex flex-col ${isCurrentUser ? 'items-end' : 'items-start'} max-w-md`}>
                        {showAvatar && !isCurrentUser && (
                          <span className="text-xs font-medium text-gray-600 mb-1 px-2">
                            {message.user.name}
                          </span>
                        )}
                        <div
                          className={`rounded-2xl px-4 py-2.5 ${
                            isCurrentUser
                              ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white'
                              : 'bg-white text-gray-900 shadow-sm border border-gray-200'
                          }`}
                        >
                          <p className="text-sm whitespace-pre-wrap break-words">{message.message}</p>
                        </div>
                        <span className="text-xs text-gray-500 mt-1 px-2">
                          {formatTime(message.created_at)}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Message Input */}
        <div className="bg-white border-t border-gray-200 shadow-lg">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <form onSubmit={handleSubmit} className="flex gap-3">
              <Textarea
                value={data.message}
                onChange={(e) => setData('message', e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit(e);
                  }
                }}
                placeholder="Type a message..."
                className="flex-1 resize-none min-h-[44px] max-h-32 border-gray-300 focus:ring-blue-500 focus:border-blue-500"
                rows={1}
              />
              <Button
                type="submit"
                disabled={processing || !data.message.trim()}
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6"
              >
                <Send className="w-4 h-4" />
              </Button>
            </form>
            <p className="text-xs text-gray-500 mt-2">Press Enter to send, Shift+Enter for new line</p>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
