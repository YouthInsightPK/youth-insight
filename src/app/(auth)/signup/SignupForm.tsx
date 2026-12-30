"use client";

import { useActionState, useRef, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Clock, Copy, Mail, ShieldCheck } from "lucide-react";
import {
  registerUser,
  verifyCode,
  type RegisterResult,
  type VerifyResult,
} from "../actions";
import {
  AREA_OF_INTEREST_OPTIONS,
  MEMBERSHIP_ROLE_LABELS,
  type MembershipRole,
} from "@/lib/types";

const ROLES: { value: MembershipRole; desc: string }[] = [
  { value: "volunteer", desc: "Start here - get involved in activities and study circles." },
  { value: "member", desc: "An active, committed participant of Youth Insight." },
  { value: "associate", desc: "Existing Associate member." },
  { value: "provisional", desc: "Existing Provisional Member." },
  { value: "executive", desc: "Existing Executive Member." },
];

const STEP_LABELS = ["Role", "Account", "About you", "Finish"];

export function SignupForm() {
  const [role, setRole] = useState<MembershipRole>("volunteer");
  const [step, setStep] = useState(1);
  const formRef = useRef<HTMLFormElement>(null);
  const [regState, registerAction, registering] = useActionState<
    RegisterResult | null,
    FormData
  >(registerUser, null);

  // When registration succeeds we move to the code step - unless the account
  // is already active (SuperAdmin), in which case go straight to success.
  if (regState?.ok) {
    if (regState.autoActive) {
      return <SuccessStep status="approved" needsApproval={false} />;
    }
    return (
      <CodeStep
        email={regState.email}
        code={regState.code}
        emailed={regState.emailed}
      />
    );
  }

  // Validate only the fields of the step being left, so hidden steps never
  // block "Next" and we never try to focus a hidden invalid control.
  const validateStep = (n: number) => {
    const container = formRef.current?.querySelector(`[data-step="${n}"]`);
    if (!container) return true;
    const fields = container.querySelectorAll<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >("input, select, textarea");
    for (const f of fields) {
      if (!f.checkValidity()) {
        f.reportValidity();
        return false;
      }
    }
    return true;
  };
  const goNext = () => {
    if (validateStep(step)) setStep((s) => Math.min(4, s + 1));
  };
  const goBack = () => setStep((s) => Math.max(1, s - 1));

  // On final submit, if anything (possibly on an earlier step) is invalid,
  // jump to that step and show the message instead of a silent native error.
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const form = formRef.current;
    if (form && !form.checkValidity()) {
      e.preventDefault();
      const invalid = form.querySelector<HTMLElement>(":invalid");
      const stepEl = invalid?.closest("[data-step]");
      if (stepEl) setStep(Number(stepEl.getAttribute("data-step")));
      requestAnimationFrame(() =>
        (invalid as HTMLInputElement | null)?.reportValidity?.(),
      );
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-brand-700">Create your account</h1>
      <p className="mt-1.5 text-sm text-muted">
        A few quick steps. Every application is reviewed by our team before your
        account is activated.
      </p>

      {/* Progress */}
      <div className="mt-5">
        <div className="flex items-center justify-between text-xs font-medium text-muted">
          <span>Step {step} of 4</span>
          <span className="font-semibold text-brand-600">{STEP_LABELS[step - 1]}</span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-brand-100">
          <div
            className="h-full rounded-full bg-accent-500 transition-all duration-300"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>
      </div>

      <form ref={formRef} action={registerAction} onSubmit={handleSubmit} className="mt-6 space-y-5">
        <input type="hidden" name="role" value={role} />

        {/* Step 1: Role */}
        <div data-step={1} hidden={step !== 1} className="space-y-3">
          <span className="label">I want to sign up as</span>
          <div className="grid gap-2 sm:grid-cols-2">
            {ROLES.map((r) => (
              <button
                type="button"
                key={r.value}
                onClick={() => setRole(r.value)}
                className={`rounded-xl border p-3 text-left transition ${
                  role === r.value
                    ? "border-brand-500 bg-brand-50 ring-2 ring-brand-200"
                    : "border-brand-200 hover:border-brand-300"
                }`}
              >
                <span className="font-semibold text-ink">
                  {MEMBERSHIP_ROLE_LABELS[r.value]}
                </span>
                <span className="mt-1 block text-xs text-muted">{r.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Step 2: Account */}
        <div data-step={2} hidden={step !== 2} className="space-y-4">
          <Grid>
            <Field label="Full name" name="full_name" required placeholder="e.g. Ali Hassan" />
            <Field label="WhatsApp number" name="whatsapp" required placeholder="+92 3XX XXXXXXX" />
          </Grid>
          <Grid>
            <Field label="Email" name="email" type="email" required placeholder="you@example.com" />
            <Field label="Password" name="password" type="password" required placeholder="At least 6 characters" />
          </Grid>
        </div>

        {/* Step 3: About you */}
        <div data-step={3} hidden={step !== 3} className="space-y-4">
          <Grid>
            <Select label="Gender" name="gender" required options={["Male", "Female"]} />
            <Select label="City" name="city" required options={["Islamabad", "Rawalpindi"]} />
          </Grid>
          <Grid>
            <Field label="University / college" name="university" required placeholder="e.g. NUST" />
            <Field label="Degree program & semester" name="degree_program" required placeholder="e.g. BS CS, 4th" />
          </Grid>
          <Grid>
            <Select label="Resident type" name="resident_type" required options={[["hostelite", "Hostelite"], ["day_scholar", "Day scholar"]]} />
            <Select label="Area of interest" name="area_of_interest" required options={[...AREA_OF_INTEREST_OPTIONS]} />
          </Grid>
          <div>
            <label htmlFor="motivation" className="label">
              Why do you want to join? <span className="text-accent-500">*</span>
            </label>
            <textarea id="motivation" name="motivation" required rows={3} className="input resize-y" placeholder="A few lines about your motivation…" />
          </div>
        </div>

        {/* Step 4: Finish */}
        <div data-step={4} hidden={step !== 4} className="space-y-4">
          <p className="text-xs text-muted">
            Optional - helps us place you better. You can skip these.
          </p>
          <Grid>
            <Field label="Skills" name="skills" placeholder="design, video editing, writing…" />
            <Field label="Hours available / week" name="hours_available" placeholder="e.g. 4-6" />
          </Grid>
          <Grid>
            <Field label="Previous volunteering experience" name="prev_experience" placeholder="Optional" />
            <Field label="How did you hear about YI?" name="how_heard" placeholder="Friend, Instagram…" />
          </Grid>
          <label className="flex items-start gap-3 rounded-xl bg-brand-50/60 p-4">
            <input type="checkbox" name="consent" required className="mt-0.5 h-4 w-4 accent-[var(--color-brand-500)]" />
            <span className="text-sm text-ink">
              I consent to be contacted by Youth Insight about my application and activities.
            </span>
          </label>
        </div>

        {regState && !regState.ok && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
            {regState.error}
          </p>
        )}

        {/* Navigation */}
        <div className="flex gap-3">
          {step > 1 && (
            <button type="button" onClick={goBack} className="btn-outline flex-1 justify-center">
              Back
            </button>
          )}
          {step < 4 ? (
            <button type="button" onClick={goNext} className="btn-accent flex-1 justify-center">
              Next
            </button>
          ) : (
            <button type="submit" disabled={registering} className="btn-accent flex-1 justify-center">
              {registering ? "Creating…" : "Create account"}
            </button>
          )}
        </div>

        <p className="text-center text-sm text-muted">
          Already a member?{" "}
          <Link href="/login" className="font-semibold text-brand-600 underline">
            Log in
          </Link>
        </p>
      </form>
    </div>
  );
}

// ---- Code verification step ------------------------------------------------

function CodeStep({
  email,
  code,
  emailed,
}: {
  email: string;
  code: string;
  emailed: boolean;
}) {
  const [state, action, pending] = useActionState<VerifyResult | null, FormData>(
    verifyCode,
    null,
  );
  const [copied, setCopied] = useState(false);

  if (state?.ok) {
    return <SuccessStep status={state.status} needsApproval={state.needsApproval} />;
  }

  return (
    <div>
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-500">
        {emailed ? <Mail className="h-6 w-6" /> : <ShieldCheck className="h-6 w-6" />}
      </div>
      <h1 className="mt-4 text-2xl font-bold text-brand-700">Confirm your registration</h1>
      {emailed ? (
        <p className="mt-1.5 text-sm text-muted">
          We&apos;ve emailed a 6-character code to{" "}
          <strong className="text-ink">{email}</strong>. Enter it below to complete
          your registration.
        </p>
      ) : (
        <p className="mt-1.5 text-sm text-muted">
          Every registrant receives a code to complete registration. Enter it below.
        </p>
      )}

      {emailed ? (
        <div className="mt-5 rounded-xl border border-brand-100 bg-brand-50/50 p-4">
          <p className="text-sm text-ink">
            Can&apos;t find it? Check your spam or promotions folder — it can take a
            minute to arrive.
          </p>
        </div>
      ) : (
        <div className="mt-5 rounded-xl border border-dashed border-brand-300 bg-brand-50/60 p-4">
          <p className="text-xs font-medium uppercase tracking-wider text-muted">
            Your registration code
          </p>
          <div className="mt-1 flex items-center justify-between gap-3">
            <code className="text-xl font-bold tracking-widest text-brand-700">
              {code}
            </code>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(code);
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }}
              className="btn-ghost px-3 py-1.5 text-xs"
            >
              <Copy className="h-3.5 w-3.5" /> {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <p className="mt-2 text-xs text-muted">
            Email delivery isn&apos;t configured yet, so your code is shown here to
            complete sign-up.
          </p>
        </div>
      )}

      <form action={action} className="mt-5 space-y-4">
        <input type="hidden" name="email" value={email} />
        <div>
          <label htmlFor="code" className="label">
            Enter your code
          </label>
          <input id="code" name="code" required className="input text-center text-lg tracking-widest uppercase" placeholder="YI-XXXXXX" defaultValue="" />
        </div>
        {state && !state.ok && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p>
        )}
        <button type="submit" disabled={pending} className="btn-accent w-full">
          {pending ? "Verifying…" : "Complete registration"}
        </button>
      </form>
    </div>
  );
}

function SuccessStep({
  status,
  needsApproval,
}: {
  status: string;
  needsApproval: boolean;
}) {
  const approved = status === "approved" && !needsApproval;
  return (
    <div className="text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-500">
        {approved ? <CheckCircle2 className="h-9 w-9" /> : <Clock className="h-9 w-9 text-amber-500" />}
      </div>
      <h1 className="mt-5 text-2xl font-bold text-brand-700">
        {approved ? "🎉 Congratulations!" : "Registration received"}
      </h1>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted">
        {approved ? (
          <>
            Your registration is complete and your account is active. Welcome to the
            Youth Insight family - you can log in and access your portal now.
          </>
        ) : (
          <>
            Thank you! Your application has been received. Our team will review it
            and activate your account. You&apos;ll be able to log in and access your
            portal once it is approved.
          </>
        )}
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Link href="/login" className="btn-accent">
          Go to login
        </Link>
        <Link href="/" className="btn-outline">
          Back to home
        </Link>
      </div>
    </div>
  );
}

// ---- Small field helpers ---------------------------------------------------

function Grid({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-4 sm:grid-cols-2">{children}</div>;
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="label">
        {label} {required && <span className="text-accent-500">*</span>}
      </label>
      <input id={name} name={name} type={type} required={required} placeholder={placeholder} className="input" />
    </div>
  );
}

function Select({
  label,
  name,
  required,
  options,
}: {
  label: string;
  name: string;
  required?: boolean;
  options: (string | [string, string])[];
}) {
  return (
    <div>
      <label htmlFor={name} className="label">
        {label} {required && <span className="text-accent-500">*</span>}
      </label>
      <select id={name} name={name} required={required} defaultValue="" className="input">
        <option value="" disabled>
          Select…
        </option>
        {options.map((o) => {
          const [val, text] = Array.isArray(o) ? o : [o, o];
          return (
            <option key={val} value={val}>
              {text}
            </option>
          );
        })}
      </select>
    </div>
  );
}
