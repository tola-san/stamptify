import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import {
  ArrowRight,
  Check,
  Coffee,
  Gift,
  QrCode,
  ShieldCheck,
  Smartphone,
  UserRoundPlus,
} from "lucide-react";

import { HeroPhonePreview } from "@/components/home/hero-phone-preview";

const trustItems = [
  {
    icon: Smartphone,
    title: "មិនចាំបាច់ទាញយកកម្មវិធី",
    description: "បើកកាតត្រាបានភ្លាមៗតាមកម្មវិធីរុករក។",
  },
  {
    icon: ShieldCheck,
    title: "រក្សាទុកដោយសុវត្ថិភាព",
    description: "ត្រារបស់អ្នកមិនបាត់បង់ដូចកាតក្រដាសទេ។",
  },
  {
    icon: Gift,
    title: "ដឹងពេលរង្វាន់រួចរាល់",
    description: "មើលចំនួនត្រា និងរង្វាន់បានគ្រប់ពេល។",
  },
];

const steps = [
  {
    icon: UserRoundPlus,
    number: "០១",
    title: "ចុះឈ្មោះ",
    description: "បញ្ចូលឈ្មោះ និងលេខទូរសព្ទ ដើម្បីបង្កើតកាតឥតគិតថ្លៃ។",
  },
  {
    icon: QrCode,
    number: "០២",
    title: "ប្រមូលត្រា",
    description: "ស្កេន QR របស់ហាងរាល់ពេលទិញ ដើម្បីទទួលបានត្រាថ្មី។",
  },
  {
    icon: Gift,
    number: "០៣",
    title: "ទទួលរង្វាន់",
    description: "ពេលត្រាគ្រប់ចំនួន សូមប្តូរយករង្វាន់នៅហាង។",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <header className="relative z-20 border-b border-foreground/8 bg-surface/80 backdrop-blur-xl">
        <div className="mx-auto flex h-18 w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <Link
            className="group flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-4 focus-visible:ring-primary/15"
            href="/"
          >
            <BrandLogo />
          </Link>

          <Link
            className="rounded-lg px-3.5 py-2 text-sm font-semibold text-muted-foreground outline-none transition-[background-color,color,transform] duration-150 hover:bg-background hover:text-foreground focus-visible:ring-4 focus-visible:ring-primary/15 active:scale-[0.96]"
            href="/staff/login"
          >
            ចូលបុគ្គលិក
          </Link>
        </div>
      </header>

      <section className="relative isolate overflow-hidden bg-linear-to-br from-surface via-background to-accent/35" aria-labelledby="hero-heading">
        <div
          aria-hidden="true"
          className="hero-glow pointer-events-none absolute -top-52 -right-44 size-[34rem] rounded-lg bg-accent/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="hero-glow hero-glow-delayed pointer-events-none absolute -bottom-48 -left-48 size-[30rem] rounded-lg bg-accent/25 blur-3xl"
        />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-5 py-12 sm:gap-12 sm:px-8 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-10 lg:py-20">
          <HeroPhonePreview />
          <div className="hero-copy order-first flex min-w-0 w-full max-w-3xl flex-col items-center text-center lg:items-start lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-lg bg-surface/85 px-3.5 py-2 text-sm font-semibold text-foreground shadow-sm ring-1 ring-foreground/8 backdrop-blur-sm">
              <Coffee aria-hidden="true" className="size-4" strokeWidth={2} />
              កាតត្រាឌីជីថលសម្រាប់ហាងកាហ្វេ
            </div>

            <h1 id="hero-heading" className="mt-6 text-4xl leading-[1.35] font-semibold text-balance sm:text-5xl sm:leading-[1.3] lg:text-[3.65rem]">
              ទិញកាហ្វេ ប្រមូលត្រា និងទទួល
              <span className="text-foreground"> រង្វាន់ពិសេស</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg sm:leading-9">
              រក្សាត្រារបស់អ្នកនៅលើទូរសព្ទ ដោយមិនចាំបាច់យកកាតក្រដាស។
              ចុះឈ្មោះបានឆាប់រហ័ស ហើយត្រឡប់មកប្រើវិញដោយលេខទូរសព្ទ។
            </p>

            <div className="mt-7 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row lg:justify-start">
              <Link
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-base font-semibold text-primary-foreground shadow-[0_12px_28px_-14px_oklch(0.5_0.15_175/0.85)] outline-none transition-[background-color,box-shadow,transform] duration-150 hover:bg-primary/80 hover:shadow-[0_16px_34px_-16px_oklch(0.42_0.15_175/0.9)] focus-visible:ring-4 focus-visible:ring-primary/20 active:scale-[0.96]"
                href="/register"
              >
                បង្កើតកាតឥតគិតថ្លៃ
                <ArrowRight aria-hidden="true" className="size-5" strokeWidth={2} />
              </Link>
              <Link
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-border bg-surface px-5 py-3 text-base font-semibold text-foreground shadow-sm outline-none transition-[background-color,border-color,transform] duration-150 hover:border-border hover:bg-background focus-visible:ring-4 focus-visible:ring-primary/15 active:scale-[0.96]"
                href="/login"
              >
                ខ្ញុំមានកាតរួចហើយ
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground lg:justify-start">
              <span className="flex items-center gap-2">
                <Check aria-hidden="true" className="size-4 text-foreground" strokeWidth={2.5} />
                ប្រើតែលេខទូរសព្ទ
              </span>
              <span className="flex items-center gap-2">
                <Check aria-hidden="true" className="size-4 text-foreground" strokeWidth={2.5} />
                មិនគិតថ្លៃ
              </span>
            </div>
          </div>


        </div>
      </section>

      <section className="border-y border-foreground/8 bg-surface/75" aria-label="អត្ថប្រយោជន៍">
        <div className="mx-auto grid w-full max-w-7xl divide-y divide-foreground/8 px-5 sm:px-8 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-10">
          {trustItems.map(({ icon: Icon, title, description }) => (
            <article className="flex gap-4 py-7 md:px-7 md:first:pl-0 md:last:pr-0" key={title}>
              <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent text-foreground ring-1 ring-inset ring-foreground/8">
                <Icon aria-hidden="true" className="size-5" strokeWidth={1.8} />
              </span>
              <div>
                <h2 className="font-semibold text-foreground">{title}</h2>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-surface px-5 py-18 sm:px-8 sm:py-24 lg:px-10" aria-labelledby="how-it-works">
        <div className="mx-auto w-full max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-foreground">ងាយស្រួល និងឆាប់រហ័ស</p>
            <h2 id="how-it-works" className="mt-3 text-3xl leading-[1.4] font-semibold text-foreground sm:text-4xl">
              ចាប់ផ្តើមប្រើក្នុងបីជំហាន
            </h2>
            <p className="mt-4 text-base leading-8 text-muted-foreground">
              មិនត្រូវការកម្មវិធីបន្ថែម ឬកាតក្រដាសទៀតទេ។
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {steps.map(({ icon: Icon, number, title, description }) => (
              <article
                className="relative overflow-hidden rounded-lg bg-background p-7 ring-1 ring-foreground/8 transition-[box-shadow,transform] duration-150 hover:-translate-y-1 hover:shadow-[0_20px_50px_-28px_oklch(0.35_0.1_175/0.35)]"
                key={number}
              >
                <span className="absolute top-5 right-6 text-3xl font-semibold text-foreground/10">{number}</span>
                <span className="flex size-12 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
                  <Icon aria-hidden="true" className="size-6" strokeWidth={1.8} />
                </span>
                <h3 className="mt-6 text-xl font-semibold text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{description}</p>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-lg bg-foreground p-6 text-white shadow-[0_24px_70px_-30px_oklch(0.3_0.12_175/0.65)] sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="text-xl font-semibold">រួចរាល់ដើម្បីប្រមូលត្រាដំបូងរបស់អ្នកហើយឬនៅ?</p>
              <p className="mt-2 text-sm leading-6 text-accent/75">បង្កើតកាតដោយឥតគិតថ្លៃក្នុងពេលតែប៉ុន្មានវិនាទី។</p>
            </div>
            <Link
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-surface px-5 py-3 font-semibold text-foreground outline-none transition-[background-color,transform] duration-150 hover:bg-background focus-visible:ring-4 focus-visible:ring-white/30 active:scale-[0.96]"
              href="/register"
            >
              បង្កើតកាតឥឡូវនេះ
              <ArrowRight aria-hidden="true" className="size-5" strokeWidth={2} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
