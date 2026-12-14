import type { Metadata } from 'next'
import Image from 'next/image'
import { ArrowRight, CalendarDays, ChartNoAxesCombined, Clock, ExternalLink, Flag, ListChecks, Medal, ShieldCheck, SlidersHorizontal, Trophy, UserRoundCheck, WalletCards } from 'lucide-react'

import FaqAccordion from '@/app/components/FaqAccordion'
import styles from './demo-content.module.css'

const reference = 'https://bbsmarkets.com/en/bbs-demo-contest/'

export const metadata: Metadata = {
  title: 'Demo Trading Contest',
  description: 'Explore the December MT5 demo contest schedule, entry requirements, prizes and rules.',
  alternates: { canonical: '/promotions/demo-content' },
  robots: { index: false, follow: true },
}

const schedule = [
  { icon: CalendarDays, title: 'December 2026 round', date: '1–31 December 2026' },
  { icon: Clock, title: 'Registration deadline', date: '21 December at 23:59' },
  { icon: Flag, title: 'Trading cutoff', date: '1 January 2027 at 00:00' },
]

const steps = [
  { art: 'languages', title: 'Pick a contest', body: 'Check your eligibility in the Members Area and register separately for each contest you want to enter.' },
  { art: 'responsive', title: 'Trade on MetaTrader 5', body: 'Each entry gets $10,000 in virtual funds and 1:500 leverage. Expert Advisors are permitted. Overnight positions are subject to swaps.' },
  { art: 'medal', title: 'Climb the leaderboard', body: 'Rankings use your percentage return at the cutoff. Final equity includes floating gains and losses on positions you leave open.' },
  { art: 'payment', title: 'Trade with your prize', body: 'Winners receive trading credit in an eligible live account. You can withdraw realized gains, but a withdrawal clears any remaining prize credit from that account.' },
]

const contests = [
  { name: 'Demo Open', art: '/accounttype/blue.webp', pool: '$500', first: '$200', places: 5, eligibility: 'Open to clients with a verified BBS Markets profile. Entry requires no deposit, live account or trading history.' },
  { name: 'Demo Pro', art: '/Coin.png', pool: '$2,500', first: '$800', places: 10, eligibility: 'Requires a verified BBS Markets profile and at least $500 in total completed deposits. Multiple deposits count, even if you have since withdrawn funds.' },
]

const prizes = [
  [200, 800], [125, 500], [75, 350], [60, 250], [40, 150],
  [null, 125], [null, 100], [null, 90], [null, 75], [null, 60],
]

const rules = [
  { icon: CalendarDays, title: 'Organizer and dates', body: 'BBS Markets Ltd runs both monthly contests. The December round begins on 1 December 2026 at 00:00. All deadlines use MT5 server time. Check the Members Area for future rounds.' },
  { icon: UserRoundCheck, title: 'Who can enter', body: 'Participation depends on your country and eligibility when you register. Demo Pro counts completed deposits. Internal transfers, bonuses and trading credit are excluded.' },
  { icon: ListChecks, title: 'Entry limits', body: 'Register once per contest before the deadline. If you qualify during the round, you can begin when your demo account is issued. Both contests share the same trading cutoff.' },
  { icon: SlidersHorizontal, title: 'Trading rules', body: 'Use any instrument available on your contest account within its trading hours and margin requirements. Overnight and weekend positions are allowed. Copy trading and automated signal replication are prohibited. Accounts cannot be topped up or reset.' },
  { icon: ChartNoAxesCombined, title: 'Ranking and ties', body: 'The return equals the change in equity from the $10,000 starting balance, divided by $10,000 and expressed as a percentage. Final equity includes commissions, swaps and open-position results. You need at least one trade to qualify for a prize. Entrants tied on final equity split the combined prizes for their places.' },
  { icon: Medal, title: 'Results and prize distribution', body: 'BBS Markets checks the standings and contacts winners by email or through the Members Area. Disqualifications move eligible entrants up. Winners need an eligible live account to receive credit and can open one after the contest.' },
  { icon: WalletCards, title: 'Using and withdrawing prizes', body: 'USD trading credit does not expire or convert to cash. Realized trading profits are subject to standard verification and withdrawal rules, with no extra contest thresholds. A withdrawal removes remaining contest credit and can reduce the margin available for open positions.' },
  { icon: ShieldCheck, title: 'Fair play and corrections', body: 'Duplicate entries, shared or borrowed accounts, prohibited copying, coordinated manipulation and deliberate abuse of pricing or technical errors may lead to disqualification. BBS Markets can correct standings when MT5 records show an error. Contact support through the Members Area for questions.' },
]

const section = 'mx-auto max-w-7xl px-6 py-14 md:px-12 md:py-20'
const heading = 'text-3xl font-black leading-[1.1] tracking-tight md:text-4xl lg:text-5xl'
const rankLabels = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th']
const podiumColors = ['bg-[#F8EDD1] text-[#694A10]', 'bg-slate-200 text-slate-700', 'bg-[#F2E4DC] text-[#75462C]']

export default function DemoContentPage() {
  return (
    <main className="bg-white font-(family-name:--font-inter) text-[#0f1e3c]">
      <section className="relative isolate overflow-hidden rounded-b-[2rem] bg-[#101829] pt-22 text-white md:rounded-b-[4rem]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_40%,#263e66_0%,transparent_55%),linear-gradient(125deg,#101829_35%,#0f1e3c_100%)]" />
        <div aria-hidden="true" className={styles.heroGrid} />
        <div className={`${section} grid items-center gap-8 pb-20 md:grid-cols-[1.25fr_1fr] md:gap-12 md:pb-26`}>
          <div>
            <p data-entry="1" className={`${styles.entry} inline-flex items-center gap-2.5 text-sm font-semibold text-[#ebc66e]`}>
              <CalendarDays size={17} className="shrink-0" aria-hidden="true" /> December 2026 · BBS Markets contest reference
            </p>
            <h1 data-entry="2" className={`${styles.entry} mt-5 max-w-2xl text-4xl font-extrabold tracking-tight md:text-5xl lg:text-6xl line-height-headings-override`}>Demo Trading <span className="block text-[#ebc66e]">Contest</span></h1>
            <p data-entry="3" className={`${styles.entry} mt-6 max-w-lg text-base leading-relaxed text-gray-300 lg:text-lg`}>
              Two monthly MT5 demo contests with <strong className="font-semibold text-white">$3,000</strong> in total trading credit prizes.
            </p>
            <a data-entry="4" href={reference} className={`${styles.entry} group mt-8 inline-flex items-center gap-3 rounded-lg bg-[#ebc66e] px-6 py-3.5 font-bold text-[#101829] transition-colors hover:bg-[#f5d88d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ebc66e]`}>
              Visit BBS contest page <ArrowRight size={17} aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
            </a>
          </div>
          <div data-entry="3" className={`${styles.entry} relative mx-auto grid aspect-square w-full max-w-64 place-items-center md:max-w-96`}>
            <div aria-hidden="true" className="absolute inset-1 rounded-full border border-[#ebc66e]/15 bg-[radial-gradient(circle,#d4a84325,transparent_65%)]" />
            <div aria-hidden="true" className="absolute inset-[13%] rounded-full border border-dashed border-[#ebc66e]/25" />
            <Image src="/Trophy.png" alt="" width={784} height={922} sizes="(min-width: 768px) 300px, 210px" className="relative h-[90%] w-[85%] object-contain drop-shadow-[0_20px_24px_#050a14a0]" />
          </div>
        </div>
      </section>

      <section data-entry="5" className={`${styles.entry} relative mx-auto -mt-10 max-w-7xl px-6 pb-14 md:px-12 md:pb-20`} aria-label="Contest schedule">
        <div className="grid divide-y divide-slate-100 rounded-2xl border border-slate-200 border-t-[#D4A843]/50 bg-white shadow-[0_14px_45px_#0f1e3c12] md:grid-cols-3 md:divide-x md:divide-y-0">
          {schedule.map(({ icon: Icon, title, date }) => (
            <div key={title} className="flex items-center gap-4 p-5 lg:p-7">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#eef4ff] text-[#1d4ed8]">
                <Icon size={21} aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-slate-600">{title}</h2>
                <p className="mt-1 font-bold">{date}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm leading-relaxed text-slate-600">Times are shown in MT5 server time. Check the BBS Members Area for availability in your country.</p>
      </section>

      <section className="bg-[radial-gradient(ellipse_at_top,#e1ebfa,#F0F4F9_60%)]">
        <div className={section}>
          <h2 className={`${heading} text-center`}>How It Works</h2>
          <ol role="list" className="mt-9 grid gap-5 md:mt-12 md:grid-cols-2">
            {steps.map(({ art, title, body }, index) => (
              <li key={title} className="group grid overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white shadow-[0_12px_35px_#0f1e3c0c] transition-[border-color,box-shadow] hover:border-[#9eb8eb] hover:shadow-[0_16px_45px_#0f1e3c19] min-[480px]:grid-cols-[minmax(0,1fr)_8rem] lg:grid-cols-[minmax(0,1fr)_10rem]">
                <div className="p-6 lg:p-8">
                  <span className="inline-flex rounded-md bg-[#eef4ff] px-2.5 py-1 text-sm font-bold text-[#1d4ed8]">Step {index + 1}</span>
                  <h3 className="mt-4 text-xl font-bold leading-snug tracking-tight">{title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-gray-600">{body}</p>
                </div>
                <div className="relative isolate grid min-h-28 place-items-center overflow-hidden border-t border-[#e2e8f0] bg-[radial-gradient(circle_at_65%_36%,#284980,#0f1e3c_80%)] min-[480px]:border-t-0 min-[480px]:border-l">
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle,#ffffff24_1px,transparent_1px)] bg-size-[14px_14px] mask-[radial-gradient(ellipse,#000,transparent_75%)]" />
                  <div aria-hidden="true" className="absolute size-24 rounded-full border border-white/20 min-[480px]:size-28" />
                  <Image src={`/advantages/${art}.svg`} alt="" width={66} height={66} className="relative size-14 brightness-0 invert motion-safe:transition-transform motion-safe:group-hover:scale-110 min-[480px]:size-[66px]" />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={section}>
        <h2 className={heading}>Choose Your Contest</h2>
        <p className="mt-3 text-slate-600">Eligible traders can enter and win in both contests in the same round.</p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {contests.map(({ name, art, pool, first, places, eligibility }) => (
            <article key={name} className="group relative isolate flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(ellipse_at_top_right,#214b90,#0f1e3c_70%)] p-7 text-white shadow-lg shadow-[#0f1e3c]/10 sm:p-9">
              <div className="relative flex min-h-28 items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold">{name}</h3>
                  <p className="mt-3 text-4xl font-black tracking-tight text-[#ebc66e]">{pool}</p>
                  <p className="mt-1 text-sm font-semibold text-blue-100">Prize pool</p>
                </div>
                <div className="relative size-24 shrink-0 sm:size-28">
                  <div aria-hidden="true" className="absolute inset-0 rounded-full bg-[#6f9eff]/20 blur-xl" />
                  <Image src={art} alt="" fill sizes="112px" className="object-contain drop-shadow-xl motion-safe:transition-transform motion-safe:group-hover:scale-105" />
                </div>
              </div>
              <p className="mt-5 flex-1 leading-relaxed text-slate-200">{eligibility}</p>
              <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-white/15 pt-5 text-sm font-semibold">
                <Trophy size={17} aria-hidden="true" className="text-[#ebc66e]" />
                {first} for first place <span className="text-blue-200">· Top {places} win</span>
              </p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="december-prizes" className="bg-[#F0F4F9]">
        <div className={section}>
          <div className="overflow-hidden rounded-2xl border border-[#dde5f0] bg-white shadow-[0_14px_45px_#0f1e3c12]">
            <div className="relative isolate grid overflow-hidden bg-[radial-gradient(ellipse_at_90%_20%,#254b87,#0f1e3c_70%)] px-5 py-7 text-white sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-6 sm:px-8 lg:px-10">
              <div aria-hidden="true" className={styles.heroGrid} />
              <div>
                <h2 id="december-prizes" className={heading}>December Prizes</h2>
                <p id="prize-units" className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">Amounts are in USD trading credit per winner.</p>
              </div>
              <div className="mt-4 flex items-center justify-between gap-4 sm:mt-0 sm:justify-start">
                <div className="sm:border-l sm:border-white/20 sm:pl-6 lg:pl-8">
                  <p className="text-sm font-semibold text-slate-200">Combined prize pool</p>
                  <p className="mt-1 text-4xl font-black tracking-tight text-[#ebc66e] tabular-nums lg:text-5xl">$3,000</p>
                </div>
                <div className="relative size-20 shrink-0 sm:size-24 lg:size-32">
                  <div aria-hidden="true" className="absolute inset-0 rounded-full bg-[radial-gradient(circle,#d4a84350,transparent_72%)]" />
                  <Image src="/Trophy.png" alt="" fill sizes="(min-width: 1024px) 128px, 96px" className="object-contain drop-shadow-xl" />
                </div>
              </div>
            </div>
            <table aria-labelledby="december-prizes" aria-describedby="prize-units" className="w-full table-fixed text-sm tabular-nums sm:text-base">
              <thead className="border-b border-[#dde5f0] bg-[#f6f8fc] text-[#0f1e3c]">
                <tr>
                  <th scope="col" className="px-3 py-4 text-left font-semibold sm:px-6">Place</th>
                  <th scope="col" className="px-2 py-4 text-right font-semibold sm:px-6">Demo Open</th>
                  <th scope="col" className="px-3 py-4 text-right font-bold text-[#1d4b91] sm:px-6">Demo Pro</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 [&_tr:hover]:bg-[#eef4ff]">
                {prizes.map(([open, pro], index) => (
                  <tr key={rankLabels[index]} className={index === 0 ? 'bg-[#fffbef]' : 'bg-white'}>
                    <th scope="row" className="px-3 py-2 text-left font-semibold sm:px-6">
                      <span className={`inline-flex min-h-8 min-w-14 items-center gap-1.5 rounded-md px-2 py-1 ${podiumColors[index] ?? 'text-slate-600'}`}>
                        {index < podiumColors.length && <Medal size={15} aria-hidden="true" className="hidden shrink-0 sm:block" />}
                        {rankLabels[index]}
                      </span>
                    </th>
                    <td className="px-2 py-2 text-right font-semibold sm:px-6">
                      {open === null ? <span className="text-slate-500" aria-label="No prize">—</span> : `$${open}`}
                    </td>
                    <td className="border-l border-slate-100 bg-[#eef4ff]/35 px-3 py-2 text-right font-semibold text-[#1d4b91] sm:px-6">${pro}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="border-t border-[#D4A843]/35 bg-[#fbf3df] font-bold">
                <tr>
                  <th scope="row" className="px-3 py-4 text-left sm:px-6">Total</th>
                  <td className="px-2 py-4 text-right sm:px-6">$500</td>
                  <td className="px-3 py-4 text-right sm:px-6">$2,500</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </section>

      <section aria-labelledby="contest-terms" className="mx-auto max-w-4xl px-6 py-14 md:px-12 md:py-20">
        <h2 id="contest-terms" className={`${heading} mb-8 text-center md:mb-10`}>Terms &amp; Conditions</h2>
        <FaqAccordion items={rules.map(({ icon: Icon, title, body }) => ({
          q: title,
          a: body,
          icon: <Icon size={19} strokeWidth={1.75} aria-hidden="true" className="shrink-0 text-[#1d4ed8]" />,
        }))} />
        <div className="mt-7 flex justify-center">
          <a href={reference} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-[#0f1e3c] transition-colors hover:bg-[#F0F4F9] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600">
            View official BBS contest terms <ExternalLink size={16} className="shrink-0" aria-hidden="true" />
          </a>
        </div>
      </section>
    </main>
  )
}
