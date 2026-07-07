"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  Check,
  ChevronRight,
  Lock,
  Mail,
  Phone,
  Sparkles,
  User,
  X,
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

type FormState = "idle" | "loading" | "success" | "error";
// umesh

export function WaitlistForm() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [formKey, setFormKey] = useState(0);

  const closeSuccessPopup = useCallback(() => {
    setShowSuccessPopup(false);
    setFormState("idle");
    setSuccessMessage("");
  }, []);

  useEffect(() => {
    if (!showSuccessPopup) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closeSuccessPopup();
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [showSuccessPopup, closeSuccessPopup]);

  async function submitWaitlist(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormState("loading");
    setErrorMessage("");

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

      form.reset();
      setFormKey((key) => key + 1);
      setSuccessMessage(
        data.message ?? "You're on the founding community list.",
      );
      setFormState("success");
      setShowSuccessPopup(true);
    } catch (error) {
      setFormState("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    }
  }

  return (
    <>
      <motion.form
        key={formKey}
        {...fadeUp}
        onSubmit={submitWaitlist}
        className="rounded-lg border border-border bg-surface/80 p-5 shadow-panel sm:p-7"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2">
            <span className="text-sm text-muted">Name</span>
            <div className="relative">
              <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <Input
                name="name"
                required
                className="pl-10"
                placeholder="Your name"
              />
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
            <Select name="goal" required defaultValue="" className="pl-10 bg-background/90" >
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

        <AnimatePresence>
          {formState === "error" && errorMessage ? (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mt-4 flex items-start gap-3 rounded-lg border border-red-400/30 bg-red-400/10 px-4 py-3"
              role="alert"
            >
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" />
              <p className="text-sm leading-6 text-red-200">{errorMessage}</p>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <Button
          type="submit"
          className="mt-6 w-full"
          disabled={formState === "loading"}
        >
          {formState === "loading" ? "Joining..." : "Join Waitlist"}
          <ChevronRight className="h-4 w-4" />
        </Button>

        <p className="mt-5 flex items-center gap-2 text-xs leading-5 text-muted">
          <Lock className="h-3.5 w-3.5" />
          Your details are used only for FitNum launch access and product
          research.
        </p>
      </motion.form>

      <AnimatePresence>
        {showSuccessPopup ? (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <button
              type="button"
              aria-label="Close success dialog"
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={closeSuccessPopup}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="waitlist-success-title"
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-md overflow-hidden rounded-2xl border border-accent/25 bg-[#0a0a0a] p-8 shadow-panel"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent" />
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/10 blur-3xl" />

              <button
                type="button"
                onClick={closeSuccessPopup}
                className="absolute right-4 top-4 rounded-full border border-border p-1.5 text-muted transition hover:border-accent/30 hover:text-white"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative flex flex-col items-center text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    delay: 0.1,
                    type: "spring",
                    stiffness: 260,
                    damping: 18,
                  }}
                  className="flex h-16 w-16 items-center justify-center rounded-full border border-accent/30 bg-accent/15 text-accent shadow-glow"
                >
                  <Check className="h-8 w-8" strokeWidth={2.5} />
                </motion.div>

                <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent">
                  <Sparkles className="h-3.5 w-3.5" />
                  Founding community
                </div>

                <h3
                  id="waitlist-success-title"
                  className="mt-5 font-heading text-2xl font-semibold text-white"
                >
                  You&apos;re on the list!
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted">
                  {successMessage}
                </p>
                <p className="mt-2 text-sm leading-7 text-white/70">
                  We&apos;ll reach out soon with early access updates.
                </p>

                <Button
                  type="button"
                  className="mt-8 w-full"
                  onClick={closeSuccessPopup}
                >
                  Got it
                </Button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
