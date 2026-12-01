'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  signInWithEmailAndPassword,
  signInWithPopup,
} from 'firebase/auth';
import { ArrowLeft, LogIn } from 'lucide-react';
import { auth, googleProvider } from '@/lib/firebase';

export function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (!cleanEmail || !password) {
      setError('Enter both email and password.');
      return;
    }

    setError(null);
    setIsSubmitting(true);
    try {
      await signInWithEmailAndPassword(auth, cleanEmail, password);
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code ?? '';
      if (
        code === 'auth/invalid-credential' ||
        code === 'auth/wrong-password' ||
        code === 'auth/user-not-found'
      ) {
        setError(
          'Invalid email or password. Make sure Email/Password sign-in is enabled and this user exists in Firebase Authentication, or sign in with Google below.'
        );
      } else if (code === 'auth/operation-not-allowed') {
        setError(
          'Email/Password sign-in is not enabled yet in Firebase Console. Enable it under Authentication > Sign-in method, or sign in with Google below.'
        );
      } else if (code === 'auth/too-many-requests') {
        setError('Too many failed attempts. Please wait a moment and try again.');
      } else {
        setError('Sign-in failed. Please verify your Firebase Authentication settings.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError(null);
    setIsSubmitting(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code ?? '';
      if (code === 'auth/popup-closed-by-user') {
        setError('Sign-in window was closed before completing login.');
      } else {
        setError('Google sign-in failed. Please allow popups and try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f2ec] text-[#111310] flex flex-col justify-between px-5 py-10">
      <div className="max-w-md w-full mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#63675f] hover:text-[#111310] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Website</span>
        </Link>

        <div className="mt-8 bg-white rounded-[24px] border border-[#111310]/14 p-7 sm:p-9">
          <div className="inline-flex items-center gap-2.5 mb-5">
            <span
              aria-hidden="true"
              className="relative inline-block w-6 h-6 rotate-45 shrink-0"
            >
              <span className="absolute inset-y-0 left-[8px] right-[8px] rounded-[2px] bg-[#111310]" />
              <span className="absolute inset-y-0 left-[8px] right-[8px] rounded-[2px] bg-[#111310] rotate-90" />
            </span>
            <span className="font-display text-sm font-extrabold tracking-[-0.03em] uppercase">
              Floormaster Admin
            </span>
          </div>

          <h1 className="bc-display text-3xl text-[#111310]">
            Admin Sign In
          </h1>
          <p className="mt-2 text-sm text-[#63675f]">
            Sign in to update contact numbers, gallery projects, and services in Firestore.
          </p>

          <form onSubmit={handleEmailSignIn} noValidate className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-semibold uppercase tracking-wide text-[#111310] mb-1.5"
              >
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="Enter admin email"
                className="w-full px-3.5 py-3 text-sm bg-white rounded-[10px] border border-[#111310]/15 text-[#111310] placeholder:text-[#63675f]/60 focus:outline-none focus:border-[#111310]"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold uppercase tracking-wide text-[#111310] mb-1.5"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="Enter password"
                className="w-full px-3.5 py-3 text-sm bg-white rounded-[10px] border border-[#111310]/15 text-[#111310] placeholder:text-[#63675f]/60 focus:outline-none focus:border-[#111310]"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="text-xs leading-relaxed text-red-700 bg-red-50 border border-red-200 rounded-[10px] p-3"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full min-h-[50px] inline-flex items-center justify-center gap-2 px-5 rounded-full bg-[#d8ff43] hover:bg-[#c4ec2c] text-[#111310] text-sm font-semibold disabled:opacity-50 transition-colors cursor-pointer"
            >
              <LogIn className="w-4 h-4" aria-hidden="true" />
              <span>{isSubmitting ? 'Signing in...' : 'Sign In with Email'}</span>
            </button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-[#111310]/14" />
            <span className="text-xs text-[#63675f]">or</span>
            <div className="h-px flex-1 bg-[#111310]/14" />
          </div>

          <button
            type="button"
            disabled={isSubmitting}
            onClick={handleGoogleSignIn}
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 rounded-full bg-[#111310] hover:bg-[#232721] text-white text-sm font-semibold disabled:opacity-50 transition-colors cursor-pointer"
          >
            <span>Sign In with Google</span>
          </button>
        </div>
      </div>

      <p className="mt-10 text-center text-xs text-[#63675f]">
        Authorized site administrator access only.
      </p>
    </div>
  );
}
