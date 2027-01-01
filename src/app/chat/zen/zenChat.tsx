'use client'

import { useDebugMode } from '../hooks/useDebugMode'
import Komorebi from './components/Komorebi'
import Paper from './components/Paper'
import TornSheet from './components/TornSheet'
import { ZenEvent, ZenMessage } from './components/ZenMessage'
import { useLight } from './hooks'
import { Light } from './light'
import styles from './zen.module.css'
import FilmGrain from '@/app/chat/components/filmGrain'
import TwitchChat from '@/app/chat/components/twitchChat'
import { ChatMessage } from '@/app/chat/components/type'
import { MotionConfig } from 'framer-motion'

const CHANNEL = 'shushu010829'
const CHANNEL_ID = '720691521'

// Messages surface in place, so nothing darts across the corner of a viewer's
// eye while they read.
const surfaceMotion = {
  initial: { opacity: 0, filter: 'blur(3px)' },
  animate: { opacity: 1, filter: 'blur(0px)' },
  exit: { opacity: 0 },
  transition: { duration: 1, ease: 'easeOut', layout: { duration: 0.8, ease: 'easeOut' } },
} as const

const getSurfaceMotion = () => surfaceMotion

const renderZenMessage = (msg: ChatMessage) =>
  msg.type === 'message' ? <ZenMessage msg={msg} /> : <ZenEvent msg={msg} />

export default function ZenChat({ fixedLight }: { fixedLight?: Light }) {
  const light = useLight(fixedLight)
  const debugMode = useDebugMode()

  return (
    <MotionConfig reducedMotion='user'>
      {/* Only the frame is painted; the page around it stays see-through in OBS. */}
      <style>{'html, body { background: transparent !important; }'}</style>
      <div className={styles.stage}>
        <TornSheet light={light}>
          <Komorebi />
          <Paper />
          <div className={styles.chat}>
            <TwitchChat
              channel={CHANNEL}
              channelId={CHANNEL_ID}
              hideAfter={Infinity}
              messagesLimit={14}
              debug={debugMode}
              renderMessage={renderZenMessage}
              getMotion={getSurfaceMotion}
              listClassName={styles.list}
            />
          </div>
          <FilmGrain />
        </TornSheet>
      </div>
    </MotionConfig>
  )
}
