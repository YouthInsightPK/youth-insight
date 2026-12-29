"use client";

import { useActionState } from "react";
import { CheckCircle2 } from "lucide-react";
import { updateProfile, type ProfileUpdateResult } from "../actions";
import { AREA_OF_INTEREST_OPTIONS, type Profile } from "@/lib/types";

export function ProfileForm({ profile }: { profile: Profile }) {
  const [state, action, pending] = useActionState<ProfileUpdateResult | null, FormData>(
    updateProfile,
    null,
  );

  return (
    <form action={action} className="card space-y-5 p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <F label="Full name" name="full_name" defaultValue={profile.full_name} required />
        <F label="WhatsApp number" name="whatsapp" defaultValue={profile.whatsapp} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <S label="Gender" name="gender" defaultValue={profile.gender} options={["Male", "Female"]} />
        <S label="City" name="city" defaultValue={profile.city} options={["Islamabad", "Rawalpindi"]} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <F label="University / college" name="university" defaultValue={profile.university} />
        <F label="Degree program & semester" name="degree_program" defaultValue={profile.degree_program} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <S
          label="Resident type"
          name="resident_type"
          defaultValue={profile.resident_type}
          options={[["hostelite", "Hostelite"], ["day_scholar", "Day scholar"]]}
        />
        <S
          label="Area of interest"
          name="area_of_interest"
          defaultValue={profile.area_of_interest}
          options={[...AREA_OF_INTEREST_OPTIONS]}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <F label="Skills" name="skills" defaultValue={profile.skills} placeholder="design, writing…" />
        <F label="Hours available / week" name="hours_available" defaultValue={profile.hours_available} />
      </div>
      <F label="Photo URL (for your portal)" name="photo_url" defaultValue={profile.photo_url} placeholder="https://…" />

      {state?.ok && (
        <p className="flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
          <CheckCircle2 className="h-4 w-4" /> Your profile has been updated.
        </p>
      )}
      {state && !state.ok && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p>
      )}

      <button type="submit" disabled={pending} className="btn-accent">
        {pending ? "Saving…" : "Save changes"}
      </button>
    </form>
  );
}

function F({
  label,
  name,
  defaultValue,
  required,
  placeholder,
}: {
  label: string;
  name: string;
  defaultValue?: string | null;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="label">
        {label}
      </label>
      <input
        id={name}
        name={name}
        required={required}
        placeholder={placeholder}
        defaultValue={defaultValue ?? ""}
        className="input"
      />
    </div>
  );
}

function S({
  label,
  name,
  defaultValue,
  options,
}: {
  label: string;
  name: string;
  defaultValue?: string | null;
  options: (string | [string, string])[];
}) {
  return (
    <div>
      <label htmlFor={name} className="label">
        {label}
      </label>
      <select id={name} name={name} defaultValue={defaultValue ?? ""} className="input">
        <option value="">Select…</option>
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
