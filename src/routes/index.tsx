import { useEffect, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { ArrowUp, Printer, ShieldCheck } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import {
  APP_NAME,
  CONTACT_EMAIL,
  LAST_UPDATED,
  MIN_AGE,
  VERSION,
  pillars,
  sections,
  type Block,
} from '@/content/policies'

export const Route = createFileRoute('/')({
  component: PoliciesPage,
})

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-15% 0px -70% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [ids])
  return active
}

const sectionIds = sections.map((s) => s.id)

function PoliciesPage() {
  const active = useActiveSection(sectionIds)

  return (
    <div className="min-h-screen paper-grain">
      {/* Masthead */}
      <header className="border-b border-foreground/80">
        <div className="mx-auto max-w-content px-4 sm:px-6 flex items-center justify-between py-4 text-xs uppercase tracking-[0.2em]">
          <span className="font-display text-xl normal-case tracking-tight font-extrabold">
            {APP_NAME}
          </span>
          <span className="hidden sm:inline text-muted-foreground">
            Legal centre · Version {VERSION}
          </span>
          <Button
            variant="outline"
            size="sm"
            className="no-print"
            onClick={() => window.print()}
          >
            <Printer aria-hidden /> Print
          </Button>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-content px-4 sm:px-6 pt-14 pb-12 grid gap-10 lg:grid-cols-[1fr_auto] items-end">
        <div className="rise">
          <p className="text-sm uppercase tracking-[0.25em] text-primary font-semibold mb-5">
            License · Terms · Policies
          </p>
          <h1 className="font-display text-5xl sm:text-7xl font-extrabold leading-[0.95] tracking-tight max-w-3xl">
            The rules of the
            <span className="italic font-normal text-primary"> public square.</span>
          </h1>
          <p className="mt-6 max-w-reading text-lg text-muted-foreground">
            {APP_NAME} brings culture, social media, journalism and shopping
            together in one app. These terms explain what you can expect from
            us, what we expect from you, and how we protect your data. Each
            section starts with a short plain-language summary.
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            Last updated {LAST_UPDATED} · Effective immediately for new users
          </p>
        </div>

        <div
          className="rise justify-self-start lg:justify-self-end [animation-delay:150ms]"
          aria-label={`Age rating: ${MIN_AGE} and over`}
        >
          <div className="relative grid place-items-center size-44 sm:size-52 rounded-full border-[3px] border-primary text-primary rotate-[-8deg]">
            <div className="absolute inset-2 rounded-full border border-dashed border-primary/60" />
            <div className="text-center">
              <div className="font-display text-7xl font-extrabold leading-none">
                {MIN_AGE}+
              </div>
              <div className="mt-1 text-[0.65rem] uppercase tracking-[0.3em] font-semibold">
                Age rating
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="border-y border-border bg-card/70">
        <ul className="mx-auto max-w-content px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 divide-x divide-border">
          {pillars.map((p, i) => (
            <li
              key={p.name}
              className="rise py-6 px-4 first:pl-0"
              style={{ animationDelay: `${250 + i * 80}ms` }}
            >
              <span className="font-display text-sm text-primary">
                0{i + 1}
              </span>
              <h2 className="font-display text-2xl font-semibold">{p.name}</h2>
              <p className="text-sm text-muted-foreground">{p.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Mobile section nav */}
      <nav
        aria-label="Sections"
        className="no-print lg:hidden sticky top-0 z-20 bg-background/95 backdrop-blur border-b border-border"
      >
        <ul className="flex gap-2 overflow-x-auto px-4 py-3">
          {sections.map((s) => (
            <li key={s.id} className="shrink-0">
              <a
                href={`#${s.id}`}
                className={cn(
                  'block rounded-full border px-3 py-1 text-sm transition-colors motion-reduce:transition-none',
                  active === s.id
                    ? 'bg-foreground text-background border-foreground'
                    : 'border-border hover:border-foreground',
                )}
              >
                {s.kicker}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto max-w-content px-4 sm:px-6 py-14 grid gap-12 lg:grid-cols-[15rem_1fr]">
        {/* Desktop table of contents */}
        <aside className="no-print hidden lg:block">
          <nav aria-label="Table of contents" className="sticky top-8">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">
              Contents
            </p>
            <ol className="space-y-1 border-l border-border">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    aria-current={active === s.id ? 'true' : undefined}
                    className={cn(
                      '-ml-px flex gap-3 border-l-2 py-1.5 pl-4 text-sm transition-colors motion-reduce:transition-none',
                      active === s.id
                        ? 'border-primary text-foreground font-medium'
                        : 'border-transparent text-muted-foreground hover:text-foreground',
                    )}
                  >
                    <span className="tabular-nums text-xs pt-0.5 w-5">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {s.kicker}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <main>
          {sections.map((s, i) => (
            <article
              key={s.id}
              id={s.id}
              className="scroll-mt-20 border-t border-foreground/80 pt-8 pb-14 first:border-t-0 first:pt-0"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-display text-5xl font-extrabold text-primary/25 tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {s.kicker}
                </p>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight mt-2">
                {s.title}
              </h2>

              <div className="mt-5 max-w-reading rounded-md bg-accent text-accent-foreground px-5 py-4">
                <p className="text-xs uppercase tracking-[0.2em] font-semibold mb-1">
                  In short
                </p>
                <p className="font-display text-lg leading-snug">{s.summary}</p>
              </div>

              <div className="mt-6 max-w-reading space-y-4 leading-relaxed">
                {s.blocks.map((b, j) => (
                  <PolicyBlock key={j} block={b} />
                ))}
              </div>
            </article>
          ))}

          <footer className="border-t border-foreground/80 pt-8 grid gap-6 sm:grid-cols-[1fr_auto] items-start">
            <div className="max-w-reading">
              <p className="flex items-center gap-2 font-display text-xl font-semibold">
                <ShieldCheck className="text-primary" aria-hidden /> Questions
                about these terms?
              </p>
              <p className="mt-2 text-muted-foreground">
                Write to{' '}
                <a
                  className="text-primary underline underline-offset-4"
                  href={`mailto:${CONTACT_EMAIL}`}
                >
                  {CONTACT_EMAIL}
                </a>
                . We reply within 15 business days. © {new Date().getFullYear()}{' '}
                {APP_NAME}. Version {VERSION}, {LAST_UPDATED}.
              </p>
            </div>
            <Button
              variant="outline"
              className="no-print"
              onClick={() => window.scrollTo({ top: 0 })}
            >
              <ArrowUp aria-hidden /> Back to top
            </Button>
          </footer>
        </main>
      </div>
    </div>
  )
}

function PolicyBlock({ block }: { block: Block }) {
  switch (block.type) {
    case 'p':
      return <p>{block.text}</p>
    case 'h':
      return (
        <h3 className="font-display text-xl font-semibold pt-2">{block.text}</h3>
      )
    case 'list':
      return (
        <ul className="space-y-2">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3">
              <span
                aria-hidden
                className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-primary"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )
    case 'note':
      return (
        <p className="border-l-2 border-primary pl-4 text-sm italic text-muted-foreground">
          {block.text}
        </p>
      )
  }
}
