import React from 'react'
import MessageSideBar from './MessageSideBar'
import { getMessagesByContainer } from '../actions/messageActions'
import MessageTable from './MessageTable';

export default async function MessagesPage({searchParams}: {searchParams: {container: string}}) {
  const { messages, nextCursor } = await getMessagesByContainer(searchParams.container)
  
  return (
    <div className="mt-4 grid items-start gap-4 sm:mt-8 lg:grid-cols-[minmax(9rem,1fr)_minmax(0,5fr)] lg:gap-5">
      <MessageSideBar />
      <MessageTable initialMessages={messages} nextCursor={nextCursor} />
    </div>
  )
}
