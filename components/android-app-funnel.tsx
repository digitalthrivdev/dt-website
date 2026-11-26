'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Flame,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Users,
} from 'lucide-react';
import { APP_CONFIG, whatsappUrl } from '@/lib/constants';

type CategoryId =
  | 'service'
  | 'ecommerce'
  | 'fintech'
  | 'food'
  | 'transport'
  | 'community'
  | 'other';

type EcommerceScope = 'local' | 'pan-india' | '';
type VendorType = 'single' | 'multi' | '';

type FormState = {
  name: string;
  phone: string;
  city: string;
  businessName: string;
  businessDescription: string;
  hasExisting: 'yes' | 'no' | 'idea' | '';
  category: CategoryId | '';
  serviceSubtype: string;
  ecommerceScope: EcommerceScope;
  vendorType: VendorType;
  otherCategory: string;
  mustHaves: string[];
  timeline: string;
  budgetOk: string;
};

const initialForm: FormState = {
  name: '',
  phone: '',
  city: '',
  businessName: '',
  businessDescription: '',
  hasExisting: '',
  category: '',
  serviceSubtype: '',
  ecommerceScope: '',
  vendorType: '',
  otherCategory: '',
  mustHaves: [],
  timeline: '',
  budgetOk: '',
};

const categories: { id: CategoryId; title: string; hint: string }[] = [
  { id: 'service', title: 'Service marketplace', hint: 'UrbanClap-style: salon, solar cleaning, home services' },
  { id: 'ecommerce', title: 'Ecommerce / shopping', hint: 'Single or multi vendor store apps' },
  { id: 'food', title: 'Food delivery', hint: 'Restaurant, cloud kitchen, multi-outlet' },
  { id: 'transport', title: 'Transport / logistics', hint: 'Rides, courier, fleet booking' },
  { id: 'fintech', title: 'Fintech related', hint: 'Payments, wallets, finance workflows' },
  { id: 'community', title: 'Community / social', hint: 'Family tree, matrimony, dating, posts' },
  { id: 'other', title: 'Something else', hint: 'Tell us your idea' },
];

const serviceSubtypes = ['Salon / beauty', 'Solar cleaning', 'Home services', 'On-demand professionals', 'Other service'];
const featureChips = [
  'User app',
  'Provider / vendor app',
  'Admin panel',
  'Bookings',
  'Payments',
  'Chat / support',
  'Delivery tracking',
  'Catalog / inventory',
  'Push notifications',
  'Family tree / community posts',
];

const fieldClass =
  'mt-2 w-full rounded-xl border border-black/[.12] bg-white px-4 py-3 text-base outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20';

const liveAlerts = [
  'Amit from Jaipur just booked a free consultation',
  'Priya from Indore submitted a salon app brief',
  'Rahul from Surat locked a single-vendor ecommerce slot',
  'Neha from Pune asked about a quick commerce app',
  'Vikram from Lucknow started a transport app enquiry',
  'Sana from Hyderabad requested community app pricing',
];

function pad(n: number) {
  return String(n).padStart(2, '0');
}

function getOfferDeadline() {
  const key = 'dt-android-offer-deadline';
  try {
    const existing = localStorage.getItem(key);
    if (existing) {
      const ts = Number(existing);
      if (Number.isFinite(ts) && ts > Date.now()) return ts;
    }
    const next = Date.now() + 2 * 60 * 60 * 1000 + 17 * 60 * 1000;
    localStorage.setItem(key, String(next));
    return next;
  } catch {
    return Date.now() + 2 * 60 * 60 * 1000;
  }
}

function getSlotsLeft() {
  const key = 'dt-android-slots';
  try {
    const existing = localStorage.getItem(key);
    if (existing) {
      const n = Number(existing);
      if (Number.isFinite(n) && n >= 2 && n <= 9) return n;
    }
    const n = 5;
    localStorage.setItem(key, String(n));
    return n;
  } catch {
    return 5;
  }
}

function startingPrice(form: FormState) {
  if (form.category === 'ecommerce' && form.vendorType === 'single') return 15000;
  return 20000;
}

function categoryLabel(form: FormState) {
  if (!form.category) return 'Android app';
  if (form.category === 'ecommerce') {
    const scope =
      form.ecommerceScope === 'local'
        ? 'local quick commerce'
        : form.ecommerceScope === 'pan-india'
          ? 'pan-India ecommerce'
          : 'ecommerce';
    const vendor = form.vendorType === 'single' ? 'single vendor' : form.vendorType === 'multi' ? 'multi vendor' : '';
    return [vendor, scope, 'app'].filter(Boolean).join(' ');
  }
  if (form.category === 'service') {
    return form.serviceSubtype ? `${form.serviceSubtype} service app` : 'service marketplace app';
  }
  if (form.category === 'other') return form.otherCategory.trim() || 'custom Android app';
  return categories.find((c) => c.id === form.category)?.title ?? 'Android app';
}

function buildWhatsAppMessage(form: FormState) {
  const price = startingPrice(form);
  const lines = [
    'Hi Digital Thriv, I want a free consultation for an Android app.',
    '',
    `Name: ${form.name}`,
    `Phone: ${form.phone}`,
    `City: ${form.city}`,
    `Business: ${form.businessName}`,
    `About business: ${form.businessDescription}`,
    `Existing app/website: ${form.hasExisting || 'not shared'}`,
    `Category: ${categoryLabel(form)}`,
    form.mustHaves.length ? `Must-have features: ${form.mustHaves.join(', ')}` : null,
    form.timeline ? `Timeline: ${form.timeline}` : null,
    form.budgetOk ? `Budget fit: ${form.budgetOk}` : null,
    `Starting package interest: ₹${price.toLocaleString('en-IN')}`,
    '',
    'Please guide me on the next steps.',
  ];
  return lines.filter(Boolean).join('\n');
}

export function OfferCountdown({ compact = false }: { compact?: boolean }) {
  const [deadline, setDeadline] = useState<number | null>(null);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    setDeadline(getOfferDeadline());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const remaining = Math.max(0, (deadline ?? now) - now);
  const hours = Math.floor(remaining / 3_600_000);
  const minutes = Math.floor((remaining % 3_600_000) / 60_000);
  const seconds = Math.floor((remaining % 60_000) / 1000);

  if (compact) {
    return (
      <span className="inline-flex items-center gap-2 font-black tabular-nums tracking-wide">
        <Clock3 className="size-5 sm:size-6" />
        <span className="text-xl sm:text-2xl md:text-3xl">
          {pad(hours)}:{pad(minutes)}:{pad(seconds)}
        </span>
      </span>
    );
  }

  return (
    <div className="rounded-[1.5rem] border-2 border-amber-400/80 bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 px-5 py-5 text-amber-950 shadow-lg shadow-orange-200/40 sm:px-6 sm:py-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-orange-500 text-white shadow-md shadow-orange-500/30 sm:size-14">
            <Flame className="size-6 sm:size-7" />
          </span>
          <div>
            <p className="text-base font-extrabold sm:text-lg">Starter pricing hold ends in</p>
            <p className="mt-1 text-sm leading-6 text-amber-900/75">
              Free consultation + no advance payment while this window is open.
            </p>
          </div>
        </div>
        <div className="flex items-end justify-center gap-2 sm:gap-3" aria-label="Offer countdown timer">
          {[
            [pad(hours), 'Hours'],
            [pad(minutes), 'Mins'],
            [pad(seconds), 'Secs'],
          ].map(([value, label], i) => (
            <div key={label} className="flex items-end gap-2 sm:gap-3">
              {i > 0 && <span className="mb-3 text-3xl font-black text-orange-500 sm:mb-4 sm:text-4xl">:</span>}
              <div className="min-w-[4.5rem] rounded-2xl bg-[#211832] px-3 py-3 text-center text-white shadow-xl sm:min-w-[5.25rem] sm:px-4 sm:py-4">
                <p className="font-mono text-3xl font-black tabular-nums leading-none sm:text-5xl">{value}</p>
                <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.16em] text-white/55 sm:text-xs">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function LiveLeadAlerts() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const [viewers, setViewers] = useState(18);

  useEffect(() => {
    setViewers(14 + Math.floor(Math.random() * 11));
    const rotate = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((i) => (i + 1) % liveAlerts.length);
        setVisible(true);
      }, 280);
    }, 5200);
    const bump = setInterval(() => {
      setViewers((v) => Math.min(29, Math.max(12, v + (Math.random() > 0.5 ? 1 : -1))));
    }, 8000);
    return () => {
      clearInterval(rotate);
      clearInterval(bump);
    };
  }, []);

  return (
    <div className="space-y-2">
      <div
        className={`flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-950 transition duration-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'}`}
      >
        <span className="mt-1 size-2 shrink-0 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,.2)]" />
        <div>
          <p className="font-semibold">{liveAlerts[index]}</p>
          <p className="mt-0.5 text-xs text-emerald-800/70">Just now · India</p>
        </div>
      </div>
      <div className="flex items-center gap-2 rounded-2xl border bg-white/80 px-4 py-2.5 text-xs font-semibold text-muted-foreground">
        <Users className="size-3.5 text-primary" />
        {viewers} people are viewing this offer right now
      </div>
    </div>
  );
}

export function StickyUrgencyBar({ onCta }: { onCta: () => void }) {
  const [slots, setSlots] = useState(5);
  useEffect(() => setSlots(getSlotsLeft()), []);

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-orange-200/80 bg-[#211832] text-white shadow-[0_-12px_40px_rgba(0,0,0,.25)] md:bottom-0">
      <div className="section-shell flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:py-4">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-orange-500/20 px-3.5 py-1.5 text-sm font-bold text-orange-200 sm:text-base">
            <Flame className="size-4" />
            Only {slots} consultation slots left today
          </span>
          <span className="inline-flex items-center gap-2 text-orange-100">
            <span className="hidden text-sm font-semibold text-white/55 sm:inline">Ends in</span>
            <OfferCountdown compact />
          </span>
        </div>
        <button
          type="button"
          onClick={onCta}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-whatsapp px-6 text-sm font-bold text-white hover:bg-whatsapp-hover sm:min-h-13 sm:text-base"
        >
          Get free consultation
          <ChevronRight className="size-4" />
        </button>
      </div>
    </div>
  );
}

export function AndroidAppFunnel() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>(initialForm);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [slots, setSlots] = useState(5);

  useEffect(() => setSlots(getSlotsLeft()), []);

  const price = useMemo(() => startingPrice(form), [form]);
  const steps = ['Your details', 'App category', 'Requirements', 'Confirm'];

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setError(null);
  }

  function toggleFeature(feature: string) {
    setForm((prev) => ({
      ...prev,
      mustHaves: prev.mustHaves.includes(feature)
        ? prev.mustHaves.filter((f) => f !== feature)
        : [...prev.mustHaves, feature],
    }));
  }

  function validateStep() {
    if (step === 0) {
      if (form.name.trim().length < 2) return 'Enter your full name';
      const phone = form.phone.replace(/\D/g, '');
      if (phone.length < 10) return 'Enter a valid 10-digit phone number';
      if (form.city.trim().length < 2) return 'Enter your city';
      if (form.businessName.trim().length < 2) return 'Enter your business name';
      if (form.businessDescription.trim().length < 8) return 'Briefly describe what your business does';
      if (!form.hasExisting) return 'Tell us if you already have an app or website';
    }
    if (step === 1) {
      if (!form.category) return 'Select an app category';
      if (form.category === 'service' && !form.serviceSubtype) return 'Select a service type';
      if (form.category === 'ecommerce') {
        if (!form.ecommerceScope) return 'Choose local or pan-India';
        if (!form.vendorType) return 'Choose single vendor or multi vendor';
      }
      if (form.category === 'other' && form.otherCategory.trim().length < 3) return 'Describe the app you want';
    }
    if (step === 2) {
      if (form.mustHaves.length < 1) return 'Select at least one must-have feature';
      if (!form.timeline) return 'Select your preferred timeline';
      if (!form.budgetOk) return 'Confirm if the starting price range works for you';
    }
    return null;
  }

  function next() {
    const message = validateStep();
    if (message) {
      setError(message);
      return;
    }
    setError(null);
    setStep((s) => Math.min(3, s + 1));
  }

  function back() {
    setError(null);
    setStep((s) => Math.max(0, s - 1));
  }

  function submit() {
    const message = validateStep();
    if (message) {
      setError(message);
      return;
    }
    try {
      const nextSlots = Math.max(2, slots - 1);
      localStorage.setItem('dt-android-slots', String(nextSlots));
      setSlots(nextSlots);
    } catch {
      /* ignore */
    }
    setSubmitted(true);
    window.open(whatsappUrl(buildWhatsAppMessage(form)), '_blank', 'noopener,noreferrer');
  }

  if (submitted) {
    return (
      <div className="rounded-[1.75rem] border border-emerald-200 bg-emerald-50 p-6 sm:p-8">
        <div className="flex size-12 items-center justify-center rounded-full bg-emerald-500 text-white">
          <Check className="size-6" />
        </div>
        <h3 className="display-font mt-5 text-3xl font-bold text-emerald-950">You&apos;re next in line.</h3>
        <p className="mt-3 max-w-xl leading-7 text-emerald-900/80">
          We opened WhatsApp with your app brief. Send the message now so our team can confirm your free consultation
          while starter slots are still open today.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={whatsappUrl(buildWhatsAppMessage(form))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-whatsapp px-5 font-bold text-white hover:bg-whatsapp-hover"
          >
            <MessageCircle className="size-4" />
            Open WhatsApp again
          </a>
          <a
            href={`tel:${APP_CONFIG.contactPhoneE164}`}
            className="inline-flex min-h-12 items-center rounded-xl border border-emerald-300 bg-white px-5 font-bold text-emerald-900"
          >
            Call {APP_CONFIG.contactPhoneDisplay}
          </a>
        </div>
      </div>
    );
  }

  return (
    <div id="lead-form" className="scroll-mt-28 rounded-[1.75rem] border bg-white p-5 shadow-xl shadow-primary/10 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.16em] text-primary">Free consultation</p>
          <h3 className="display-font mt-2 text-2xl font-bold sm:text-3xl">Tell us about the app you want</h3>
        </div>
        <div className="rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-orange-700">
          {slots} slots left today
        </div>
      </div>

      <div className="mt-5 flex gap-2">
        {steps.map((label, i) => (
          <div key={label} className="flex-1">
            <div className={`h-1.5 rounded-full ${i <= step ? 'bg-primary' : 'bg-muted'}`} />
            <p className={`mt-2 hidden text-[11px] font-semibold sm:block ${i <= step ? 'text-primary' : 'text-muted-foreground'}`}>
              {label}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <OfferCountdown />
      </div>

      {step === 0 && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-semibold">
            Full name *
            <input className={fieldClass} value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Your name" autoComplete="name" />
          </label>
          <label className="block text-sm font-semibold">
            Phone / WhatsApp *
            <input className={fieldClass} value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder="10-digit mobile" inputMode="tel" autoComplete="tel" />
          </label>
          <label className="block text-sm font-semibold">
            City *
            <input className={fieldClass} value={form.city} onChange={(e) => update('city', e.target.value)} placeholder="Ahmedabad, Jaipur…" autoComplete="address-level2" />
          </label>
          <label className="block text-sm font-semibold">
            Business name *
            <input className={fieldClass} value={form.businessName} onChange={(e) => update('businessName', e.target.value)} placeholder="Company or brand" />
          </label>
          <label className="block text-sm font-semibold sm:col-span-2">
            What does your business do? *
            <textarea
              className={`${fieldClass} min-h-24 resize-y`}
              value={form.businessDescription}
              onChange={(e) => update('businessDescription', e.target.value)}
              placeholder="Example: We provide solar panel cleaning in Jaipur and want bookings on an app."
            />
          </label>
          <div className="sm:col-span-2">
            <p className="text-sm font-semibold">Do you already have an app or website? *</p>
            <div className="mt-2 grid gap-2 sm:grid-cols-3">
              {[
                { id: 'idea' as const, label: 'Only an idea' },
                { id: 'no' as const, label: 'No app yet' },
                { id: 'yes' as const, label: 'Yes, already live' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => update('hasExisting', opt.id)}
                  className={`min-h-12 rounded-xl border px-4 text-sm font-semibold transition ${form.hasExisting === opt.id ? 'border-primary bg-primary text-white' : 'bg-muted/40 hover:border-primary/40'}`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="mt-6 space-y-5">
          <div>
            <p className="text-sm font-semibold">What type of app do you want? *</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      category: cat.id,
                      serviceSubtype: '',
                      ecommerceScope: '',
                      vendorType: '',
                      otherCategory: '',
                    }))
                  }
                  className={`rounded-2xl border p-4 text-left transition ${form.category === cat.id ? 'border-primary bg-primary/[.06] shadow-sm' : 'hover:border-primary/35'}`}
                >
                  <p className="font-bold">{cat.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{cat.hint}</p>
                </button>
              ))}
            </div>
          </div>

          {form.category === 'service' && (
            <div>
              <p className="text-sm font-semibold">Which service style? *</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {serviceSubtypes.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => update('serviceSubtype', item)}
                    className={`rounded-full border px-4 py-2 text-sm font-semibold ${form.serviceSubtype === item ? 'border-primary bg-primary text-white' : 'bg-white hover:border-primary/40'}`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}

          {form.category === 'ecommerce' && (
            <div className="space-y-4 rounded-2xl border bg-muted/30 p-4">
              <div>
                <p className="text-sm font-semibold">Selling area *</p>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => update('ecommerceScope', 'local')}
                    className={`rounded-xl border px-4 py-3 text-left text-sm font-semibold ${form.ecommerceScope === 'local' ? 'border-primary bg-primary text-white' : 'bg-white'}`}
                  >
                    Local / city level
                    <span className={`mt-1 block text-xs ${form.ecommerceScope === 'local' ? 'text-white/75' : 'text-muted-foreground'}`}>
                      Quick commerce style
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => update('ecommerceScope', 'pan-india')}
                    className={`rounded-xl border px-4 py-3 text-left text-sm font-semibold ${form.ecommerceScope === 'pan-india' ? 'border-primary bg-primary text-white' : 'bg-white'}`}
                  >
                    Pan-India
                    <span className={`mt-1 block text-xs ${form.ecommerceScope === 'pan-india' ? 'text-white/75' : 'text-muted-foreground'}`}>
                      Full ecommerce app
                    </span>
                  </button>
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold">Vendor model *</p>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => update('vendorType', 'single')}
                    className={`rounded-xl border px-4 py-3 text-left text-sm font-semibold ${form.vendorType === 'single' ? 'border-primary bg-primary text-white' : 'bg-white'}`}
                  >
                    Single vendor
                    <span className={`mt-1 block text-xs ${form.vendorType === 'single' ? 'text-white/75' : 'text-muted-foreground'}`}>
                      Starting ₹15,000
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => update('vendorType', 'multi')}
                    className={`rounded-xl border px-4 py-3 text-left text-sm font-semibold ${form.vendorType === 'multi' ? 'border-primary bg-primary text-white' : 'bg-white'}`}
                  >
                    Multi vendor
                    <span className={`mt-1 block text-xs ${form.vendorType === 'multi' ? 'text-white/75' : 'text-muted-foreground'}`}>
                      Starting ₹20,000
                    </span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {form.category === 'other' && (
            <label className="block text-sm font-semibold">
              Describe your app idea *
              <input
                className={fieldClass}
                value={form.otherCategory}
                onChange={(e) => update('otherCategory', e.target.value)}
                placeholder="Example: coaching marketplace with live classes"
              />
            </label>
          )}
        </div>
      )}

      {step === 2 && (
        <div className="mt-6 space-y-5">
          <div>
            <p className="text-sm font-semibold">Must-have features *</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {featureChips.map((feature) => {
                const active = form.mustHaves.includes(feature);
                return (
                  <button
                    key={feature}
                    type="button"
                    onClick={() => toggleFeature(feature)}
                    className={`rounded-full border px-3.5 py-2 text-sm font-semibold ${active ? 'border-primary bg-primary text-white' : 'bg-white hover:border-primary/40'}`}
                  >
                    {feature}
                  </button>
                );
              })}
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold">When do you want to start? *</p>
            <div className="mt-2 grid gap-2 sm:grid-cols-3">
              {['ASAP / this week', 'In 2–4 weeks', 'Just exploring'].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => update('timeline', item)}
                  className={`min-h-12 rounded-xl border px-4 text-sm font-semibold ${form.timeline === item ? 'border-primary bg-primary text-white' : 'bg-muted/40'}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold">
              Starting packages are ₹15,000–₹20,000. Does this fit? *
            </p>
            <div className="mt-2 grid gap-2 sm:grid-cols-3">
              {[
                'Yes, this range works',
                'Need a custom quote',
                'Just exploring price',
              ].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => update('budgetOk', item)}
                  className={`min-h-12 rounded-xl border px-4 text-sm font-semibold ${form.budgetOk === item ? 'border-primary bg-primary text-white' : 'bg-muted/40'}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="mt-6 space-y-4">
          <div className="rounded-2xl bg-[#211832] p-5 text-white">
            <p className="text-xs font-bold uppercase tracking-[.15em] text-[#bcaaf2]">Matched starter package</p>
            <h4 className="display-font mt-3 text-3xl font-bold capitalize">{categoryLabel(form)}</h4>
            <p className="mt-2 text-4xl font-bold">₹{price.toLocaleString('en-IN')}</p>
            <p className="mt-2 text-sm leading-6 text-white/65">
              Starting price for the base scope. Complex features can change the final quote after free consultation.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ['Name', form.name],
              ['Phone', form.phone],
              ['City', form.city],
              ['Business', form.businessName],
              ['Timeline', form.timeline],
              ['Features', form.mustHaves.join(', ')],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl border bg-muted/30 px-4 py-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
                <p className="mt-1 text-sm font-semibold">{value}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-semibold text-muted-foreground">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-emerald-700">
              <ShieldCheck className="size-3.5" /> No advance payment
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-primary">
              <Building2 className="size-3.5" /> GST company
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-primary">
              <Smartphone className="size-3.5" /> ISO verified
            </span>
          </div>
        </div>
      )}

      {error && <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p>}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        {step > 0 ? (
          <button type="button" onClick={back} className="inline-flex min-h-11 items-center gap-1 text-sm font-bold text-muted-foreground hover:text-foreground">
            <ChevronLeft className="size-4" /> Back
          </button>
        ) : (
          <span />
        )}
        {step < 3 ? (
          <button
            type="button"
            onClick={next}
            className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-6 font-bold text-white shadow-lg shadow-primary/20 hover:bg-brand-deep"
          >
            Continue <ChevronRight className="size-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={submit}
            className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-whatsapp px-6 font-bold text-white shadow-lg shadow-whatsapp/20 hover:bg-whatsapp-hover"
          >
            <MessageCircle className="size-4" />
            Get free consultation
          </button>
        )}
      </div>
    </div>
  );
}
