'use client'

import styles from '../orbit.module.css'
import InlineMessage from '@/app/chat/components/inlineMessage'
import { ChatMessage } from '@/app/chat/components/type'
import { memo } from 'react'

function roleLabel(msg: ChatMessage): string | null {
  if (msg.badges.broadcaster) return '台主'
  if (msg.badges.moderator) return '管理'
  if (msg.badges.vip) return 'VIP'
  return null
}

export const OrbitMessage = memo(({ msg }: { msg: ChatMessage }) => {
  const role = roleLabel(msg)

  return (
    <div className={styles.message}>
      <span className={styles.body} data-ring={role !== null || undefined} aria-hidden />
      <div className={styles.meta}>
        <span className={styles.name}>{msg.user}</span>
        {role && <span className={styles.note}>{role}</span>}
        {msg.isFirstMessage && <span className={styles.note}>初次發言</span>}
      </div>
      <div className={styles.text}>
        <InlineMessage msg={msg} />
      </div>
    </div>
  )
})

OrbitMessage.displayName = 'OrbitMessage'

type EventCopy = {
  value: string
  unit: string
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
        name: msg.user,
        detail: `續訂了頻道（${tier}）`,
      }
    case 'giftsub':
      return {
        value: `×${msg.giftCount ?? 1}`,
        unit: '份',
        name: msg.user,
        detail: `送出訂閱給大家（${tier}）`,
      }
    case 'cheer':
      return {
        value: String(msg.bits ?? 0),
        unit: 'Bits',
        name: msg.user,
        detail: '贈送了 Bits',
      }
    case 'raid':
      return {
        value: String(msg.raidViewers ?? 0),
        unit: '人',
        name: msg.raidFrom || msg.user,
        detail: '帶著觀眾來訪',
      }
    case 'hype_train':
      return {
        value: String(msg.hypeLevel ?? 1),
        unit: '級',
        name: '發燒列車',
        detail: msg.hypeStage === 'end' ? '抵達終點' : '行進中',
      }
    default:
      return {
        value: tier,
        unit: '訂閱',
        name: msg.user,
        detail: '訂閱了頻道',
      }
  }
}

/** An event is a full orange body on the axis, with three bars shot out from it. */
export const OrbitEvent = memo(({ msg }: { msg: ChatMessage }) => {
  const { value, unit, name, detail } = describeEvent(msg)

  return (
    <div className={styles.event}>
      <span className={styles.bigBody} aria-hidden />
      <span className={styles.bars} aria-hidden />
      <div className={styles.eventRow}>
        <div className={styles.value}>
          {value}
          <span className={styles.unit}>{unit}</span>
        </div>
        <div className={styles.eventWho}>
          <div className={styles.eventName}>{name}</div>
          <div className={styles.eventDetail}>{detail}</div>
        </div>
      </div>
      {msg.message && (
        <div className={styles.text}>
          <InlineMessage msg={msg} />
        </div>
      )}
    </div>
  )
})

OrbitEvent.displayName = 'OrbitEvent'
