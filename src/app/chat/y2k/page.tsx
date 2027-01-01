import Y2kChat from './y2kChat'
import { Archivo, Noto_Sans_JP } from 'next/font/google'

export const dynamic = 'force-dynamic'

// The width axis gives the extra-wide black lettering.
const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
})

const notoSansJP = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['300', '500'],
  variable: '--font-noto-sans-jp',
})

export default function Index() {
  return (
    <div className={`${archivo.variable} ${notoSansJP.variable}`}>
      <Y2kChat />
    </div>
  )
}
