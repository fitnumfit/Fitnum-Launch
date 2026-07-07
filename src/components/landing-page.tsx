"use client";

import { FormEvent, useMemo, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  ArrowDown,
  Brain,
  Check,
  ChevronRight,
  CircleDot,
  Dna,
  HeartPulse,
  LineChart,
  Lock,
  Mail,
  Moon,
  Network,
  Phone,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingDown,
  TrendingUp,
  User,
  Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
};

const lifeReasons = [
  ["Breakup", "I wanted to rebuild myself.", HeartPulse],
  ["Rejection", "I wanted confidence.", Target],
  ["Career Stress", "I lost balance.", LineChart],
  ["Burnout", "I forgot to take care of myself.", Moon],
  ["Weight Gain", "I wanted my health back.", Activity],
  ["Better Lifestyle", "I wanted to live longer.", ShieldCheck],
];

const problemSignals = [
  ["Sleep debt", "5h 12m", "quietly declining", Moon, "from-white/10 to-white/[0.02]"],
  ["Stress load", "High", "building up", Brain, "from-red-400/16 to-white/[0.02]"],
  ["Blood sugar", "132", "needs attention", Activity, "from-accent/16 to-white/[0.02]"],
  ["Confidence", "Low", "recoverable", Target, "from-white/10 to-accent/[0.06]"],
];

const workflow = [
  "Daily Check-in",
  "Understand your lifestyle",
  "Track nutrition",
  "Analyze activity",
  "Monitor recovery",
  "Review health reports",
  "Personalized AI insights",
  "Healthier habits over time",
];

const modules = [
  "Nutrition",
  "Workout",
  "Sleep",
  "Stress",
  "Mental Wellbeing",
  "Blood Reports",
  "Body Composition",
  "Hair",
  "Skin",
  "Hormones",
  "Recovery",
  "Wearables",
  "Supplements",
  "Doctor Network",
  "Community",
  "AI Coach",
];

const roadmap = [
  ["2026", "AI Coach"],
  ["2027", "Blood Report Intelligence"],
  ["2028", "Body Scan, Hair Analysis, Skin Analysis"],
  ["2029", "Health Score, Longevity Engine"],
  ["2030", "India's Health Operating System"],
];

type FormState = "idle" | "loading" | "success" | "error";

export function LandingPage() {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.35], [0, -80]);
  const [formState, setFormState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  async function submitWaitlist(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormState("loading");
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(data.message ?? "Unable to join the waitlist.");
      }

      setFormState("success");
      setMessage(data.message ?? "You're on the founding community list.");
      form.reset();
    } catch (error) {
      setFormState("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    }
  }

  const currentYear = useMemo(() => new Date().getFullYear(), []);

  return (
    <main className="overflow-hidden bg-background text-white">
      <Nav />
      <section className="relative min-h-screen px-5 pt-28 sm:px-8 lg:px-10">
        <div className="grid-fade absolute inset-0 opacity-60" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 pb-20 lg:grid-cols-[0.92fr_1.08fr]">
          <motion.div
            className="max-w-3xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-border bg-white/[0.04] px-3 py-2 text-sm text-muted">
              <Sparkles className="h-4 w-4 text-accent" />
              AI Health Technology for India
            </div>
            <h1 className="font-heading text-5xl font-semibold leading-[1.02] tracking-normal text-balance sm:text-6xl lg:text-7xl">
              Know Your Numbers.
              <span className="block text-white/72">Own Your Health.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-muted sm:text-xl">
              An AI-powered health platform helping you understand your body,
              improve your habits, and build a healthier life through science,
              data, and personalized guidance.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#waitlist">
                <Button className="w-full sm:w-auto">
                  Join Waitlist
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </a>
              <a href="#vision">
                <Button variant="secondary" className="w-full sm:w-auto">
                  Explore Vision
                  <ArrowDown className="h-4 w-4" />
                </Button>
              </a>
            </div>
          </motion.div>
          <motion.div style={{ y: heroY }}>
            <HealthInterface />
          </motion.div>
        </div>
      </section>

      <Section id="problem" eyebrow="Preventive health">
        <div className="grid gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
          <motion.div {...fadeUp}>
            <h2 className="font-heading text-4xl font-semibold leading-tight text-balance sm:text-5xl">
              Health doesn&apos;t break overnight.
              <span className="block text-white/58">It changes silently.</span>
            </h2>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-muted">
              Most people only start caring about their health after something
              goes wrong. Weight gain. Hair loss. Poor sleep. Stress. Diabetes.
              Burnout. High blood pressure. Anxiety. Low confidence.
            </p>
            <p className="mt-6 max-w-2xl text-xl leading-8 text-white">
              FitNum helps people understand their body before small problems
              become bigger ones.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {["Notice", "Understand", "Improve"].map((step, index) => (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ delay: 0.12 + index * 0.08, duration: 0.55 }}
                  className="rounded-lg border border-border bg-white/[0.035] px-4 py-3"
                >
                  <div className="text-xs uppercase tracking-[0.18em] text-accent/80">
                    0{index + 1}
                  </div>
                  <div className="mt-2 font-heading text-lg text-white">{step}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
          <ProblemSignalVisual />
        </div>
      </Section>

      <Section eyebrow="Life happens">
        <motion.div {...fadeUp} className="max-w-3xl">
          <h2 className="font-heading text-4xl font-semibold leading-tight sm:text-5xl">
            Every transformation starts somewhere.
          </h2>
        </motion.div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {lifeReasons.map(([title, quote, Icon], index) => (
            <motion.article
              key={title as string}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: index * 0.04 }}
              className="group rounded-lg border border-border bg-white/[0.035] p-6 shadow-panel transition hover:-translate-y-1 hover:border-accent/35 hover:bg-white/[0.055]"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-black/40 text-accent">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-6 font-heading text-xl font-medium">
                {title as string}
              </h3>
              <p className="mt-3 text-muted">&quot;{quote as string}&quot;</p>
            </motion.article>
          ))}
        </div>
        <motion.p
          {...fadeUp}
          className="mt-10 max-w-xl text-2xl font-medium leading-snug text-white/85"
        >
          Whatever your reason, we&apos;re here to help.
        </motion.p>
      </Section>

      <Section id="vision" eyebrow="AI health platform">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <motion.div {...fadeUp}>
            <h2 className="font-heading text-4xl font-semibold leading-tight sm:text-5xl">
              Meet your AI Health Copilot.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
              FitNum connects the signals that shape daily health and turns them
              into practical, compassionate guidance.
            </p>
            <div className="mt-7 rounded-lg border border-border bg-white/[0.035] p-5 text-sm leading-6 text-muted">
              The AI supports users. It does not diagnose disease or replace
              healthcare professionals.
            </div>
          </motion.div>
          <motion.div
            {...fadeUp}
            className="rounded-lg border border-border bg-surface/70 p-4 shadow-panel backdrop-blur"
          >
            <div className="grid gap-3 sm:grid-cols-2">
              {workflow.map((item, index) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-lg border border-border bg-black/30 p-4"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/12 text-sm font-semibold text-accent">
                    {index + 1}
                  </span>
                  <span className="text-sm text-white/86">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </Section>

      <Section eyebrow="Everything connected">
        <motion.div {...fadeUp} className="max-w-3xl">
          <h2 className="font-heading text-4xl font-semibold leading-tight sm:text-5xl">
            One complete picture of health.
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted">
            Your body has numbers. Your mind has patterns. Your habits create
            your future. FitNum connects them into one living system.
          </p>
        </motion.div>
        <motion.div
          {...fadeUp}
          className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4"
        >
          {modules.map((module) => (
            <div
              key={module}
              className="rounded-lg border border-border bg-white/[0.03] px-4 py-4 text-sm text-white/82 transition hover:border-accent/30 hover:text-white"
            >
              <CircleDot className="mb-4 h-4 w-4 text-accent" />
              {module}
            </div>
          ))}
        </motion.div>
      </Section>

      <Section eyebrow="Future vision">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <motion.div {...fadeUp}>
            <h2 className="font-heading text-4xl font-semibold leading-tight sm:text-5xl">
              Built for the next decade of preventive care.
            </h2>
          </motion.div>
          <div className="space-y-4">
            {roadmap.map(([year, milestone], index) => (
              <motion.div
                key={year}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: index * 0.05 }}
                className="grid gap-4 rounded-lg border border-border bg-white/[0.035] p-5 sm:grid-cols-[7rem_1fr]"
              >
                <span className="font-heading text-2xl font-semibold text-accent">
                  {year}
                </span>
                <span className="text-lg text-white/86">{milestone}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="waitlist" eyebrow="Founding community">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1fr] lg:items-start">
          <motion.div {...fadeUp}>
            <h2 className="font-heading text-4xl font-semibold leading-tight sm:text-5xl">
              Join the Founding Community.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
              Be among the first people helping shape the future of AI-powered
              health in India.
            </p>
          </motion.div>
          <motion.form
            {...fadeUp}
            onSubmit={submitWaitlist}
            className="rounded-lg border border-border bg-surface/80 p-5 shadow-panel sm:p-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2">
                <span className="text-sm text-muted">Name</span>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                  <Input name="name" required className="pl-10" placeholder="Your name" />
                </div>
              </label>
              <label className="space-y-2">
                <span className="text-sm text-muted">Email</span>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                  <Input
                    name="email"
                    type="email"
                    required
                    className="pl-10"
                    placeholder="you@example.com"
                  />
                </div>
              </label>
              <label className="space-y-2">
                <span className="text-sm text-muted">Phone</span>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                  <Input
                    name="phone"
                    type="tel"
                    required
                    className="pl-10"
                    placeholder="+91"
                  />
                </div>
              </label>
              <label className="space-y-2">
                <span className="text-sm text-muted">Primary Health Goal</span>
                <Select name="goal" required defaultValue="">
                  <option value="" disabled>
                    Select a goal
                  </option>
                  <option>Lose weight</option>
                  <option>Improve sleep</option>
                  <option>Build strength</option>
                  <option>Manage stress</option>
                  <option>Understand reports</option>
                  <option>Improve overall health</option>
                </Select>
              </label>
            </div>
            <Button
              type="submit"
              className="mt-6 w-full"
              disabled={formState === "loading"}
            >
              {formState === "loading" ? "Joining..." : "Join Waitlist"}
              {formState === "success" ? (
                <Check className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
            </Button>
            {message ? (
              <p
                className={`mt-4 text-sm ${
                  formState === "error" ? "text-red-300" : "text-accent"
                }`}
                role="status"
              >
                {message}
              </p>
            ) : null}
            <p className="mt-5 flex items-center gap-2 text-xs leading-5 text-muted">
              <Lock className="h-3.5 w-3.5" />
              Your details are used only for FitNum launch access and product
              research.
            </p>
          </motion.form>
        </div>
      </Section>

      <footer className="border-t border-border px-5 py-8 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <div>
            <div className="font-heading text-lg font-semibold text-white">FitNum</div>
            <p className="mt-2">Building India&apos;s AI-powered Health Operating System.</p>
          </div>
          <div className="flex flex-wrap gap-5">
            <a href="#vision" className="hover:text-white">Mission</a>
            <a href="mailto:hello@fitnum.fit" className="hover:text-white">Contact</a>
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Socials</a>
          </div>
          <p>Copyright {currentYear} FitNum.</p>
        </div>
      </footer>
    </main>
  );
}

function Nav() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-border bg-background/76 px-5 py-4 backdrop-blur-xl sm:px-8 lg:px-10">
      <nav className="mx-auto flex max-w-7xl items-center justify-between">
        <a href="#" className="flex items-center gap-3" aria-label="FitNum home">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-accent/35 bg-accent/10">
            <Dna className="h-5 w-5 text-accent" />
          </span>
          <span className="font-heading text-lg font-semibold">FitNum</span>
        </a>
        <div className="hidden items-center gap-7 text-sm text-muted md:flex">
          <a href="#problem" className="transition hover:text-white">Problem</a>
          <a href="#vision" className="transition hover:text-white">Vision</a>
          <a href="#waitlist" className="transition hover:text-white">Waitlist</a>
        </div>
        <a href="#waitlist">
          <Button size="sm">Join</Button>
        </a>
      </nav>
    </header>
  );
}

function Section({
  id,
  eyebrow,
  children,
}: {
  id?: string;
  eyebrow: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <motion.div
          {...fadeUp}
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-accent"
        >
          <span className="h-px w-8 bg-accent/70" />
          {eyebrow}
        </motion.div>
        {children}
      </div>
    </section>
  );
}

function HealthInterface() {
  const metrics = [
    ["Heart rate", "72 bpm", HeartPulse, "top-8 left-4"],
    ["Sleep", "7h 42m", Moon, "top-24 right-2"],
    ["Stress", "Low", Brain, "bottom-28 left-0"],
    ["Blood sugar", "94 mg/dL", Activity, "bottom-16 right-6"],
    ["Recovery", "86%", Zap, "top-1/2 left-6"],
  ];

  return (
    <div className="relative mx-auto aspect-[0.86] w-full max-w-[620px]">
      <div className="absolute inset-8 rounded-full border border-accent/10 bg-accent/5 blur-3xl" />
      <div className="absolute inset-0 rounded-[32px] border border-border bg-white/[0.025] p-4 shadow-panel backdrop-blur-xl sm:p-6">
        <div className="relative h-full overflow-hidden rounded-[24px] border border-border bg-[#080808]">
          <div className="grid-fade absolute inset-0 opacity-50" />
          <div className="absolute left-1/2 top-1/2 h-[72%] w-[42%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-gradient-to-b from-white/10 to-transparent shadow-glow" />
          <div className="absolute left-1/2 top-[18%] h-24 w-24 -translate-x-1/2 rounded-full border border-white/12 bg-black/60" />
          <div className="absolute left-1/2 top-[33%] h-[44%] w-[30%] -translate-x-1/2 rounded-t-full border border-white/12 bg-black/58" />
          <div className="absolute left-1/2 top-[42%] h-[28%] w-[52%] -translate-x-1/2 rounded-full border border-white/8" />
          <div className="absolute bottom-7 left-1/2 w-[72%] -translate-x-1/2 rounded-lg border border-accent/20 bg-accent/10 p-4">
            <div className="flex items-center gap-2 text-sm font-medium text-accent">
              <Sparkles className="h-4 w-4" />
              AI insight
            </div>
            <p className="mt-2 text-sm leading-6 text-white/82">
              Sleep improved and stress is trending down. Keep protein steady
              today.
            </p>
          </div>
          {metrics.map(([label, value, Icon, position], index) => (
            <motion.div
              key={label as string}
              className={`absolute ${position as string} w-40 rounded-lg border border-border bg-black/72 p-3 backdrop-blur-xl`}
              animate={{ y: [0, index % 2 ? -8 : 8, 0] }}
              transition={{
                duration: 5 + index,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div className="flex items-center gap-2 text-xs text-muted">
                <Icon className="h-3.5 w-3.5 text-accent" />
                {label as string}
              </div>
              <div className="mt-2 font-heading text-lg font-semibold">
                {value as string}
              </div>
            </motion.div>
          ))}
          <div className="absolute right-5 top-5 rounded-full border border-border bg-white/[0.04] px-3 py-1 text-xs text-muted">
            Live health graph
          </div>
          <Network className="absolute left-5 top-5 h-5 w-5 text-accent" />
        </div>
      </div>
    </div>
  );
}

function ProblemSignalVisual() {
  return (
    <motion.div
      {...fadeUp}
      transition={{ ...fadeUp.transition, delay: 0.12 }}
      className="relative min-h-[560px] overflow-hidden rounded-[28px] border border-border bg-[#090909] p-5 shadow-panel sm:p-6"
    >
      <motion.div
        className="absolute left-0 right-0 top-0 h-px bg-accent/70 shadow-glow"
        animate={{ y: [0, 520, 0], opacity: [0.2, 0.9, 0.2] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="grid-fade absolute inset-0 opacity-45" />
      <div className="absolute inset-x-8 top-16 h-56 rounded-full border border-accent/10 bg-accent/[0.035] blur-3xl" />

      <div className="relative flex items-center justify-between rounded-lg border border-border bg-white/[0.035] px-4 py-3">
        <div>
          <div className="text-xs uppercase tracking-[0.18em] text-muted">
            Silent drift monitor
          </div>
          <div className="mt-1 font-heading text-xl font-semibold text-white">
            Early signals detected
          </div>
        </div>
        <motion.div
          className="flex h-11 w-11 items-center justify-center rounded-full border border-accent/25 bg-accent/10 text-accent"
          animate={{ scale: [1, 1.08, 1], opacity: [0.75, 1, 0.75] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <AlertTriangle className="h-5 w-5" />
        </motion.div>
      </div>

      <div className="relative mt-5 grid gap-3 sm:grid-cols-2">
        {problemSignals.map(([label, value, note, Icon, gradient], index) => (
          <motion.div
            key={label as string}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            whileHover={{ y: -4, borderColor: "rgba(0,229,168,0.35)" }}
            transition={{ delay: index * 0.06, duration: 0.6 }}
            className={`rounded-lg border border-border bg-gradient-to-br ${gradient as string} p-4 backdrop-blur`}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm text-muted">
                <Icon className="h-4 w-4 text-accent" />
                {label as string}
              </div>
              {index % 2 === 0 ? (
                <TrendingDown className="h-4 w-4 text-red-300" />
              ) : (
                <TrendingUp className="h-4 w-4 text-accent" />
              )}
            </div>
            <div className="mt-5 font-heading text-3xl font-semibold text-white">
              {value as string}
            </div>
            <div className="mt-2 text-sm text-muted">{note as string}</div>
          </motion.div>
        ))}
      </div>

      <div className="relative mt-5 rounded-lg border border-border bg-black/40 p-5">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <div className="font-heading text-lg font-semibold">Pattern timeline</div>
            <div className="mt-1 text-sm text-muted">Small changes, seen earlier.</div>
          </div>
          <div className="rounded-full border border-accent/25 bg-accent/10 px-3 py-1 text-xs text-accent">
            AI watching
          </div>
        </div>
        <div className="relative h-32 overflow-hidden rounded-lg border border-border bg-white/[0.025]">
          <div className="absolute inset-0 grid grid-cols-6">
            {Array.from({ length: 6 }).map((_, index) => (
              <span key={index} className="border-r border-white/[0.04]" />
            ))}
          </div>
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 520 128"
            aria-hidden="true"
          >
            <motion.path
              d="M 0 78 C 70 68, 92 92, 138 82 S 210 28, 272 52 S 350 116, 420 76 S 486 46, 520 58"
              fill="none"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="2"
              strokeDasharray="8 8"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
            <motion.path
              d="M 0 94 C 64 88, 96 78, 144 72 S 214 66, 272 54 S 362 48, 420 39 S 486 34, 520 28"
              fill="none"
              stroke="#00E5A8"
              strokeWidth="3"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.7, delay: 0.25, ease: "easeInOut" }}
            />
          </svg>
          <motion.div
            className="absolute bottom-0 top-0 w-16 bg-gradient-to-r from-transparent via-accent/10 to-transparent"
            animate={{ x: [-80, 560] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "linear" }}
          />
        </div>
      </div>

      <motion.div
        className="relative mt-5 rounded-lg border border-accent/20 bg-accent/10 p-4"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        <div className="flex items-center gap-2 text-sm font-medium text-accent">
          <Sparkles className="h-4 w-4" />
          FitNum insight
        </div>
        <p className="mt-2 text-sm leading-6 text-white/82">
          Your health story is visible before it becomes urgent. Better data
          makes earlier action possible.
        </p>
      </motion.div>
    </motion.div>
  );
}
