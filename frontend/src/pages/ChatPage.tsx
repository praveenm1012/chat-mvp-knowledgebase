import React, { useEffect, useState } from 'react';

import ChatList from '../components/chat/ChatList';

import ChatForm from '../components/chat/ChatForm';

import ChatDetail from '../components/chat/ChatDetail';

import MessageList from '../components/chat/MessageList';

import * as api from '../api/chat.api';

import type { Chat, Message } from '../types/chat.types';

const ChatPage: React.FC = () => {
  const [chats, setChats] = useState<Chat[]>([]);
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    fetchChats();
  }, []);

  useEffect(() => {
    if (selectedChat) {
      fetchMessages(selectedChat.id);
    }
  }, [selectedChat]);

  const fetchChats = async () => {
    setIsLoading(true);
    try {
      const data = await api.getChats();
      setChats(data);
    } catch (err) {
      setErrorMessage('Failed to load chats.');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchMessages = async (chatId: number) => {
    try {
      const data = await api.getChatMessages(chatId);
      setMessages(data);
    } catch (err) {
      setErrorMessage('Failed to load messages.');
    }
  };

  const handleCreateChat = async (data: any) => {
    try {
      const newChat = await api.createChat(data);
      setChats((prev) => [...prev, newChat]);
      setShowForm(false);
    } catch (err) {
      setErrorMessage('Failed to create chat.');
    }
  };

  const handleSelectChat = (chat: Chat) => {
    setSelectedChat(chat);
    setMessages([]);
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <div className="w-1/3 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-800">Chats</h2>
          <button
            onClick={() => setShowForm((prev) => !prev)}
            className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700 text-sm"
          >
            {showForm ? 'Cancel' : 'New Chat'}
          </button>
        </div>

        {errorMessage && (
          <div className="m-4 p-3 rounded bg-red-50 border border-red-200 text-red-700 text-sm">
            {errorMessage}
          </div>
        )}

        {showForm && (
          <div className="p-4 border-b border-gray-200">
            <ChatForm onSubmit={handleCreateChat} isLoading={isLoading} />
          </div>
        )}

        <div className="flex-1 overflow-y-auto">
          <ChatList
            chats={chats}
            onSelect={handleSelectChat}
            selectedChatId={selectedChat?.id}
          />
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        {selectedChat ? (
          <>
            <div className="p-4 border-b border-gray-200 bg-white">
              <ChatDetail chat={selectedChat} />
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <MessageList messages={messages} />
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-400">
            <p>Select a chat to view messages</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatPage;
