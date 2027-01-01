'use client'

import styles from '../zen.module.css'
import InlineMessage from '@/app/chat/components/inlineMessage'
import { ChatMessage } from '@/app/chat/components/type'
import { memo } from 'react'

function roleLabel(msg: ChatMessage): string | null {
  if (msg.badges.broadcaster) return '台主'
  if (msg.badges.moderator) return '管理'
  if (msg.badges.vip) return '貴賓'
  return null
}

export const ZenMessage = memo(({ msg }: { msg: ChatMessage }) => {
  const role = roleLabel(msg)

  return (
    <div className={styles.message}>
      <div className={styles.meta}>
        <span className={styles.name}>{msg.user}</span>
        {role && <span>{role}</span>}
        {msg.isFirstMessage && <span>初次來訪</span>}
      </div>
      <div className={styles.text}>
        <InlineMessage msg={msg} />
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

function describeEvent(msg: ChatMessage): { name: string; detail: string } {
  const tier = tierSuffix(msg.subPlan)

  switch (msg.type) {
    case 'resub':
      return {
        name: msg.user,
        detail: msg.subMonths ? `訂閱第 ${msg.subMonths} 個月${tier}` : `續訂了頻道${tier}`,
      }
    case 'giftsub':
      return { name: msg.user, detail: `送出 ${msg.giftCount ?? 1} 份訂閱${tier}` }
    case 'cheer':
      return { name: msg.user, detail: `贈送 ${msg.bits ?? 0} Bits` }
    case 'raid':
      return {
        name: msg.raidFrom || msg.user,
        detail: `帶著 ${msg.raidViewers ?? 0} 人來訪`,
      }
    case 'hype_train':
      return {
        name: '發燒列車',
        detail:
          msg.hypeStage === 'end'
            ? `抵達終點，第 ${msg.hypeLevel ?? 1} 級`
            : `行進中，第 ${msg.hypeLevel ?? 1} 級`,
      }
    default:
      return { name: msg.user, detail: `訂閱了頻道${tier}` }
  }
}

/** For an event, a patch of sun opens on the wall behind the words. */
export const ZenEvent = memo(({ msg }: { msg: ChatMessage }) => {
  const { name, detail } = describeEvent(msg)

  return (
    <div className={styles.event}>
      <div className={styles.eventName}>{name}</div>
      <div className={styles.eventDetail}>{detail}</div>
      {msg.message && (
        <div className={`${styles.text} ${styles.eventText}`}>
          <InlineMessage msg={msg} />
        </div>
      )}
    </div>
  )
})

ZenEvent.displayName = 'ZenEvent'
