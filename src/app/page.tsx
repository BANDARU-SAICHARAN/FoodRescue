
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Heart,
  Leaf,
  MapPin,
  Menu,
  Recycle,
  ShieldCheck,
  Sparkles,
  Truck,
  Utensils,
  Users,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "AI-powered food matching",
    description:
      "Intelligently connect surplus food with nearby organizations that need it most.",
    tag: "SMART MATCHING",
  },
  {
    icon: MapPin,
    title: "Location-based discovery",
    description:
      "Discover available food donations around you and coordinate convenient pickups.",
    tag: "GEOLOCATION",
  },
  {
    icon: Clock3,
    title: "Real-time availability",
    description:
      "Track food availability, pickup deadlines and donation requests in one place.",
    tag: "LIVE TRACKING",
  },
  {
    icon: ShieldCheck,
    title: "Trusted organizations",
    description:
      "Build a reliable food donation network connecting donors, NGOs and volunteers.",
    tag: "TRUST & SAFETY",
  },
];

const steps = [
  {
    number: "01",
    title: "List surplus food",
    description:
      "Restaurants, hotels and businesses list their extra food in just a few clicks.",
    icon: Utensils,
  },
  {
    number: "02",
    title: "AI finds a match",
    description:
      "Our intelligent matching system helps connect food with nearby NGOs.",
    icon: Sparkles,
  },
  {
    number: "03",
    title: "Coordinate pickup",
    description:
      "NGOs request available food and coordinate collection with donors.",
    icon: Truck,
  },
  {
    number: "04",
    title: "Create real impact",
    description:
      "Surplus food reaches people who need it instead of going to waste.",
    icon: Heart,
  },
];

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-black shadow-lg shadow-emerald-500/20">
        <Recycle size={23} strokeWidth={2.5} />
      </div>
      <span className="text-xl font-bold tracking-tight text-white">
        FoodRescue<span className="text-emerald-400">.</span>AI
      </span>
    </Link>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-xs font-semibold tracking-widest text-emerald-400">
      <span className="h-2 w-2 rounded-full bg-emerald-400" />
      {children}
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080D0B] text-white">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#080D0B]/90 backdrop-blur-xl">
        <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-6 lg:px-10">
          <Logo />

          <div className="hidden items-center gap-9 text-sm text-gray-400 md:flex">
            <Link href="#features" className="transition hover:text-white">
              Features
            </Link>
            <Link href="#how-it-works" className="transition hover:text-white">
              How it works
            </Link>
            <Link href="#impact" className="transition hover:text-white">
              Our impact
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/sign-in"
              className="hidden px-4 py-2.5 text-sm font-medium text-gray-300 transition hover:text-white sm:block"
            >
              Log in
            </Link>

            <Link
              href="/sign-up"
              className="group flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-3 text-sm font-bold text-black transition hover:bg-emerald-400"
            >
              Get started
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[850px] -translate-x-1/2 rounded-full bg-emerald-500/[0.09] blur-[140px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2 lg:px-10 lg:py-32">
          <div>
            <SectionLabel>TECHNOLOGY FOR A BETTER TOMORROW</SectionLabel>

            <h1 className="max-w-2xl text-5xl font-bold leading-[1.12] tracking-tight sm:text-6xl lg:text-[68px]">
              Good food.
              <br />
              <span className="text-emerald-400">Zero waste.</span>
              <br />
              Greater impact.
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-gray-400">
              Transform surplus food into meaningful change. FoodRescue AI
              connects food donors, NGOs and volunteers through intelligent
              food redistribution.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/sign-up"
                className="flex items-center gap-3 rounded-lg bg-emerald-500 px-7 py-4 font-bold text-black transition hover:-translate-y-1 hover:bg-emerald-400"
              >
                Start rescuing food
                <ArrowRight size={19} />
              </Link>

              <Link
                href="#how-it-works"
                className="flex items-center gap-2 rounded-lg border border-white/15 px-7 py-4 font-semibold text-white transition hover:border-emerald-400/50 hover:bg-white/5"
              >
                Explore platform
                <ChevronRight size={18} />
              </Link>
            </div>

            <div className="mt-10 flex items-center gap-4 text-sm text-gray-500">
              <div className="flex -space-x-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#080D0B] bg-emerald-700">
                  <Users size={16} />
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#080D0B] bg-teal-800">
                  <Heart size={16} />
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#080D0B] bg-green-900">
                  <Leaf size={16} />
                </div>
              </div>
              <span>Built for donors, NGOs and communities</span>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="relative mx-auto w-full max-w-[520px]">
            <div className="absolute -inset-6 rounded-[40px] bg-emerald-500/10 blur-3xl" />

            <div className="relative rounded-3xl border border-white/10 bg-[#111A16] p-5 shadow-2xl sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-sm font-semibold text-white">
                    Rescue overview
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Food redistribution platform
                  </p>
                </div>
                <span className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Live preview
                </span>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/[0.07] bg-[#17231C] p-4">
                  <Leaf className="text-emerald-400" size={22} />
                  <p className="mt-5 text-3xl font-bold">2.4k</p>
                  <p className="mt-1 text-xs text-gray-500">
                    Meals rescued*
                  </p>
                </div>

                <div className="rounded-2xl border border-white/[0.07] bg-[#17231C] p-4">
                  <Users className="text-emerald-400" size={22} />
                  <p className="mt-5 text-3xl font-bold">120+</p>
                  <p className="mt-1 text-xs text-gray-500">
                    Community partners*
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-white/[0.07] bg-[#17231C] p-5">
                <div className="flex items-center justify-between">
                  <p className="font-semibold">Donation activity</p>
                  <span className="text-xs text-emerald-400">
                    Platform preview
                  </span>
                </div>

                <div className="mt-6 flex h-36 items-end gap-3">
                  {[40, 65, 48, 80, 57, 92, 70, 100, 75, 90, 65, 85].map(
                    (height, index) => (
                      <div
                        key={index}
                        className="flex-1 rounded-t-md bg-gradient-to-t from-emerald-700 to-emerald-400 opacity-90 transition hover:opacity-100"
                        style={{ height: `${height}%` }}
                      />
                    )
                  )}
                </div>

                <div className="mt-3 flex justify-between text-[10px] text-gray-500">
                  <span>Week 01</span>
                  <span>Week 02</span>
                  <span>Week 03</span>
                  <span>Week 04</span>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-3 rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.07] p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                  <Zap size={21} />
                </div>
                <div>
                  <p className="text-sm font-semibold">
                    AI matching engine
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    Helping connect surplus food to local needs
                  </p>
                </div>
                <ArrowUpRight className="ml-auto text-emerald-400" size={20} />
              </div>
            </div>

            <p className="mt-3 text-center text-[10px] text-gray-600">
              *Illustrative preview figures, not live platform metrics.
            </p>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-y border-white/[0.07] bg-white/[0.015]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-8 px-6 py-7 text-sm text-gray-500 sm:justify-between lg:px-10">
          <span>Connecting communities through technology</span>
          <span className="flex items-center gap-2">
            <ShieldCheck size={17} className="text-emerald-400" />
            Trusted connections
          </span>
          <span className="flex items-center gap-2">
            <Sparkles size={17} className="text-emerald-400" />
            Intelligent matching
          </span>
          <span className="flex items-center gap-2">
            <Recycle size={17} className="text-emerald-400" />
            Sustainable future
          </span>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
        <div className="max-w-2xl">
          <SectionLabel>WHY FOODRESCUE AI</SectionLabel>
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Technology that turns
            <span className="text-emerald-400"> surplus into impact.</span>
          </h2>
          <p className="mt-5 leading-8 text-gray-400">
            One connected platform to make food redistribution smarter,
            faster and more accessible.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group rounded-2xl border border-white/[0.08] bg-[#101713] p-7 transition duration-300 hover:-translate-y-2 hover:border-emerald-500/40 hover:bg-[#142019]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 transition group-hover:bg-emerald-500 group-hover:text-black">
                  <Icon size={23} />
                </div>
                <p className="mt-7 text-[10px] font-bold tracking-[0.2em] text-emerald-400">
                  {feature.tag}
                </p>
                <h3 className="mt-3 text-xl font-semibold">
                  {feature.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-gray-400">
                  {feature.description}
                </p>
                <ArrowUpRight
                  className="mt-6 text-gray-600 transition group-hover:text-emerald-400"
                  size={20}
                />
              </div>
            );
          })}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="border-y border-white/[0.07] bg-[#0D1410] py-28"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <SectionLabel>THE PROCESS</SectionLabel>
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Four steps. One
              <span className="text-emerald-400"> bigger mission.</span>
            </h2>
            <p className="mt-5 leading-8 text-gray-400">
              A simple process that helps surplus food reach the people
              who need it.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="relative rounded-2xl border border-white/[0.08] bg-[#111A16] p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold text-emerald-500/40">
                      {step.number}
                    </span>
                    <Icon className="text-emerald-400" size={26} />
                  </div>
                  <h3 className="mt-9 text-xl font-semibold">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-gray-400">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* IMPACT */}
      <section id="impact" className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
        <div className="relative overflow-hidden rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-[#123D29] via-[#0D2418] to-[#0B120E] p-9 sm:p-16">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-emerald-400/10 blur-[90px]" />

          <div className="relative grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionLabel>OUR SHARED MISSION</SectionLabel>
              <h2 className="text-4xl font-bold leading-tight sm:text-5xl">
                Every meal matters.
                <br />
                Every action counts.
              </h2>
              <p className="mt-6 max-w-lg leading-8 text-gray-300">
                Food waste is a challenge we can solve together. Join a
                connected community that makes surplus food more accessible
                to those who need it.
              </p>
              <Link
                href="/sign-up"
                className="mt-8 inline-flex items-center gap-3 rounded-lg bg-emerald-400 px-7 py-4 font-bold text-black transition hover:bg-emerald-300"
              >
                Become a part of it
                <ArrowRight size={19} />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "01", label: "Food donors", icon: Utensils },
                { value: "02", label: "NGO partners", icon: Heart },
                { value: "03", label: "Volunteers", icon: Truck },
                { value: "04", label: "Communities", icon: Users },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.value}
                    className="rounded-2xl border border-white/10 bg-black/20 p-6 backdrop-blur"
                  >
                    <Icon className="text-emerald-300" size={25} />
                    <p className="mt-7 text-3xl font-bold">{item.value}</p>
                    <p className="mt-2 text-sm text-gray-300">
                      {item.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-28">
        <div className="mx-auto max-w-4xl text-center">
          <SectionLabel>MAKE THE FIRST MOVE</SectionLabel>
          <h2 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Don't let good food
            <span className="text-emerald-400"> go to waste.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-8 text-gray-400">
            Join FoodRescue AI and become part of a smarter, more sustainable
            food ecosystem.
          </p>
          <Link
            href="/sign-up"
            className="mt-9 inline-flex items-center gap-3 rounded-lg bg-emerald-500 px-8 py-4 font-bold text-black transition hover:-translate-y-1 hover:bg-emerald-400"
          >
            Get started for free
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.08] bg-[#060A08]">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-10">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-7 text-gray-500">
              Intelligent food redistribution for a more sustainable
              tomorrow.
            </p>
          </div>

          <div>
            <h4 className="font-semibold">Platform</h4>
            <div className="mt-5 flex flex-col gap-4 text-sm text-gray-500">
              <Link href="#features" className="hover:text-emerald-400">
                Features
              </Link>
              <Link href="#how-it-works" className="hover:text-emerald-400">
                How it works
              </Link>
              <Link href="/sign-up" className="hover:text-emerald-400">
                Join platform
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold">Get involved</h4>
            <div className="mt-5 flex flex-col gap-4 text-sm text-gray-500">
              <Link href="/sign-up" className="hover:text-emerald-400">
                Become a donor
              </Link>
              <Link href="/sign-up" className="hover:text-emerald-400">
                Join as NGO
              </Link>
              <Link href="/sign-up" className="hover:text-emerald-400">
                Volunteer
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold">Account</h4>
            <div className="mt-5 flex flex-col gap-4 text-sm text-gray-500">
              <Link href="/sign-in" className="hover:text-emerald-400">
                Log in
              </Link>
              <Link href="/sign-up" className="hover:text-emerald-400">
                Create account
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/[0.07]">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-6 py-6 text-xs text-gray-600 sm:flex-row lg:px-10">
            <p>© 2026 FoodRescue AI. All rights reserved.</p>
            <p>Built for a world with less food waste.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
