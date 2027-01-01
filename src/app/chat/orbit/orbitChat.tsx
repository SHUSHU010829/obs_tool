'use client'

import { useDebugMode } from '../hooks/useDebugMode'
import Chart from './components/Chart'
import { OrbitEvent, OrbitMessage } from './components/OrbitMessage'
import styles from './orbit.module.css'
import FilmGrain from '@/app/chat/components/filmGrain'
import TwitchChat from '@/app/chat/components/twitchChat'
import { ChatMessage } from '@/app/chat/components/type'
import { MotionConfig } from 'framer-motion'

const CHANNEL = 'shushu010829'
const CHANNEL_ID = '720691521'

const riseMotion = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0 },
  transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as number[] },
}

const getRiseMotion = () => riseMotion

const renderOrbitMessage = (msg: ChatMessage) =>
  msg.type === 'message' ? <OrbitMessage msg={msg} /> : <OrbitEvent msg={msg} />

export default function OrbitChat({ theme }: { theme: 'light' | 'dark' }) {
  const debugMode = useDebugMode()

  return (
    <MotionConfig reducedMotion='user'>
      {/* Only the frame is painted; the page around it stays see-through in OBS. */}
      <style>{'html, body { background: transparent !important; }'}</style>
      <div className={styles.stage}>
        <div className={styles.frame} data-theme={theme}>
          <Chart />
          <div className={styles.chat}>
            <TwitchChat
              channel={CHANNEL}
              channelId={CHANNEL_ID}
              hideAfter={Infinity}
              messagesLimit={14}
              debug={debugMode}
              renderMessage={renderOrbitMessage}
              getMotion={getRiseMotion}
              listClassName={styles.list}
            />
          </div>
          <FilmGrain />
        </div>
      </div>
    </MotionConfig>
  )
}
