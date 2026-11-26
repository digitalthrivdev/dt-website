'use client';

import { useRef } from 'react';
import Image from 'next/image';
import {
  BadgeCheck,
  Check,
  Clock3,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Store,
} from 'lucide-react';
import {
  AndroidAppFunnel,
  LiveLeadAlerts,
  OfferCountdown,
  StickyUrgencyBar,
} from '@/components/android-app-funnel';
import { SiteFooter, SiteHeader } from '@/components/site-shell';
import { whatsappUrl } from '@/lib/constants';

const trustBadges = [
  { icon: ShieldCheck, label: 'No advance payment' },
  { icon: BadgeCheck, label: 'ISO verified company' },
  { icon: Store, label: 'GST registered' },
  { icon: MessageCircle, label: 'Free consultation' },
  { icon: Clock3, label: 'Same-day WhatsApp reply' },
  { icon: Smartphone, label: 'Business-owned app scope' },
] as const;

const achievements = [
  {
    title: 'Quick commerce app',
    copy: 'Local delivery flows, catalog, and order tracking for city-level selling.',
    image: '/images/android-app-quick-commerce.jpg',
  },
  {
    title: 'Solar cleaning service app',
    copy: 'Focused service booking for solar cleaning teams and recurring jobs.',
    image: '/images/android-app-solar.jpg',
  },
  {
    title: 'Transport service app',
    copy: 'Ride / logistics style booking with provider assignment workflows.',
    image: '/images/android-app-transport.jpg',
  },
  {
    title: 'Salon service app',
    copy: 'Appointment booking and service menus for beauty businesses.',
    image: '/images/android-app-salon.jpg',
  },
  {
    title: 'Community + matrimony app',
    copy: 'Family tree, matrimony, dating-style discovery, and community posts.',
    image: '/images/android-app-community.jpg',
  },
  {
    title: 'Single & multi vendor ecommerce',
    copy: 'Store apps for one brand or marketplace-style multi-seller setups.',
    image: '/images/android-app-ecommerce.jpg',
  },
] as const;

const reviews = [
  {
    name: 'Ravi S.',
    place: 'Jaipur · Service app',
    text: 'Brief samajh ke jaldi package suggest kiya. Consultation clear thi aur advance ke bina baat start hui.',
  },
  {
    name: 'Meera K.',
    place: 'Indore · Ecommerce',
    text: 'Single vendor app ke liye pricing transparent thi. Team ne features list pehle clear kiye.',
  },
  {
    name: 'Arjun P.',
    place: 'Surat · Quick commerce',
    text: 'Local delivery app idea par practical guidance mili. WhatsApp pe response fast tha.',
  },
  {
    name: 'Sana A.',
    place: 'Hyderabad · Community',
    text: 'Community + matrimony scope pe pehle clarity di. Form se pehle expectations set ho gayi.',
  },
] as const;

const faqs = [
  {
    q: 'What is included in the ₹15,000 / ₹20,000 starting package?',
    a: 'These are starter Android app packages based on a defined scope. Single-vendor ecommerce starts at ₹15,000. Most other app types start at ₹20,000. Final features, panels, and integrations are confirmed in writing after consultation.',
  },
  {
    q: 'Is there really no advance payment?',
    a: 'Yes — for these starter Android consultations and packages we begin without asking for advance payment. Work milestones and payment terms are confirmed before development starts.',
  },
  {
    q: 'How long does a starter app take?',
    a: 'Timelines depend on category and features. Many starter scopes can begin quickly after consultation. Complex marketplace, fintech, or multi-vendor apps need a custom schedule.',
  },
  {
    q: 'What is the difference between single vendor and multi vendor?',
    a: 'Single vendor means one business sells through the app. Multi vendor means multiple sellers/providers operate under one marketplace-style app — usually more admin and vendor workflows.',
  },
  {
    q: 'Do I own the app?',
    a: 'Ownership, source access, accounts, and handover are confirmed in the written scope before work begins. The goal is a business-owned delivery, not a locked black box.',
  },
  {
    q: 'What happens after I submit this form?',
    a: 'Your brief opens on WhatsApp with all details filled. Our team reviews the category and features, then books your free consultation while starter slots are available.',
  },
] as const;

export function AndroidAppLanding() {
  const formSectionRef = useRef<HTMLDivElement>(null);
  const goToForm = () => formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#f7f5ff_0%,#ffffff_28%,#ffffff_100%)] pb-36">
      <SiteHeader variant="logoOnly" logoHref="/android-app-development" />

      <div className="border-b border-orange-200 bg-gradient-to-r from-orange-500 to-rose-500 text-white">
        <div className="section-shell flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between sm:py-4">
          <span className="inline-flex items-center gap-2 text-sm font-bold sm:text-base">
            <span className="size-2.5 animate-pulse rounded-full bg-white" />
            Limited starter slots open today — from ₹15,000
          </span>
          <OfferCountdown compact />
        </div>
      </div>

      <main>
        <section className="relative overflow-hidden pb-12 pt-8 sm:pt-12 lg:pb-16">
          <div className="absolute left-1/2 top-0 -z-10 h-[34rem] w-[70rem] -translate-x-1/2 rounded-full bg-primary/[.08] blur-3xl" />
          <div className="section-shell grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-12">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/80 px-3 py-1.5 text-xs font-bold uppercase tracking-[.14em] text-primary">
                <Sparkles className="size-3.5" />
                Android app development · Meta offer
              </div>
              <h1 className="display-font text-balance mt-5 text-[2.45rem] font-bold leading-[1.05] sm:text-5xl lg:text-[3.6rem]">
                Launch your Android app from{' '}
                <span className="text-primary">₹15,000</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
                Service apps, quick commerce, ecommerce, transport, salon, community, and more — get a free consultation
                with no advance payment.
              </p>
              <div className="mt-6">
                <OfferCountdown />
              </div>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={goToForm}
                  className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl bg-whatsapp px-6 font-bold text-white shadow-lg shadow-whatsapp/20 transition hover:-translate-y-0.5 hover:bg-whatsapp-hover"
                >
                  <MessageCircle className="size-5" />
                  Get free consultation
                </button>
                <a
                  href={whatsappUrl('Hi Digital Thriv, I saw your Android app offer and want a free consultation.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl border border-primary/20 bg-white/80 px-6 font-bold text-foreground transition hover:border-primary/45"
                >
                  Chat on WhatsApp
                </a>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {trustBadges.slice(0, 4).map(({ icon: Icon, label }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-1.5 rounded-full border bg-white px-3 py-1.5 text-xs font-bold text-foreground"
                  >
                    <Icon className="size-3.5 text-primary" />
                    {label}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="overflow-hidden rounded-[1.75rem] border border-primary/15 bg-[#171126] shadow-[0_40px_100px_-40px_rgba(79,58,158,.72)]">
                <div className="relative aspect-[16/10]">
                  <Image
                    src="/images/android-hero.jpg"
                    alt="Custom Android apps for Indian businesses — shopping, services and delivery"
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171126]/55 via-transparent to-transparent" />
                  <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
                </div>
                <div className="grid grid-cols-3 gap-px border-t border-white/10 bg-white/10 text-center text-white">
                  {[
                    ['₹15k', 'Single vendor start'],
                    ['₹20k', 'Other starter apps'],
                    ['0', 'Advance to start talk'],
                  ].map(([value, label]) => (
                    <div key={label} className="bg-[#211832] px-2 py-4">
                      <p className="display-font text-2xl font-bold">{value}</p>
                      <p className="mt-1 text-[11px] text-white/55">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
              <LiveLeadAlerts />
            </div>
          </div>
        </section>

        <section className="border-y bg-white py-10">
          <div className="section-shell">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
              {trustBadges.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-3 rounded-2xl border bg-[#f7f8fa] px-4 py-3">
                  <Icon className="size-5 shrink-0 text-primary" />
                  <p className="text-sm font-bold leading-5">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-20">
          <div className="section-shell">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[.16em] text-primary">Proof before the pitch</p>
              <h2 className="display-font mt-3 text-4xl font-bold sm:text-5xl">Apps we have already shipped.</h2>
              <p className="mt-4 text-lg leading-8 text-muted-foreground">
                From focused service apps to marketplace and community products — share your idea and we&apos;ll map the
                closest starter package.
              </p>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {achievements.map(({ title, copy, image }) => (
                <article
                  key={title}
                  className="group overflow-hidden rounded-[1.5rem] border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#171126]">
                    <Image
                      src={image}
                      alt={title}
                      fill
                      className="object-cover transition duration-700 group-hover:scale-[1.04]"
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    />
                    <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/5" />
                  </div>
                  <div className="p-5 sm:p-6">
                    <h3 className="display-font text-2xl font-bold">{title}</h3>
                    <p className="mt-3 leading-7 text-muted-foreground">{copy}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y bg-[#f7f8fa] py-16">
          <div className="section-shell">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-bold uppercase tracking-[.16em] text-primary">Trust from clients</p>
              <h2 className="display-font mt-3 text-4xl font-bold sm:text-5xl">What leads say after talking to us</h2>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {reviews.map((review) => (
                <figure key={review.name} className="rounded-[1.5rem] border bg-white p-6">
                  <div className="flex gap-1 text-amber-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-4 fill-current" />
                    ))}
                  </div>
                  <blockquote className="mt-4 leading-7 text-foreground">{review.text}</blockquote>
                  <figcaption className="mt-5">
                    <p className="font-bold">{review.name}</p>
                    <p className="text-sm text-muted-foreground">{review.place}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-20">
          <div className="section-shell grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
            <div className="lg:sticky lg:top-28">
              <p className="text-sm font-bold uppercase tracking-[.16em] text-primary">Start your brief</p>
              <h2 className="display-font mt-3 text-4xl font-bold sm:text-5xl">Get your free consultation</h2>
              <p className="mt-4 text-lg leading-8 text-muted-foreground">
                First your details, then app category, then requirements. We use this to recommend the right starter
                package — ₹15,000 for single vendor, ₹20,000 for most other apps.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  'No advance payment to start the conversation',
                  'ISO verified · GST registered company',
                  'Written scope before development',
                  'WhatsApp handoff with your full brief',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm font-semibold">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <OfferCountdown />
              </div>
            </div>
            <div ref={formSectionRef}>
              <AndroidAppFunnel />
            </div>
          </div>
        </section>

        <section className="border-y bg-muted/40 py-16 lg:py-20">
          <div className="section-shell max-w-4xl">
            <div className="text-center">
              <p className="text-sm font-bold uppercase tracking-[.16em] text-primary">Before you decide</p>
              <h2 className="display-font mt-3 text-4xl font-bold sm:text-5xl">Quick answers</h2>
            </div>
            <div className="mt-10 divide-y overflow-hidden rounded-3xl border bg-background px-5 sm:px-8">
              {faqs.map((item) => (
                <details key={item.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-bold">
                    <span>{item.q}</span>
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-muted text-primary transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="max-w-3xl pb-2 pt-4 leading-7 text-muted-foreground">{item.a}</p>
                </details>
              ))}
            </div>
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={goToForm}
                className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-whatsapp px-6 font-bold text-white hover:bg-whatsapp-hover"
              >
                <MessageCircle className="size-4" />
                Get free consultation
              </button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <StickyUrgencyBar onCta={goToForm} />
    </div>
  );
}
