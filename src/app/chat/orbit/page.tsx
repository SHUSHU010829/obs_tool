import OrbitChat from './orbitChat'
import { Outfit } from 'next/font/google'

export const dynamic = 'force-dynamic'

// Hairline numerals and heavy names from one geometric family.
const outfit = Outfit({
  subsets: ['latin'],
  weight: ['200', '500', '700'],
  variable: '--font-outfit',
})

export default async function Index({
  searchParams,
}: {
  searchParams: Promise<{ theme?: string | string[] }>
}) {
  const { theme } = await searchParams

  return (
    <div className={outfit.variable}>
      <OrbitChat theme={theme === 'dark' ? 'dark' : 'light'} />
    </div>
  )
}
