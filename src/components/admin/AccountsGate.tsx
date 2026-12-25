"use client";

import { useEffect, useMemo, useState } from "react";
import { collection, onSnapshot, type FirestoreError } from "firebase/firestore";
import { Loader2, Lock } from "lucide-react";
import { ADMIN_EMAILS, db } from "@/lib/firebase";
import { sendEmailVerification } from "firebase/auth";
import { useAuth } from "@/lib/AuthContext";
import { byPriority, FINANCE_ENTRIES, FINANCE_PROJECTS, projectTotals, type Account, type FinanceEntry, type FinanceProject } from "@/lib/finance";
import { primaryButton } from "./FinanceUI";
import ProjectLedger from "./ProjectLedger";

function Notice({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="card rounded-2xl p-8 max-w-xl mx-auto text-center">
      <Lock size={28} className="mx-auto text-primary mb-4" />
      <h1 className="text-xl font-bold text-navy mb-2">{title}</h1>
      <div className="text-sm text-grey">{children}</div>
    </div>
  );
}

/** Loads the private project records, and shows one project in full once `open` is called. */
export default function AccountsGate({ backLabel, children }: {
  backLabel: string;
  children: (data: { accounts: Account[]; entries: FinanceEntry[]; open: (id: string) => void }) => React.ReactNode;
}) {
  const { user, role } = useAuth();
  const [linkSent, setLinkSent] = useState(false);
  const isAdmin = role === "admin";
  const [projects, setProjects] = useState<FinanceProject[]>();
  const [entries, setEntries] = useState<FinanceEntry[]>();
  const [error, setError] = useState<FirestoreError>();
  const [openId, setOpenId] = useState<string>();

  useEffect(() => {
    if (!isAdmin) return;
    const fail = (err: FirestoreError) => {
      console.error("Error loading project records:", err);
      setError(err);
    };
    const stopProjects = onSnapshot(collection(db, FINANCE_PROJECTS), (snap) =>
      setProjects(
        snap.docs
          .map((d) => ({ data: d.data({ serverTimestamps: "estimate" }), id: d.id }))
          .sort((a, b) => (b.data.createdAt?.toMillis?.() ?? 0) - (a.data.createdAt?.toMillis?.() ?? 0))
          .map(({ data, id }) => ({ ...data, id }) as FinanceProject)
      ), fail);
    const stopEntries = onSnapshot(collection(db, FINANCE_ENTRIES), (snap) =>
      setEntries(
        snap.docs
          .map((d) => ({ data: d.data({ serverTimestamps: "estimate" }), id: d.id }))
          // Newest day first, and the latest added first within a day
          .sort((a, b) => b.data.date.localeCompare(a.data.date) || (b.data.createdAt?.toMillis?.() ?? 0) - (a.data.createdAt?.toMillis?.() ?? 0))
          .map(({ data, id }) => ({ ...data, id }) as FinanceEntry)
      ), fail);
    return () => { stopProjects(); stopEntries(); };
  }, [isAdmin]);

  const accounts = useMemo(() => {
    const byProject = new Map<string, FinanceEntry[]>();
    for (const e of entries ?? []) {
      const list = byProject.get(e.projectId);
      if (list) list.push(e);
      else byProject.set(e.projectId, [e]);
    }
    return [...(projects ?? [])].sort(byPriority).map((project) => {
      const own = byProject.get(project.id) ?? [];
      return { project, entries: own, totals: projectTotals(project, own) };
    });
  }, [projects, entries]);

  if (!isAdmin) return <Notice title="Admins only">Project records are private. Ask an admin if you need something from here.</Notice>;
  if (error?.code === "permission-denied" && user && !user.emailVerified) {
    const sendLink = async () => {
      try {
        await sendEmailVerification(user);
        setLinkSent(true);
      } catch (err) {
        console.error("Error sending verification email:", err);
        alert("The email was not sent. Wait a few minutes and try again.");
      }
    };
    return (
      <Notice title="Verify your email first">
        {linkSent
          ? `A link was sent to ${user.email}. Open it, then sign out and sign in again.`
          : `Project records open only after ${user.email} is verified.`}
        {!linkSent && <button onClick={sendLink} className={`${primaryButton} mx-auto mt-5`}>Send verification email</button>}
      </Notice>
    );
  }
  if (error?.code === "permission-denied") {
    return (
      <Notice title="The database blocked this account">
        {ADMIN_EMAILS.includes(user?.email?.toLowerCase() ?? "")
          ? `${user?.email} is a verified admin, so the latest Firestore rules are probably not published yet. Publish them in the Firebase console, then reload this page.`
          : `You are signed in as ${user?.email}, which is not an admin email. Sign out and sign in with an admin email.`}
      </Notice>
    );
  }
  if (error) return <Notice title="Records could not load">Check your internet connection and reload the page.</Notice>;
  if (!projects || !entries) {
    return <div className="flex justify-center items-center h-64"><Loader2 className="animate-spin text-primary" size={32} /></div>;
  }

  const current = accounts.find((a) => a.project.id === openId);
  if (current) {
    return <ProjectLedger key={openId} project={current.project} entries={current.entries} backLabel={backLabel} onBack={() => setOpenId(undefined)} />;
  }
  return children({ accounts, entries, open: setOpenId });
}
