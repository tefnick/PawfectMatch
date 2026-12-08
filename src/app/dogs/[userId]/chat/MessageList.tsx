"use client";

import { MessageDTO } from '@/types'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import MessageBox from './MessageBox'
import { pusherClient } from '@/lib/pusher';
import { formatShortDateTime } from '@/lib/util';
import { Channel } from 'pusher-js';
import useMessageStore from '@/app/hooks/useMessageStore';

type Props = {
  initialMessages: {messages: MessageDTO[], readCount: number},
  currentUserId: string,
  chatId: string,
}
export default function MessageList({initialMessages, currentUserId, chatId}: Props) {
  const [messages, setMessages] = useState(initialMessages.messages)
  const channelRef = useRef<Channel | null>(null);
  const updateUnreadCount = useMessageStore(state => state.updateUnreadCount);
  const setReadCount = useRef(false);
  const messageListRef = useRef<HTMLDivElement>(null);
  const followsLatestMessage = useRef(true);

  useEffect(() => {
    if (!setReadCount.current) {
      updateUnreadCount(-initialMessages.readCount)
      setReadCount.current = true;
    }
  },[initialMessages.readCount, updateUnreadCount])

  const handleNewMessage = useCallback((message: MessageDTO) => {
    setMessages((prevState) => {
      return [...prevState, message]
    })
  }, [])

  const handleReadMessages = useCallback((messageIds: string[]) => {
    setMessages(prevState => prevState.map(message => messageIds.includes(message.id) 
    ? {...message, dateRead: formatShortDateTime(new Date())} // update the dateRead field
    : message)) // leave message alone if not in messageIds
  }, [])

  useEffect(() => {
    if (!channelRef.current) {
      channelRef.current = pusherClient.subscribe(chatId);
      channelRef.current.bind('message:new', handleNewMessage);
      channelRef.current.bind('messages:read', handleReadMessages)
    }

    return () => {
      if (channelRef.current && channelRef.current.subscribed) {
        channelRef.current.unsubscribe()
        channelRef.current.unbind('message:new', handleNewMessage);
        channelRef.current.unbind('messages:read', handleReadMessages);
        // channelRef.current.unbind_all(); // less code option
      }
    }
  }, [chatId, handleNewMessage, handleReadMessages]);

  useEffect(() => {
    const list = messageListRef.current;
    if (list && followsLatestMessage.current) {
      list.scrollTop = list.scrollHeight;
    }
  }, [messages]);

  return (
    <div
      ref={messageListRef}
      className="max-h-[50dvh] min-h-28 space-y-3 overflow-y-auto px-1 lg:max-h-[60dvh]"
      role="region"
      aria-label="Chat messages"
      tabIndex={0}
      onScroll={({ currentTarget }) => {
        const { scrollHeight, clientHeight, scrollTop } = currentTarget;
        followsLatestMessage.current = scrollHeight - clientHeight - scrollTop < 32;
      }}
    >
      {messages.length === 0 ? "No messages to display" : messages.map((message) => (
        <MessageBox key={message.id} message={message} currentUserId={currentUserId} />
      ))}
    </div>
  );
}
