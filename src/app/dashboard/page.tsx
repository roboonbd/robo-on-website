"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { KeyRound, Shield, ArrowLeft, Send, CheckCircle2, User, Phone, MapPin, Package, ExternalLink, Loader2, Save } from "lucide-react";
import Link from "next/link";
import ProtectedRoute from "@/components/ProtectedRoute";
import { auth, db } from "@/lib/firebase";
import { sendPasswordResetEmail } from "firebase/auth";
import { collection, query, where, getDocs, doc, updateDoc, getDoc } from "firebase/firestore";
import { useAuth } from "@/lib/AuthContext";

export default function Dashboard() {
  const { user, role } = useAuth();
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaveLoading] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  
  // Profile state
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [address, setAddress] = useState("");
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    async function fetchData() {
      if (!user) return;
      try {
        setLoading(true);
        
        // Parallelize fetching User Profile and Assigned Projects
        const [userDoc, projectSnap] = await Promise.all([
          getDoc(doc(db, "users", user.uid)),
          getDocs(query(
            collection(db, "projects"), 
            where("customerEmail", "==", user.email?.toLowerCase())
          ))
        ]);

        if (userDoc.exists()) {
          const data = userDoc.data();
          setFirstName(data.firstName || "");
          setLastName(data.lastName || "");
          setWhatsapp(data.whatsapp || "");
          setAddress(data.address || "");
        }

        const projectData = projectSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setProjects(projectData);

      } catch (err) {
        console.error("Error fetching dashboard data:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [user]);

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaveLoading(true);
    try {
      await updateDoc(doc(db, "users", user.uid), {
        firstName,
        lastName,
        whatsapp,
        address
      });
      setEditMode(false);
      alert("Profile updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to update profile.");
    } finally {
      setSaveLoading(false);
    }
  };

  const handlePasswordReset = async () => {
    if (!user?.email) return;
    try {
      await sendPasswordResetEmail(auth, user.email);
      setResetSent(true);
      setTimeout(() => setResetSent(false), 5000);
      alert("Password reset email sent! Please check your inbox (and spam folder).");
    } catch (err: any) {
      console.error("Reset Error:", err);
      alert("Failed to send reset email: " + (err.message || "Please try again later."));
    }
  };

  // Without a user nothing loads, and ProtectedRoute below sends the visitor to sign in
  if (user && loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream">
        <Loader2 className="animate-spin text-primary" size={48} />
      </div>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen pt-28 pb-20 px-4 relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10 opacity-10 pointer-events-none">
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
            <div>
              <h1 className="text-4xl font-black text-navy mb-2">My <span className="text-primary">Dashboard</span></h1>
              <p className="text-grey">Welcome back, {firstName || 'User'}. Manage your projects and account information.</p>
            </div>
            {role === 'admin' && (
              <Link href="/admin" className="px-6 py-2.5 bg-primary text-white font-bold rounded-full hover:bg-navy transition-all">
                Go To Admin Panel
              </Link>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left: Project Section (Shows if projects exist) */}
            <div className="lg:col-span-2 space-y-8">
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-primary/10 rounded-lg text-primary"><Package size={24}/></div>
                  <h2 className="text-2xl font-bold text-navy">My Projects</h2>
                </div>

                {projects.length === 0 ? (
                  <div className="card p-12 rounded-[18px] text-center">
                    <p className="text-grey mb-2">No active projects linked to your account yet.</p>
                    <p className="text-sm text-grey italic">Once you start a project with us, it will appear here for tracking.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {projects.map(p => (
                      <div key={p.id} className="card overflow-hidden rounded-[18px] group hover:border-primary/30 transition-all">
                        <div className="h-32 bg-sand relative">
                          <img src={p.images?.[0] || "https://www.transparenttextures.com/patterns/cubes.png"} className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700" />
                          <div className="absolute top-4 left-4"><span className="px-2 py-0.5 bg-primary text-white text-xs font-black uppercase rounded-full">{p.status}</span></div>
                        </div>
                        <div className="p-6">
                          <h3 className="text-xl font-bold text-navy mb-2">{p.title}</h3>
                          <p className="text-sm text-grey line-clamp-2 mb-4">{p.description}</p>
                          <Link href={`/projects/project-details/?id=${p.id}`} className="text-xs font-bold text-primary flex items-center gap-1 hover:underline">
                            View Live Details <ExternalLink size={12} />
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Security Shortcut */}
              <section className="card p-8 rounded-[18px] bg-red-500/5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-red-500/10 rounded-2xl text-red-700"><KeyRound size={24}/></div>
                    <div>
                      <h3 className="text-lg font-bold text-navy">Account Security</h3>
                      <p className="text-xs text-grey">Reset your password or update security settings.</p>
                    </div>
                  </div>
                  <button 
                    onClick={handlePasswordReset}
                    className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all ${resetSent ? 'bg-green-700 text-white' : 'bg-white text-navy border-2 border-navy hover:bg-navy hover:text-white'}`}
                  >
                    {resetSent ? "Reset Email Sent!" : "Reset Password"}
                  </button>
                </div>
              </section>
            </div>

            {/* Right: Profile Info */}
            <div className="space-y-8">
              <section className="card p-8 rounded-[18px] bg-white relative overflow-hidden">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-500/10 rounded-lg text-primary"><User size={20}/></div>
                    <h2 className="text-xl font-bold text-navy">My Information</h2>
                  </div>
                  <button onClick={() => setEditMode(!editMode)} className="text-xs font-bold text-primary hover:underline">
                    {editMode ? "Cancel" : "Edit Profile"}
                  </button>
                </div>

                <form onSubmit={handleProfileUpdate} className="space-y-6">
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs uppercase font-black text-grey mb-1">First Name</label>
                        <input 
                          disabled={!editMode}
                          value={firstName}
                          onChange={e => setFirstName(e.target.value)}
                          className="w-full bg-white border border-navy/40 rounded-xl px-4 py-2.5 text-sm text-navy focus:border-primary outline-none disabled:opacity-60"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase font-black text-grey mb-1">Last Name</label>
                        <input 
                          disabled={!editMode}
                          value={lastName}
                          onChange={e => setLastName(e.target.value)}
                          className="w-full bg-white border border-navy/40 rounded-xl px-4 py-2.5 text-sm text-navy focus:border-primary outline-none disabled:opacity-60"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs uppercase font-black text-grey mb-1 flex items-center gap-2"><Phone size={10}/> WhatsApp</label>
                      <input 
                        disabled={!editMode}
                        value={whatsapp}
                        onChange={e => setWhatsapp(e.target.value)}
                        className="w-full bg-white border border-navy/40 rounded-xl px-4 py-2.5 text-sm text-navy focus:border-primary outline-none disabled:opacity-60"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase font-black text-grey mb-1 flex items-center gap-2"><MapPin size={10}/> Full Address</label>
                      <textarea 
                        disabled={!editMode}
                        value={address}
                        onChange={e => setAddress(e.target.value)}
                        className="w-full bg-white border border-navy/40 rounded-xl px-4 py-2.5 text-sm text-navy focus:border-primary outline-none disabled:opacity-60 min-h-[80px]"
                      />
                    </div>
                  </div>

                  {editMode && (
                    <button 
                      type="submit" 
                      disabled={saving}
                      className="w-full bg-primary text-white font-bold py-3 rounded-xl hover:bg-navy transition-all flex items-center justify-center gap-2"
                    >
                      {saving ? <Loader2 className="animate-spin" size={18}/> : <><Save size={18}/> Save Changes</>}
                    </button>
                  )}
                </form>

                {/* Email (Read Only) */}
                <div className="mt-8 pt-8 border-t border-rule">
                  <label className="block text-xs uppercase font-black text-grey mb-1">Email Address</label>
                  <p className="text-sm text-grey font-mono">{user?.email}</p>
                  <div className="mt-4 flex items-center gap-2 text-xs text-green-700 font-bold uppercase tracking-widest bg-green-500/5 w-fit px-2 py-1 rounded-md border border-green-500/10">
                    <Shield size={12}/> Verified Account
                  </div>
                </div>
              </section>

              <section className="p-8 border border-rule rounded-[18px] text-center bg-white">
                 <p className="text-grey text-sm mb-4">Need further help or have a new project inquiry?</p>
                 <Link href="/contact" className="text-primary font-black uppercase text-xs tracking-widest hover:underline">Contact Support →</Link>
              </section>
            </div>

          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
