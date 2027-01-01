'use client'

import MessageFragment from './messageFragment'
import { ChatMessage } from './type'

/** Message text with emotes flowing inline, for overlays with their own styling. */
export default function InlineMessage({ msg }: { msg: ChatMessage }) {
  return (
    <>
      {msg.messageFragments.map((fragment, index) => (
        <MessageFragment
          key={`${msg.id}-${index}`}
          fragment={fragment}
          messageId={msg.id}
          index={index}
        />
      ))}
    </>
  )
}
