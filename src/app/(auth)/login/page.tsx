import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAuth, isStaff } from "@/lib/auth";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Login" };

export default async function LoginPage() {
  const { userId, profile } = await getAuth();
  if (userId) redirect(isStaff(profile) ? "/admin" : "/portal");
  return <LoginForm />;
}
