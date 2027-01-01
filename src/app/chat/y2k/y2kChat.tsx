'use client'

import { formatUptime } from '../full/components/UptimeClock'
import { useStreamTelemetry } from '../full/hooks/useStreamTelemetry'
import { useDebugMode } from '../hooks/useDebugMode'
import Disc from './components/Disc'
import { Y2kEvent, Y2kMessage } from './components/Y2kMessage'
import styles from './y2k.module.css'
import TwitchChat from '@/app/chat/components/twitchChat'
import { ChatMessage } from '@/app/chat/components/type'
import { MotionConfig } from 'framer-motion'

const CHANNEL = 'shushu010829'
const CHANNEL_ID = '720691521'

const snapMotion = {
  initial: { opacity: 0, x: -14 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0 },
  transition: { duration: 0.28, ease: [0.16, 1, 0.3, 1] as number[] },
}

const getSnapMotion = () => snapMotion

const renderY2kMessage = (msg: ChatMessage) =>
  msg.type === 'message' ? <Y2kMessage msg={msg} /> : <Y2kEvent msg={msg} />

export default function Y2kChat() {
  const { isLive, currentViewers, uptimeSeconds } = useStreamTelemetry()
  const debugMode = useDebugMode()

  return (
    <MotionConfig reducedMotion='user'>
      <div className={styles.y2k}>
        <header className={styles.header}>
          <div className={styles.art}>
            <span className={styles.vertical} lang='ja'>
              チャットルーム
            </span>
            <Disc />
          </div>

          <div className={styles.titleRow}>
            <span className={styles.slashes} aria-hidden />
            <span className={styles.title}>Chat</span>
          </div>

          {isLive && (
            <div className={styles.label}>
              <div className={styles.cell}>
                <span className={styles.cellValue}>
                  {currentViewers?.toLocaleString() ?? '-'}
                </span>
                <span className={styles.cellName} lang='ja'>
                  視聴者
                </span>
              </div>
              <div className={`${styles.cell} ${styles.cellWide}`}>
                <span className={styles.cellValue}>{formatUptime(uptimeSeconds)}</span>
                <span className={styles.cellName} lang='ja'>
                  配信時間
                </span>
              </div>
              <div className={`${styles.cell} ${styles.live}`}>
                <span className={styles.cellValue}>Live</span>
                <span className={styles.cellName} lang='ja'>
                  ライブ
                </span>
              </div>
            </div>
          )}
        </header>

        <div className={styles.chat}>
          <TwitchChat
            channel={CHANNEL}
            channelId={CHANNEL_ID}
            hideAfter={Infinity}
            messagesLimit={14}
            debug={debugMode}
            renderMessage={renderY2kMessage}
            getMotion={getSnapMotion}
            listClassName={styles.list}
          />
        </div>
        <div className={styles.grain} aria-hidden />
      </div>
    </MotionConfig>
  )
}
