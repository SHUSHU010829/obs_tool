'use client'

import styles from '../y2k.module.css'
import InlineMessage from '@/app/chat/components/inlineMessage'
import { ChatMessage } from '@/app/chat/components/type'
import { memo } from 'react'

function roleLabel(msg: ChatMessage): string | null {
  if (msg.badges.broadcaster) return '台主'
  if (msg.badges.moderator) return '管理'
  if (msg.badges.vip) return 'VIP'
  return null
}

export const Y2kMessage = memo(({ msg }: { msg: ChatMessage }) => {
  const role = roleLabel(msg)

  return (
    <div className={styles.message}>
      <div className={styles.meta}>
        <span className={styles.name}>{msg.user}</span>
        {role && <span className={styles.role}>{role}</span>}
        {msg.isFirstMessage && <span className={styles.role}>初次發言</span>}
        <span className={styles.dash} aria-hidden />
      </div>
      <div className={styles.bubble}>
        <InlineMessage msg={msg} />
      </div>
    </div>
  )
})

Y2kMessage.displayName = 'Y2kMessage'

type EventCopy = {
  value: string
  unit: string
  kana: string
  name: string
  detail: string
}

function tierName(plan: ChatMessage['subPlan']): string {
  if (plan === 'Prime') return 'Prime'
  if (plan === '2000') return 'T2'
  if (plan === '3000') return 'T3'
  return 'T1'
}

function describeEvent(msg: ChatMessage): EventCopy {
  const tier = tierName(msg.subPlan)

  switch (msg.type) {
    case 'resub':
      return {
        value: msg.subMonths ? String(msg.subMonths) : tier,
        unit: msg.subMonths ? '個月' : '訂閱',
        kana: '継続サブスク',
        name: msg.user,
        detail: `續訂了頻道（${tier}）`,
      }
    case 'giftsub':
      return {
        value: `×${msg.giftCount ?? 1}`,
        unit: '份',
        kana: 'ギフト',
        name: msg.user,
        detail: `送出訂閱給大家（${tier}）`,
      }
    case 'cheer':
      return {
        value: String(msg.bits ?? 0),
        unit: 'Bits',
        kana: 'ビッツ',
        name: msg.user,
        detail: '贈送了 Bits',
      }
    case 'raid':
      return {
        value: String(msg.raidViewers ?? 0),
        unit: '人',
        kana: 'レイド',
        name: msg.raidFrom || msg.user,
        detail: '帶著觀眾來襲',
      }
    case 'hype_train':
      return {
        value: String(msg.hypeLevel ?? 1),
        unit: '級',
        kana: 'ハイプトレイン',
        name: '發燒列車',
        detail: msg.hypeStage === 'end' ? '抵達終點' : '行進中',
      }
    default:
      return {
        value: tier,
        unit: '訂閱',
        kana: '新規サブスク',
        name: msg.user,
        detail: '訂閱了頻道',
      }
  }
}

/** Events are printed like the spec label on the back of a game case. */
export const Y2kEvent = memo(({ msg }: { msg: ChatMessage }) => {
  const { value, unit, kana, name, detail } = describeEvent(msg)

  return (
    <div className={styles.sticker}>
      <div className={`${styles.cell} ${styles.stickerValue}`}>
        <span className={styles.bigValue} data-long={value.length > 3}>
          {value}
        </span>
        <span className={styles.cellName}>{unit}</span>
      </div>
      <div className={`${styles.cell} ${styles.stickerBody}`}>
        <span className={styles.stickerName}>{name}</span>
        <span className={styles.stickerDetail}>{detail}</span>
      </div>
      <div className={`${styles.cell} ${styles.stickerKana}`} lang='ja'>
        {kana}
      </div>
      {msg.message && (
        <div className={`${styles.cell} ${styles.stickerText}`}>
          <InlineMessage msg={msg} />
        </div>
      )}
    </div>
  )
})

Y2kEvent.displayName = 'Y2kEvent'
