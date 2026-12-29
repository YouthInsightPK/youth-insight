import { LogOut } from "lucide-react";
import { logout } from "@/app/portal/actions";

export function LogoutButton({ className }: { className?: string }) {
  return (
    <form action={logout}>
      <button type="submit" className={className ?? "btn-ghost text-sm"}>
        <LogOut className="h-4 w-4" /> Sign out
      </button>
    </form>
  );
}
