import type { AppProps } from 'next/app'
import '../styles/globals.css'
import '../styles/bluestone-header.css'
import { Mulish, Montserrat, Domine } from 'next/font/google'

const mulish = Mulish({ subsets: ['latin'], weight: ['400','600','700'], variable: '--font-mulish' })
const montserrat = Montserrat({ subsets: ['latin'], weight: ['400','600','700'], variable: '--font-montserrat' })
const domine = Domine({ subsets: ['latin'], weight: ['400','700'], variable: '--font-domine' })

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`${mulish.variable} ${montserrat.variable} ${domine.variable}`}>
      <Component {...pageProps} />
    </div>
  )
}