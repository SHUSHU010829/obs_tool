import { isLight } from './light'
import ZenChat from './zenChat'
import { Noto_Serif_TC, Special_Elite } from 'next/font/google'

export const dynamic = 'force-dynamic'

// Loaded here rather than in the root layout so other overlays don't pay for it.
const notoSerifTC = Noto_Serif_TC({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-noto-serif-tc',
})

// A worn typewriter face for Latin and numerals; Chinese falls through to the serif.
const specialElite = Special_Elite({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-typewriter',
})

export default async function Index({
  searchParams,
}: {
  searchParams: Promise<{ light?: string | string[] }>
}) {
  const { light } = await searchParams

  return (
    <div className={`${notoSerifTC.variable} ${specialElite.variable}`}>
      <ZenChat fixedLight={isLight(light) ? light : undefined} />
    </div>
  )
}
