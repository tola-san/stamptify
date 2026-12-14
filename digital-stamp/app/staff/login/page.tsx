import type { Metadata } from "next";
import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { ShieldCheck } from "lucide-react";

import { StaffLoginForm } from "@/components/staff/staff-login-form";

export const metadata: Metadata = {
  title: "ចូលគណនីបុគ្គលិក | Stampme",
  description: "ការចូលប្រើប្រកបដោយសុវត្ថិភាពសម្រាប់បុគ្គលិក។",
};

export default function StaffLoginPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div aria-hidden="true" className="absolute -top-40 -right-32 size-[30rem] rounded-lg bg-accent/50 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-52 -left-40 size-[32rem] rounded-lg bg-accent/75 blur-3xl" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-5 py-6 sm:px-8 lg:px-10">
        <header className="flex items-center justify-between">
          <Link className="group flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-4 focus-visible:ring-primary/15" href="/">
            <BrandLogo />
          </Link>
          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <ShieldCheck aria-hidden="true" className="size-4 text-foreground" />
            ផ្នែកបុគ្គលិក
          </div>
        </header>

        <div className="grid flex-1 items-center gap-12 py-12 lg:grid-cols-[1fr_29rem] lg:gap-20 lg:py-16">
          <section className="mx-auto max-w-xl lg:mx-0">
            <p className="text-sm font-semibold tracking-wide text-foreground uppercase">ការគ្រប់គ្រងហាង</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-[-0.035em] text-balance sm:text-5xl lg:text-6xl lg:leading-[1.05]">
              សូមស្វាគមន៍មកកាន់ហាងរបស់អ្នកវិញ។
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-8 text-muted-foreground">
              ចូលគណនីដើម្បីគ្រប់គ្រងកម្មវិធីសមាជិក និងបម្រើអតិថិជនដែលត្រឡប់មកវិញ។
            </p>
          </section>

          <section aria-label="ការចូលគណនីបុគ្គលិក"><StaffLoginForm /></section>
        </div>
      </div>
    </main>
  );
}
