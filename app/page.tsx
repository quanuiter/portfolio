import { About } from '@/components/site/about'
import { Career } from '@/components/site/career'
import { Contact } from '@/components/site/contact'
import { Header } from '@/components/site/header'
import { Hero } from '@/components/site/hero'
import { NightDescent } from '@/components/site/night-descent'
import { Nli } from '@/components/site/nli'
import { Overview } from '@/components/site/overview'
import { SleepFindings } from '@/components/site/sleep-findings'
import { Work } from '@/components/site/work'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Overview />
        <div id="sleeptcn">
          <NightDescent />
          <SleepFindings />
        </div>
        <Nli />
        <Career />
        <Work />
        <About />
        <Contact />
      </main>
    </>
  )
}
