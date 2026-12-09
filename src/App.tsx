import React, { useEffect, useState } from 'react';
import {
  Briefcase,
  Check,
  ChevronDown,
  ChevronUp,
  Home,
  Lightbulb,
  ShoppingCart,
  Smartphone,
  Star,
  TrendingUp,
} from 'lucide-react';

const CLAIM_URL = 'https://linkthem.net/?offer_id=1177&aff_id=175756';

interface StepItem {
  number: number;
  title: string;
  subtitle: string;
}

interface RewardCategory {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface FaqItem {
  question: string;
  answer: string;
}

const STEPS: StepItem[] = [
  {
    number: 1,
    title: 'Click Claim Coupon below',
    subtitle: 'Tap to claim coupon now',
  },
  {
    number: 2,
    title: 'Enter your email & basic info',
    subtitle: 'Quick registration for reward delivery',
  },
  {
    number: 3,
    title: 'Complete 3 to 5 required deals',
    subtitle: 'Short sponsored offers to qualify',
  },
  {
    number: 4,
    title: 'Receive your reward once verified',
    subtitle: 'Claim your $750 Target voucher!',
  },
];

const REWARD_CATEGORIES: RewardCategory[] = [
  {
    title: 'Tech & Smart Devices',
    description: 'Tablets, wireless headphones, gadgets, and smart home tech.',
    icon: Smartphone,
  },
  {
    title: 'Home & Living Essentials',
    description: 'Modern decor, cozy furniture, kitchenware, and everyday upgrades.',
    icon: Home,
  },
  {
    title: 'Trending & Viral Picks',
    description: 'Viral social favorites, seasonal items, and popular new arrivals.',
    icon: TrendingUp,
  },
  {
    title: 'School & Study Supplies',
    description: 'Durable backpacks, stationery materials, and student essentials.',
    icon: Briefcase,
  },
];

const FAQS: FaqItem[] = [
  {
    question: 'What are sponsored deals?',
    answer:
      'Simple online tasks like trying new mobile apps, taking brief opinion surveys, or activating trial subscriptions. Each offer is straightforward, secure, and designed to be completed in just a few minutes.',
  },
  {
    question: 'How many deals do I have to finish?',
    answer:
      'You only need to complete 3 to 5 sponsored partner deals to qualify. Once each required offer is finished from start to end, your account is automatically queued for verification.',
  },
  {
    question: 'How much time does it usually take?',
    answer:
      'Most participants finish the entire step-by-step process in about 15 to 25 minutes. Your $750 Target voucher is issued promptly as soon as partner completions are verified.',
  },
];

const RECENT_CLAIMS = [
  { name: 'Carol D.', amount: '$750 Target' },
  { name: 'Steven B.', amount: '$750 Target' },
  { name: 'Rachel M.', amount: '$750 Target' },
  { name: 'Daniel K.', amount: '$750 Target' },
  { name: 'Lauren W.', amount: '$750 Target' },
];

function TargetBullseye({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="10.5" fill="#CC0000" />
      <circle cx="12" cy="12" r="6.5" fill="#FFFFFF" />
      <circle cx="12" cy="12" r="3" fill="#CC0000" />
    </svg>
  );
}

function FourPointSparkle({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z" />
    </svg>
  );
}

export default function App() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [claimIndex, setClaimIndex] = useState(0);
  const [toastShowing, setToastShowing] = useState(true);
  const [toastDismissed, setToastDismissed] = useState(false);
  const isInIframe = typeof window !== 'undefined' && window.self !== window.top;
  const linkTarget = isInIframe ? '_blank' : '_self';

  useEffect(() => {
    if (toastDismissed) return;
    let switchTimeout: ReturnType<typeof setTimeout> | undefined;
    const interval = setInterval(() => {
      setToastShowing(false);
      switchTimeout = setTimeout(() => {
        setClaimIndex((prev) => (prev + 1) % RECENT_CLAIMS.length);
        setToastShowing(true);
      }, 450);
    }, 5500);
    return () => {
      clearInterval(interval);
      if (switchTimeout) clearTimeout(switchTimeout);
    };
  }, [toastDismissed]);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  const activeClaim = RECENT_CLAIMS[claimIndex];

  return (
    <div className="min-h-screen bg-[#F3F6FA] text-[#0F172A] font-sans selection:bg-[#CC0000]/15 selection:text-[#CC0000]">
      {/* Top-Right Floating Claim Notification */}
      {!toastDismissed && (
        <aside
          aria-live="polite"
          className={`fixed top-3 right-3 sm:top-4 sm:right-4 z-40 flex items-center gap-3 rounded-2xl bg-white border border-[#E5E7EB]/80 border-l-[4px] border-l-[#CC0000] px-4 py-3 shadow-[0_12px_28px_-6px_rgba(15,23,42,0.14)] max-w-[calc(100vw-24px)] sm:max-w-[305px] transition-all duration-300 ease-out ${
            toastShowing
              ? 'opacity-100 translate-y-0 scale-100'
              : 'opacity-0 -translate-y-2 scale-[0.98] pointer-events-none'
          }`}
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#CC0000] text-white">
            <Check className="h-3.5 w-3.5 stroke-[2.75]" />
          </span>
          <button
            type="button"
            onClick={() => setToastDismissed(true)}
            className="text-left text-[13px] leading-[1.35] text-[#475569] cursor-pointer"
            title="Dismiss notification"
          >
            <strong className="font-bold text-[#0F172A]">{activeClaim.name}</strong>{' '}
            just claimed a {activeClaim.amount} coupon!
          </button>
        </aside>
      )}

      <main className="mx-auto w-full max-w-[500px] px-4 py-6 sm:py-10">
        {/* Main Hero & Step-by-Step Card */}
        <section
          aria-label="Exclusive $750 Target Reward Steps"
          className="rounded-[24px] bg-white p-5 sm:p-6 shadow-[0_12px_36px_-8px_rgba(15,23,42,0.08)] border border-slate-100"
        >
          {/* Gift Card Hero Photo */}
          <div className="overflow-hidden rounded-2xl shadow-[0_10px_28px_-6px_rgba(180,20,20,0.12)] bg-[#EFECE8]">
            <img
              src="/assets/target-gift-card.png"
              alt="Target $750 Gift Card with red satin bow"
              referrerPolicy="no-referrer"
              className="block w-full h-auto object-cover"
            />
          </div>

          {/* Kicker: Bullseye + EXCLUSIVE REWARD */}
          <div className="mt-6 flex items-center justify-center gap-2">
            <TargetBullseye className="h-[19px] w-[19px] shrink-0" />
            <span className="text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-[#CC0000]">
              EXCLUSIVE REWARD
            </span>
          </div>

          {/* Headline */}
          <h1 className="mt-2.5 text-center text-[24px] sm:text-[26px] font-extrabold leading-[1.2] tracking-[-0.02em] text-[#0F172A] [text-wrap:balance]">
            Follow the steps below
            <br />
            to receive your $750 reward
          </h1>

          {/* Subtitle */}
          <p className="mx-auto mt-2.5 max-w-[360px] text-center text-[13.5px] leading-[1.55] text-[#64748B]">
            Complete each step to qualify. Verification is required before your reward is issued.
          </p>

          {/* 4 Step Cards */}
          <ol className="mt-6 space-y-3">
            {STEPS.map((step) => (
              <li key={step.number}>
                <a
                  href={CLAIM_URL}
                  target={linkTarget}
                  rel={isInIframe ? 'noopener noreferrer' : undefined}
                  className="group flex w-full items-center gap-3.5 rounded-2xl border border-[#E6ECF3] bg-[#F8FAFC] px-4 py-3.5 text-left transition-all duration-150 hover:border-[#CC0000]/35 hover:bg-white hover:shadow-sm"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#CC0000] text-[13.5px] font-extrabold text-white tabular-nums transition-transform duration-150 group-hover:scale-105">
                    {step.number}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[14.5px] font-bold leading-snug text-[#0F172A]">
                      {step.title}
                    </p>
                    <p className="mt-0.5 text-[12.5px] leading-snug text-[#64748B]">
                      {step.subtitle}
                    </p>
                  </div>
                </a>
              </li>
            ))}
          </ol>

          {/* Primary CTA Button */}
          <a
            href={CLAIM_URL}
            target={linkTarget}
            rel={isInIframe ? 'noopener noreferrer' : undefined}
            className="mt-6 block w-full rounded-full bg-[#CC0000] py-4 text-center text-[16px] font-bold text-white shadow-[0_10px_24px_-6px_rgba(204,0,0,0.48)] transition-all duration-150 hover:bg-[#B50000] active:scale-[0.99]"
          >
            Claim Coupon
          </a>

          {/* Country Availability Line */}
          <p className="mt-3.5 text-center text-[12.5px] font-medium text-[#64748B]">
            Available in selected countries — US, UK, AU, CA
          </p>

          {/* Trust & Verification Strip */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-xl border border-[#E6ECF3] bg-[#F8FAFC] px-3.5 py-2.5 text-[12px]">
            <div className="flex items-center gap-1.5 font-semibold text-[#334155]">
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-[4px] bg-[#22C55E] text-white">
                <Check className="h-3 w-3 stroke-[3]" />
              </span>
              <span className="tabular-nums">50,000+ Verified Users</span>
            </div>

            <div className="flex items-center gap-1 font-bold text-[#D97706]">
              <div className="flex items-center gap-0.5" aria-label="Rated 4.8 out of 5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star
                    key={n}
                    className="h-3.5 w-3.5 fill-[#FBBF24] text-[#FBBF24]"
                  />
                ))}
              </div>
              <span className="ml-0.5 tabular-nums">4.8/5</span>
            </div>

            <div className="flex items-center gap-1.5 font-semibold text-[#334155]">
              <ShoppingCart className="h-3.5 w-3.5 text-[#64748B]" />
              <span>100% Free</span>
            </div>
          </div>

          {/* Bottom Card Helper Note */}
          <p className="mt-4 px-2 text-center text-[11.5px] leading-[1.55] text-[#94A3B8]">
            <Lightbulb className="mr-1 -mt-0.5 inline-block h-3.5 w-3.5 text-[#F59E0B]" />
            Complete 3-5 sponsor tasks fully to unlock your $750 reward. Ensure every task is
            completed until the very end.
          </p>
        </section>

        {/* Section 2: UNLOCK REWARDS — What You Can Get With Your Discount */}
        <section aria-labelledby="rewards-heading" className="mt-12">
          <div className="text-center">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#CC0000]">
              UNLOCK REWARDS
            </p>
            <h2
              id="rewards-heading"
              className="mt-1.5 text-[22px] sm:text-[24px] font-extrabold leading-tight tracking-[-0.02em] text-[#0F172A] [text-wrap:balance]"
            >
              What You Can Get With Your Discount
            </h2>
          </div>

          <div className="mt-6 space-y-3.5">
            {REWARD_CATEGORIES.map((category) => {
              const IconComponent = category.icon;
              return (
                <article
                  key={category.title}
                  className="relative flex items-start gap-4 rounded-2xl border border-[#E6ECF3] bg-white p-4 sm:p-5 shadow-[0_4px_16px_-4px_rgba(15,23,42,0.04)]"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FEE2E2]/80 text-[#CC0000]">
                    <IconComponent className="h-5 w-5 stroke-[2]" />
                  </div>
                  <div className="min-w-0 pr-5">
                    <h3 className="text-[15.5px] font-bold leading-snug text-[#0F172A]">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-[13.5px] leading-[1.5] text-[#64748B]">
                      {category.description}
                    </p>
                  </div>
                  <FourPointSparkle className="absolute right-4 top-4 h-3.5 w-3.5 text-[#F87171]/80" />
                </article>
              );
            })}
          </div>
        </section>

        {/* Section 3: QUESTIONS & ANSWERS — Frequently Asked Questions */}
        <section aria-labelledby="faq-heading" className="mt-12">
          <div className="text-center">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#CC0000]">
              QUESTIONS &amp; ANSWERS
            </p>
            <h2
              id="faq-heading"
              className="mt-1.5 text-[22px] sm:text-[24px] font-extrabold leading-tight tracking-[-0.02em] text-[#0F172A]"
            >
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-6 space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-2xl border border-[#E6ECF3] bg-white shadow-[0_4px_16px_-4px_rgba(15,23,42,0.04)]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                  >
                    <span className="text-[15px] font-bold text-[#0F172A]">
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-150 ${
                        isOpen
                          ? 'bg-[#CC0000] text-white'
                          : 'bg-[#F1F5F9] text-[#475569]'
                      }`}
                    >
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4 stroke-[2.5]" />
                      ) : (
                        <ChevronDown className="h-4 w-4 stroke-[2.5]" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-[#F1F5F9] px-5 py-4 text-[13.5px] leading-[1.6] text-[#64748B]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bottom CTA Button */}
          <a
            href={CLAIM_URL}
            target={linkTarget}
            rel={isInIframe ? 'noopener noreferrer' : undefined}
            className="mt-6 block w-full rounded-full bg-[#CC0000] py-4 text-center text-[16px] font-bold text-white shadow-[0_10px_24px_-6px_rgba(204,0,0,0.48)] transition-all duration-150 hover:bg-[#B50000] active:scale-[0.99]"
          >
            Claim Coupon Now
          </a>
        </section>

        {/* Footer Legal Note */}
        <footer className="mt-7 pb-4 text-center">
          <p className="text-[12px] text-[#94A3B8]">
            Official promotional partner reward program. Valid for eligible participants only.
          </p>
        </footer>
      </main>
    </div>
  );
}
