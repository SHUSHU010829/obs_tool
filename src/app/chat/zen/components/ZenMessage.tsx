'use client'

import styles from '../zen.module.css'
import MessageFragment from '@/app/chat/components/messageFragment'
import { ChatMessage } from '@/app/chat/components/type'
import { memo } from 'react'

const NAME_COLORS = 6

// Twitch's own name colours are mostly neon, so each viewer gets a stable
// colour from the garden palette instead.
function nameColor(msg: ChatMessage): string {
  const key = msg.userLogin || msg.user
  let hash = 0
  for (const char of key) hash = (hash * 31 + char.charCodeAt(0)) >>> 0
  return `var(--name-${hash % NAME_COLORS})`
}

function roleLabel(msg: ChatMessage): string | null {
  if (msg.badges.broadcaster) return '台主'
  if (msg.badges.moderator) return '管理'
  if (msg.badges.vip) return '貴賓'
  return null
}

function MessageText({ msg }: { msg: ChatMessage }) {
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

export const ZenMessage = memo(({ msg }: { msg: ChatMessage }) => {
  const role = roleLabel(msg)

  return (
    <div className={styles.message}>
      <div className={styles.meta}>
        <span className={styles.name} style={{ color: nameColor(msg) }}>
          {msg.user}
        </span>
        {role && <span className={styles.note}>{role}</span>}
        {msg.isFirstMessage && <span className={styles.note}>初次來訪</span>}
      </div>
      <div className={styles.text}>
        <MessageText msg={msg} />
      </div>
    </div>
  )
})

ZenMessage.displayName = 'ZenMessage'

function tierSuffix(plan: ChatMessage['subPlan']): string {
  if (plan === 'Prime') return '（Prime）'
  if (plan === '2000') return '（層級 2）'
  if (plan === '3000') return '（層級 3）'
  return ''
}

function describeEvent(msg: ChatMessage): { seal: string; name: string; detail: string } {
  const tier = tierSuffix(msg.subPlan)

  switch (msg.type) {
    case 'resub':
      return {
        seal: '續',
        name: msg.user,
        detail: msg.subMonths ? `訂閱第 ${msg.subMonths} 個月${tier}` : `續訂了頻道${tier}`,
      }
    case 'giftsub':
      return {
        seal: '贈',
        name: msg.user,
        detail: `送出 ${msg.giftCount ?? 1} 份訂閱${tier}`,
      }
    case 'cheer':
      return { seal: '謝', name: msg.user, detail: `贈送 ${msg.bits ?? 0} Bits` }
    case 'raid':
      return {
        seal: '客',
        name: msg.raidFrom || msg.user,
        detail: `帶著 ${msg.raidViewers ?? 0} 人來訪`,
      }
    case 'hype_train':
      return {
        seal: '熱',
        name: '發燒列車',
        detail:
          msg.hypeStage === 'end'
            ? `抵達終點，第 ${msg.hypeLevel ?? 1} 級`
            : `行進中，第 ${msg.hypeLevel ?? 1} 級`,
      }
    default:
      return { seal: '訂', name: msg.user, detail: `訂閱了頻道${tier}` }
  }
}

export const ZenEvent = memo(({ msg }: { msg: ChatMessage }) => {
  const { seal, name, detail } = describeEvent(msg)

  return (
    <div className={styles.event}>
      <span className={styles.seal} aria-hidden>
        {seal}
      </span>
      <div className={styles.eventBody}>
        <div className={styles.eventName}>{name}</div>
        <div className={styles.eventDetail}>{detail}</div>
        {msg.message && (
          <div className={styles.text}>
            <MessageText msg={msg} />
          </div>
        )}
      </div>
    </div>
  )
})

ZenEvent.displayName = 'ZenEvent'
