'use client'

import { useStreamTelemetry } from '../full/hooks/useStreamTelemetry'
import { useDebugMode } from '../hooks/useDebugMode'
import StoneGarden from './components/StoneGarden'
import { ZenEvent, ZenMessage } from './components/ZenMessage'
import { studyTimeLabel } from './kanji'
import styles from './zen.module.css'
import TwitchChat from '@/app/chat/components/twitchChat'
import { ChatMessage } from '@/app/chat/components/type'
import { MotionConfig } from 'framer-motion'

const CHANNEL = 'shushu010829'
const CHANNEL_ID = '720691521'

// Text soaks in and dries out in place, so nothing darts across the corner of
// a viewer's eye while they read.
const inkMotion = {
  initial: { opacity: 0, filter: 'blur(3px)' },
  animate: { opacity: 1, filter: 'blur(0px)' },
  exit: { opacity: 0 },
  transition: { duration: 0.9, ease: 'easeOut', layout: { duration: 0.7, ease: 'easeOut' } },
} as const

const getInkMotion = () => inkMotion

const renderZenMessage = (msg: ChatMessage) =>
  msg.type === 'message' ? <ZenMessage msg={msg} /> : <ZenEvent msg={msg} />

export default function ZenChat({ theme }: { theme: 'day' | 'night' }) {
  const { uptimeSeconds } = useStreamTelemetry()
  const debugMode = useDebugMode()
  const minutes = uptimeSeconds === null ? null : Math.floor(uptimeSeconds / 60)

  return (
    <MotionConfig reducedMotion='user'>
      <div className={styles.zen} data-theme={theme}>
        <div className={styles.garden}>
          <StoneGarden halfHours={minutes === null ? 0 : Math.floor(minutes / 30)} />
          <div className={styles.scroll}>
            <span className={styles.title}>靜心讀書</span>
            {minutes !== null && (
              <span className={styles.elapsed}>{studyTimeLabel(minutes)}</span>
            )}
          </div>
        </div>

        <div className={styles.chat}>
          <TwitchChat
            channel={CHANNEL}
            channelId={CHANNEL_ID}
            hideAfter={Infinity}
            messagesLimit={14}
            debug={debugMode}
            renderMessage={renderZenMessage}
            getMotion={getInkMotion}
            listClassName={styles.list}
          />
        </div>
      </div>
    </MotionConfig>
  )
}
