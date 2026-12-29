import { getAuth } from "@/lib/auth";
import { ProfileForm } from "./ProfileForm";

export default async function ProfilePage() {
  const { profile } = await getAuth();

  if (!profile) {
    return (
      <div className="card p-8">
        <p className="prose-content">No profile found.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-brand-700">My Profile</h1>
        <p className="mt-1 text-sm text-muted">
          Keep your details up to date. Your role and membership status are managed
          by Youth Insight.
        </p>
      </div>
      <ProfileForm profile={profile} />
    </div>
  );
}
