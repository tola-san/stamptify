import { BrandMark } from "@/components/brand-logo";
import {
  ArrowUpRight, BatteryFull, Check, ChevronDown, Coffee, Gift,
  House, MoreHorizontal, QrCode, ScanLine, Send, Signal, Sparkles, Wifi, X,
} from "lucide-react";

export function HeroPhonePreview() {
  return (
    <div
      className="hero-preview relative mx-auto w-full min-w-0 max-w-md py-8 lg:py-10"
      role="img"
      aria-label="គំរូ Stampme ក្នុង iPhone ជា Telegram Mini App"
    >
      <div aria-hidden="true">
        <div className="pointer-events-none absolute inset-x-12 bottom-4 h-16 rounded-lg bg-primary/15 blur-2xl" />
        <div className="hero-float relative mx-auto w-full max-w-[20rem] rounded-[2.75rem] border border-[#85878b] bg-[#1c1c1e] p-2 shadow-[0_24px_60px_-20px_#134E4A55,inset_0_0_0_2px_#45474b]">
          <span className="absolute top-24 -left-[3px] h-5 w-[3px] rounded-l-sm bg-[#85878b]" />
          <span className="absolute top-36 -left-[3px] h-9 w-[3px] rounded-l-sm bg-[#85878b]" />
          <span className="absolute top-48 -left-[3px] h-9 w-[3px] rounded-l-sm bg-[#85878b]" />
          <span className="absolute top-40 -right-[3px] h-14 w-[3px] rounded-r-sm bg-[#85878b]" />
          <div className="relative overflow-hidden rounded-[2.25rem] bg-background ring-1 ring-black">
            <div className="relative flex h-12 items-center justify-between bg-surface px-6 text-[#1c1c1e]">
              <span className="text-xs font-semibold tabular-nums">9:41</span>
              <div className="absolute top-2.5 left-1/2 flex h-7 w-24 -translate-x-1/2 items-center justify-end rounded-full bg-[#101012] pr-2">
                <span className="size-2 rounded-full bg-[#172338] ring-1 ring-white/10" />
              </div>
              <div className="flex items-center gap-1.5">
                <Signal className="size-3" />
                <Wifi className="size-3" />
                <BatteryFull className="size-4" />
              </div>
            </div>

            <div className="flex items-center justify-between border-b border-border/70 bg-surface px-4 py-3">
              <X className="size-4 text-muted-foreground" />
              <div className="text-center">
                <p className="flex items-center justify-center gap-1 text-sm font-semibold">
                  <BrandMark className="size-5" /> Stampme <ChevronDown className="size-3" />
                </p>
                <p className="mt-0.5 text-[10px] text-muted-foreground">mini app</p>
              </div>
              <MoreHorizontal className="size-5 text-muted-foreground" />
            </div>

            <div className="space-y-4 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] text-muted-foreground">រីករាយថ្ងៃថ្មី ☀</p>
                  <p className="mt-1 text-base font-semibold">សួស្តី ដារ៉ា!</p>
                </div>
                <span className="flex size-10 items-center justify-center rounded-lg border border-border bg-surface">
                  <Coffee className="size-5 text-foreground" />
                </span>
              </div>

              <div className="rounded-lg bg-foreground p-4 text-white">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-medium tracking-widest text-accent uppercase">Stampme rewards</p>
                    <p className="mt-2 text-sm font-semibold">កាតកាហ្វេរបស់អ្នក</p>
                  </div>
                  <Coffee className="size-5 text-accent" />
                </div>
                <div className="mt-4 grid grid-cols-5 gap-2">
                  {Array.from({ length: 10 }, (_, index) => (
                    <span
                      key={index}
                      className={`flex aspect-square items-center justify-center rounded-lg ${
                        index < 6
                          ? "bg-accent text-foreground"
                          : "border border-white/20 bg-surface/5 text-white/30"
                      }`}
                    >
                      <Coffee className="size-4" strokeWidth={1.8} />
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex items-baseline justify-between">
                  <p className="text-xl font-semibold tabular-nums">6 <span className="text-xs font-normal text-accent">/ 10 ត្រា</span></p>
                  <span className="text-[10px] text-accent">នៅសល់ 4 ត្រា</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-lg bg-surface/15">
                  <div className="h-full w-3/5 rounded-lg bg-primary" />
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-lg border border-border bg-surface p-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent/50">
                  <Gift className="size-4" />
                </span>
                <div className="flex-1">
                  <p className="text-xs font-semibold">កាហ្វេឥតគិតថ្លៃមួយកែវ</p>
                  <p className="mt-1 text-[10px] text-muted-foreground">ប្រមូលឱ្យគ្រប់ 10 ត្រា</p>
                </div>
                <ArrowUpRight className="size-4 text-muted-foreground" />
              </div>

              <div className="flex items-center justify-center gap-2 rounded-lg bg-primary py-3 text-sm font-semibold text-primary-foreground">
                <QrCode className="size-4" />
                បង្ហាញ QR របស់ខ្ញុំ
              </div>
            </div>

            <div className="grid grid-cols-3 border-t border-border/70 bg-surface px-4 py-3 text-[10px]">
              <div className="flex flex-col items-center gap-1 text-foreground"><House className="size-4" />កាតរបស់ខ្ញុំ</div>
              <div className="flex flex-col items-center gap-1 text-muted-foreground"><Gift className="size-4" />រង្វាន់</div>
              <div className="flex flex-col items-center gap-1 text-muted-foreground"><QrCode className="size-4" />QR</div>
            </div>
            <div className="flex justify-center bg-surface pt-2 pb-3">
              <span className="h-1 w-24 rounded-full bg-[#1c1c1e]" />
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 hidden sm:block">
          <span className="hero-float absolute top-24 left-0 flex size-12 items-center justify-center rounded-lg border border-border bg-surface text-primary shadow-md">
            <Send className="size-6" />
          </span>
          <Sparkles className="hero-float hero-float-delayed absolute top-8 right-4 size-7 text-primary" strokeWidth={1.5} />
          <div className="hero-float hero-float-delayed absolute top-1/2 -left-3 rounded-lg border border-border bg-surface/95 p-3 text-center shadow-lg backdrop-blur-sm">
            <div className="relative mx-auto flex size-20 items-center justify-center overflow-hidden rounded-lg bg-background">
              <QrCode className="size-14 text-foreground" strokeWidth={1.5} />
              <span className="absolute top-0 left-0 size-4 rounded-tl-lg border-t-2 border-l-2 border-primary" />
              <span className="absolute top-0 right-0 size-4 rounded-tr-lg border-t-2 border-r-2 border-primary" />
              <span className="absolute bottom-0 left-0 size-4 rounded-bl-lg border-b-2 border-l-2 border-primary" />
              <span className="absolute right-0 bottom-0 size-4 rounded-br-lg border-r-2 border-b-2 border-primary" />
              <span className="hero-scan-line absolute top-3 inset-x-1 h-0.5 bg-primary shadow-[0_0_10px_#14B8A680]" />
            </div>
            <p className="mt-2.5 text-xs font-semibold">ស្កេន QR</p>
            <p className="mt-1 text-[10px] text-muted-foreground">ប្រមូលត្រាបានភ្លាមៗ</p>
          </div>
          <div className="hero-float absolute top-36 -right-2 flex items-center gap-2 rounded-lg border border-border bg-surface/95 px-3 py-2.5 shadow-md backdrop-blur-sm">
            <span className="flex size-8 items-center justify-center rounded-lg bg-accent/60"><ScanLine className="size-5" /></span>
            <span className="text-xs font-semibold">ស្កេន និងប្រមូលត្រា</span>
          </div>
          <div className="hero-float hero-float-delayed absolute right-0 bottom-3 flex items-center gap-2.5 rounded-lg border border-border bg-surface/95 px-4 py-3 shadow-lg backdrop-blur-sm">
            <span className="flex size-8 items-center justify-center rounded-lg bg-accent"><Check className="size-4" /></span>
            <div><p className="text-xs font-semibold">+1 ត្រា</p><p className="mt-0.5 text-[10px] text-muted-foreground">កាន់តែជិតរង្វាន់របស់អ្នក</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}
