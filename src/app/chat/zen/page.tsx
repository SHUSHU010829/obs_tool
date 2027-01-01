import ZenChat from './zenChat'
import { LXGW_WenKai_TC } from 'next/font/google'

export const dynamic = 'force-dynamic'

// Based on a Japanese schoolbook hand, with full Traditional Chinese coverage.
// Loaded here rather than in the root layout so other overlays don't pay for it.
const wenKai = LXGW_WenKai_TC({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-wenkai',
})

export default async function Index({
  searchParams,
}: {
  searchParams: Promise<{ theme?: string | string[] }>
}) {
  const { theme } = await searchParams

  return (
    <div className={wenKai.variable}>
      <ZenChat theme={theme === 'night' ? 'night' : 'day'} />
    </div>
  )
}
