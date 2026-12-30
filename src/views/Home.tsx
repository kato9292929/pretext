import { Hero } from '../sections/Hero'
import { Featured, PoC } from '../sections/Featured'
import { News } from '../sections/News'
import { AgentShowcase } from '../sections/AgentShowcase'
import { AgenticIntro } from '../sections/AgenticIntro'
import { EndpointTeaser } from '../sections/EndpointTeaser'
import { MarketIssues } from '../sections/MarketIssues'
import { Team } from '../sections/Team'
import { WeeklyNumbers } from '../sections/WeeklyNumbers'

export function Home() {
  return (
    <>
      <Hero />
      <section className="relative z-10 overflow-hidden pt-16 md:pt-24">
        <AgenticIntro />
        <AgentShowcase showPayMcp scroll />
      </section>
      <Featured />
      <section className="relative z-10 overflow-hidden pb-16 md:pb-24">
        <WeeklyNumbers />
        <EndpointTeaser />
        <MarketIssues />
      </section>
      <News />
      <Team />
      <PoC />
    </>
  )
}
