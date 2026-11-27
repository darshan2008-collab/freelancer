'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import {
  Send,
  Paperclip,
  Search,
  Check,
  CheckCheck,
  Circle,
  FileText,
  Sparkles,
  Phone,
  Video,
  MoreVertical,
  ShieldCheck
} from 'lucide-react';

export default function MessagesPage() {
  const {
    conversations,
    messages,
    activeConversationId,
    setActiveConversationId,
    sendMessage,
    currentUser
  } = useApp();

  const [inputMessage, setInputMessage] = useState('');
  const [attachment, setAttachment] = useState<string | null>(null);
  const [searchConv, setSearchConv] = useState('');

  const activeConv =
    conversations.find((c) => c.id === activeConversationId) || conversations[0];
  const activeMessages = activeConv ? messages[activeConv.id] || [] : [];

  const filteredConversations = conversations.filter((c) =>
    c.participantName.toLowerCase().includes(searchConv.toLowerCase()) ||
    c.participantTitle.toLowerCase().includes(searchConv.toLowerCase())
  );

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeConv) return;
    if (!inputMessage.trim() && !attachment) return;

    sendMessage(activeConv.id, inputMessage, attachment || undefined);
    setInputMessage('');
    setAttachment(null);
  };

  return (
    <div className="bg-[#F6F5FF]/50 min-h-[calc(100vh-140px)] py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-[#E9EAF2] shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[680px]">
          {/* Left Column: Conversations List */}
          <div className="md:col-span-5 lg:col-span-4 border-r border-[#E9EAF2] flex flex-col h-full bg-white">
            {/* Header & Search */}
            <div className="p-4 sm:p-5 border-b border-[#E9EAF2] space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-extrabold text-[#172033]">Messages</h2>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#5665F5] bg-[#F6F5FF] px-2.5 py-1 rounded-full">
                  Real-Time
                </span>
              </div>

              <div className="relative">
                <Search className="w-4 h-4 text-[#737B91] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search chats & contacts..."
                  value={searchConv}
                  onChange={(e) => setSearchConv(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#F6F5FF] text-xs text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
                />
              </div>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto divide-y divide-[#E9EAF2]/60">
              {filteredConversations.map((conv) => {
                const isActive = conv.id === activeConv?.id;

                return (
                  <div
                    key={conv.id}
                    onClick={() => setActiveConversationId(conv.id)}
                    className={`p-4 cursor-pointer transition-colors flex items-start gap-3 ${
                      isActive ? 'bg-[#F6F5FF]' : 'hover:bg-[#F6F5FF]/50'
                    }`}
                  >
                    <div className="relative w-11 h-11 rounded-2xl overflow-hidden ring-1 ring-gray-200 flex-shrink-0">
                      <Image
                        src={conv.participantAvatar}
                        alt={conv.participantName}
                        width={44}
                        height={44}
                        className="w-full h-full object-cover"
                        unoptimized
                      />
                      {conv.isOnline && (
                        <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-xs text-[#172033] truncate">
                          {conv.participantName}
                        </h4>
                        <span className="text-[10px] text-[#737B91] flex-shrink-0">
                          {conv.lastMessageTimestamp}
                        </span>
                      </div>

                      <p className="text-[11px] text-[#737B91] truncate font-medium mt-0.5">
                        {conv.participantTitle}
                      </p>

                      <p className="text-xs text-[#737B91] truncate mt-1">
                        {conv.lastMessage}
                      </p>
                    </div>

                    {conv.unreadCount > 0 && (
                      <span className="w-5 h-5 rounded-full bg-[#5665F5] text-white text-[10px] font-bold flex items-center justify-center flex-shrink-0">
                        {conv.unreadCount}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Chat Conversation */}
          {activeConv ? (
            <div className="md:col-span-7 lg:col-span-8 flex flex-col h-full bg-[#F6F5FF]/20">
              {/* Top Chat Bar */}
              <div className="p-4 sm:px-6 py-3.5 bg-white border-b border-[#E9EAF2] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 rounded-xl overflow-hidden ring-1 ring-[#5665F5]/30 flex-shrink-0">
                    <Image
                      src={activeConv.participantAvatar}
                      alt={activeConv.participantName}
                      width={40}
                      height={40}
                      className="w-full h-full object-cover"
                      unoptimized
                    />
                    {activeConv.isOnline && (
                      <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-[#172033] flex items-center gap-1.5">
                      {activeConv.participantName}
                      <ShieldCheck className="w-4 h-4 text-[#5665F5]" />
                    </h3>
                    <p className="text-[11px] text-[#737B91]">
                      {activeConv.participantTitle} • <span className="text-emerald-600 font-semibold">{activeConv.isOnline ? 'Online' : 'Away'}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[#737B91]">
                  <button className="p-2 rounded-xl hover:bg-[#F6F5FF] hover:text-[#5665F5]" title="Voice Call">
                    <Phone className="w-4 h-4" />
                  </button>
                  <button className="p-2 rounded-xl hover:bg-[#F6F5FF] hover:text-[#5665F5]" title="Video Meeting">
                    <Video className="w-4 h-4" />
                  </button>
                  <button className="p-2 rounded-xl hover:bg-[#F6F5FF] hover:text-[#5665F5]" title="Options">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Messages Scroll Area */}
              <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 max-h-[500px]">
                {activeMessages.map((msg) => {
                  const isMine = msg.senderId === currentUser.id;

                  return (
                    <div
                      key={msg.id}
                      className={`flex items-end gap-2.5 ${isMine ? 'justify-end' : 'justify-start'}`}
                    >
                      {!isMine && (
                        <div className="w-7 h-7 rounded-lg overflow-hidden flex-shrink-0 ring-1 ring-gray-200">
                          <Image
                            src={msg.senderAvatar}
                            alt={msg.senderName}
                            width={28}
                            height={28}
                            className="w-full h-full object-cover"
                            unoptimized
                          />
                        </div>
                      )}

                      <div
                        className={`max-w-md rounded-2xl p-3.5 text-xs shadow-sm ${
                          isMine
                            ? 'bg-[#5665F5] text-white rounded-br-xs'
                            : 'bg-white text-[#172033] border border-[#E9EAF2] rounded-bl-xs'
                        }`}
                      >
                        <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>

                        {/* File Attachment Pill */}
                        {msg.attachmentName && (
                          <div
                            className={`mt-2 p-2 rounded-xl flex items-center gap-2 text-[11px] font-semibold ${
                              isMine ? 'bg-white/20 text-white' : 'bg-[#F6F5FF] text-[#5665F5]'
                            }`}
                          >
                            <FileText className="w-4 h-4" />
                            <span className="truncate flex-1">{msg.attachmentName}</span>
                            {msg.attachmentSize && <span className="opacity-80">({msg.attachmentSize})</span>}
                          </div>
                        )}

                        <div
                          className={`mt-1.5 flex items-center justify-end gap-1 text-[10px] ${
                            isMine ? 'text-white/70' : 'text-[#737B91]'
                          }`}
                        >
                          <span>{msg.timestamp}</span>
                          {isMine && <CheckCheck className="w-3.5 h-3.5" />}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Chat Input Bar */}
              <div className="p-4 bg-white border-t border-[#E9EAF2]">
                {attachment && (
                  <div className="mb-2 flex items-center gap-2 px-3 py-1.5 bg-[#F6F5FF] rounded-xl text-xs text-[#5665F5] w-fit">
                    <FileText className="w-3.5 h-3.5" />
                    <span>{attachment}</span>
                    <button onClick={() => setAttachment(null)} className="text-gray-400 hover:text-red-500">
                      ✕
                    </button>
                  </div>
                )}

                <form onSubmit={handleSend} className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setAttachment('pull_request_code_review.diff')}
                    className="p-2.5 rounded-xl text-[#737B91] hover:text-[#5665F5] hover:bg-[#F6F5FF] transition-colors"
                    title="Attach Code / Specs"
                  >
                    <Paperclip className="w-4 h-4" />
                  </button>

                  <input
                    type="text"
                    placeholder="Type your message, code snippet, or question..."
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    className="flex-1 px-4 py-2.5 rounded-2xl bg-[#F6F5FF] text-xs text-[#172033] placeholder:text-[#737B91] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
                  />

                  <button
                    type="submit"
                    className="p-2.5 rounded-xl bg-[#5665F5] hover:bg-[#4351E8] text-white shadow-md shadow-[#5665F5]/25 transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </div>
          ) : (
            <div className="md:col-span-7 lg:col-span-8 flex items-center justify-center p-8 text-xs text-[#737B91]">
              Select a conversation to start messaging
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
