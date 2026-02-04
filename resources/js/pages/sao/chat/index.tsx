import AppLayout from '@/layouts/app-layout';
import { Head, router } from '@inertiajs/react';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { MessageSquare, Plus, Users, Clock, Search } from 'lucide-react';
import { useState } from 'react';
import axios from 'axios';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

interface Chat {
  id: number;
  name: string | null;
  is_group: boolean;
  users: User[];
  latest_message?: {
    message: string;
    created_at: string;
    user: User;
  };
  messages_count: number;
  updated_at: string;
}

interface ChatIndexProps {
  chats: Chat[];
}

export default function ChatIndex({ chats = [] }: ChatIndexProps) {
  const [showNewChatModal, setShowNewChatModal] = useState(false);
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const response = await axios.get('/sao/chat/users/list');
      const usersList = response.data.users || [];
      setUsers(usersList);
      setFilteredUsers(usersList);
      setShowNewChatModal(true);
    } catch (error) {
      console.error('Failed to load users', error);
    }
    setLoading(false);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setFilteredUsers(users);
      return;
    }
    
    const lowercaseQuery = query.toLowerCase();
    const filtered = users.filter(user => 
      user.name.toLowerCase().includes(lowercaseQuery) ||
      user.email.toLowerCase().includes(lowercaseQuery) ||
      user.role.toLowerCase().includes(lowercaseQuery)
    );
    setFilteredUsers(filtered);
  };

  const startChat = (userId: number) => {
    router.post('/sao/chat', { user_id: userId });
  };

  const getChatName = (chat: Chat) => {
    if (chat.is_group) return chat.name;
    const otherUser = chat.users.find(u => u.id !== (window as any).auth?.user?.id);
    return otherUser?.name || 'Unknown';
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    
    if (hours < 24) {
      return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    }
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <AppLayout>
      <Head title="Messages - SAO" />

      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <PageHeader
            title="Messages"
            description="Communicate with students and staff"
            breadcrumbs={[
              { label: 'SAO', href: '/sao/dashboard' },
              { label: 'Messages' }
            ]}
            actions={
              <Button
                onClick={loadUsers}
                disabled={loading}
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg"
              >
                <Plus className="w-4 h-4 mr-2" />
                New Message
              </Button>
            }
          />

          {/* Chat List */}
          {chats.length === 0 ? (
            <Card className="p-12 text-center bg-white">
              <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No messages yet</h3>
              <p className="text-sm text-gray-500 mb-4">Start a conversation by clicking "New Message"</p>
            </Card>
          ) : (
            <div className="grid gap-4">
              {chats.map((chat) => (
                <Card
                  key={chat.id}
                  onClick={() => router.visit(`/sao/chat/${chat.id}`)}
                  className="p-4 bg-white hover:shadow-lg transition-all cursor-pointer border-2 border-gray-100 hover:border-blue-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-full p-3 flex-shrink-0">
                      {chat.is_group ? (
                        <Users className="w-6 h-6 text-white" />
                      ) : (
                        <MessageSquare className="w-6 h-6 text-white" />
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-1">
                        <h3 className="text-lg font-semibold text-gray-900 truncate">
                          {getChatName(chat)}
                        </h3>
                        {chat.latest_message && (
                          <div className="flex items-center gap-2 text-xs text-gray-500 flex-shrink-0 ml-2">
                            <Clock className="w-3 h-3" />
                            {formatTime(chat.latest_message.created_at)}
                          </div>
                        )}
                      </div>
                      
                      {chat.latest_message ? (
                        <p className="text-sm text-gray-600 truncate">
                          <span className="font-medium">{chat.latest_message.user.name}:</span>{' '}
                          {chat.latest_message.message}
                        </p>
                      ) : (
                        <p className="text-sm text-gray-400 italic">No messages yet</p>
                      )}
                      
                      {chat.messages_count > 0 && (
                        <div className="mt-2">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            {chat.messages_count} unread
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {/* New Chat Modal */}
          {showNewChatModal && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
              <Card className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden">
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white">
                  <h2 className="text-2xl font-bold">Start a Conversation</h2>
                  <p className="text-blue-100 mt-1">Select a user to message</p>
                </div>
                
                {/* Search Bar */}
                <div className="p-4 bg-gray-50 border-b border-gray-200">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      type="text"
                      placeholder="Search by name, email, or role..."
                      value={searchQuery}
                      onChange={(e) => handleSearch(e.target.value)}
                      className="pl-10 bg-white border-gray-300 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
                
                <div className="overflow-y-auto max-h-96">
                  {filteredUsers.length === 0 ? (
                    <div className="p-8 text-center">
                      <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                      <p className="text-gray-500">No users found</p>
                      {searchQuery && (
                        <p className="text-sm text-gray-400 mt-1">Try a different search term</p>
                      )}
                    </div>
                  ) : (
                    filteredUsers.map((user) => (
                      <button
                        key={user.id}
                        onClick={() => {
                          startChat(user.id);
                          setShowNewChatModal(false);
                          setSearchQuery('');
                        }}
                        className="w-full p-4 hover:bg-blue-50 transition-colors text-left border-b border-gray-100 last:border-0 flex items-center gap-3"
                      >
                        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-full w-12 h-12 flex items-center justify-center text-white font-semibold text-lg flex-shrink-0">
                          {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-gray-900">{user.name}</p>
                          <p className="text-sm text-gray-500">{user.email}</p>
                          <span className="inline-block mt-1 px-2.5 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-700">
                            {user.role}
                          </span>
                        </div>
                      </button>
                    ))
                  )}
                </div>
                
                <div className="p-4 bg-gray-50 border-t border-gray-200">
                  <Button
                    onClick={() => {
                      setShowNewChatModal(false);
                      setSearchQuery('');
                    }}
                    variant="outline"
                    className="w-full border-gray-300 hover:bg-gray-100"
                  >
                    Cancel
                  </Button>
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
