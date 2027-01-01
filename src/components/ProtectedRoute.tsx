"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/AuthContext";
import { LcdLoader } from "@/components/ui/Lcd";
import { ADMIN_EMAILS } from "@/lib/firebase";

export default function ProtectedRoute({ children, requireAdmin = false }: { children: React.ReactNode, requireAdmin?: boolean }) {
  const { user, role, loading } = useAuth();
  const router = useRouter();
  // Unlike window.location, this leaves out the base path, which the router adds again after sign in
  const pathname = usePathname();
  
  useEffect(() => {
    if (!loading) {
      console.log("--- ProtectedRoute Debug ---");
      console.log("Path:", pathname);
      console.log("User:", user?.email);
      console.log("Role:", role);
      console.log("RequireAdmin:", requireAdmin);
      console.log("Email Verified:", user?.emailVerified);
      const isEmailAdmin = ADMIN_EMAILS.includes(user?.email || "");
      console.log("Is Email in ADMIN_EMAILS:", isEmailAdmin);

      if (!user) {
        console.log("Redirecting to login: No user");
        router.push(`/login?redirect=${encodeURIComponent(pathname)}`);
      } else if (!user.emailVerified && !isEmailAdmin) {
        // If the user's email is not verified and they are not an admin, redirect back to login
        console.log("Redirecting to login: Email not verified and not admin");
        router.push("/login?unverified=true");
      } else if (requireAdmin && role !== 'admin' && role !== 'moderator' && !isEmailAdmin) {
        // Only allow admin or moderator to access admin routes
        // We also check isEmailAdmin as a fallback to prevent race conditions with role state
        console.log("Redirecting to home: Role is not admin/moderator and not admin email", role);
        router.push("/");
      } else {
        console.log("Access Granted. Role:", role, "IsEmailAdmin:", isEmailAdmin);
      }
      console.log("----------------------------");
    }
  }, [user, role, loading, router, requireAdmin, pathname]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream">
        <LcdLoader />
      </div>
    );
  }

  if (!user) {
    return null; // Will redirect in useEffect
  }

  // Final check to prevent content flash before redirect in useEffect
  const isEmailAdmin = ADMIN_EMAILS.includes(user?.email || "");
  if (requireAdmin && role !== 'admin' && role !== 'moderator' && !isEmailAdmin) {
    return null;
  }

  return <>{children}</>;
}
