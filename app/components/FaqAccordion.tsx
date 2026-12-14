'use client'

import { useId, useState, type ReactNode } from 'react'

type Faq = { q: string; a: string; icon?: ReactNode }

export default function FaqAccordion({ items }: { items: Faq[] }) {
  const [openIndex, setOpenIndex] = useState(-1)
  const id = useId()

  return (
    <div className="flex flex-col border-t border-slate-100">
      {items.map(({ q, a, icon }, index) => {
        const isOpen = openIndex === index
        const panelId = `${id}-${index}`

        return (
          <div key={q} className="border-b border-slate-100">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(current => current === index ? -1 : index)}
              className="group flex w-full items-center gap-4 py-5 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-600"
            >
              {icon}
              <span className={`flex-1 text-base font-semibold leading-snug transition-colors duration-300 md:text-lg ${isOpen ? 'text-[#d97706]' : 'text-[#101829] group-hover:text-blue-600'}`}>
                {q}
              </span>
              <span
                aria-hidden="true"
                className={`grid size-7 shrink-0 place-items-center rounded-full border-2 transition-colors duration-300 ${isOpen ? 'border-[#d97706] text-[#d97706]' : 'border-slate-300 text-slate-400'}`}
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className={`motion-safe:transition-transform motion-safe:duration-350 ${isOpen ? 'rotate-45' : ''}`}>
                  <line x1="6" y1="0" x2="6" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={isOpen ? 'opacity-0' : undefined} />
                  <line x1="0" y1="6" x2="12" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </span>
            </button>
            <div id={panelId} aria-hidden={!isOpen} className={`grid motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-450 ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
              <div className="min-h-0 overflow-hidden">
                <p className="pr-4 pb-6 text-base leading-relaxed text-slate-500">{a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
