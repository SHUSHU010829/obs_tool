import OrbitChat from './orbitChat'
import { Outfit } from 'next/font/google'

export const dynamic = 'force-dynamic'

// Hairline numerals and heavy names from one geometric family.
const outfit = Outfit({
  subsets: ['latin'],
  weight: ['200', '500', '700'],
  variable: '--font-outfit',
})

export default function Index() {
  return (
    <div className={outfit.variable}>
      <OrbitChat />
    </div>
  )
}
