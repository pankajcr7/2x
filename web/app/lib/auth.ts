"use client";

import { useCallback, useEffect, useState } from "react";
import { apiFetch, type ApiError } from "./api";

const ACCESS_TOKEN_KEY = "lawsimple.accessToken";
const USER_KEY = "lawsimple.user";

export interface CurrentUser {
  id: string;
  phone: string;
  name?: string;
  locale: string;
  plan: string;
}

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function getStoredUser(): CurrentUser | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as CurrentUser;
  } catch {
    return null;
  }
}

export function setSession(token: string, user: CurrentUser): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(ACCESS_TOKEN_KEY, token);
  window.localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearSession(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(ACCESS_TOKEN_KEY);
  window.localStorage.removeItem(USER_KEY);
}

export interface SendOtpResponse {
  ok: true;
  phone: string;
  expiresAt: string;
  devCode?: string;
}

export interface VerifyOtpResponse {
  ok: true;
  user: CurrentUser & { isNew: boolean };
  accessToken: string;
  refreshToken: string;
}

const PHONE_RE = /^[6-9]\d{9}$/;

export function normalizePhone(input: string): string | null {
  const digits = input.replace(/\D/g, "");
  const last10 = digits.length > 10 ? digits.slice(-10) : digits;
  return PHONE_RE.test(last10) ? last10 : null;
}

export async function requestOtp(phone: string): Promise<SendOtpResponse> {
  try {
    return await apiFetch<SendOtpResponse>("/v1/auth/otp/send", {
      method: "POST",
      body: JSON.stringify({ phone })
    });
  } catch (err) {
    if ((err as ApiError).code === "NO_API_BASE_URL") {
      // Offline / dev fallback: pretend the OTP was sent. UI surfaces the
      // shortcut code (123456) so the flow remains testable.
      return {
        ok: true,
        phone,
        expiresAt: new Date(Date.now() + 5 * 60 * 1000).toISOString(),
        devCode: "123456"
      };
    }
    throw err;
  }
}

export interface VerifyOtpInput {
  phone: string;
  code: string;
  name?: string;
  locale?: string;
}

export async function verifyOtpAndSession(
  input: VerifyOtpInput
): Promise<VerifyOtpResponse> {
  try {
    const res = await apiFetch<VerifyOtpResponse>("/v1/auth/otp/verify", {
      method: "POST",
      body: JSON.stringify(input)
    });
    setSession(res.accessToken, res.user);
    return res;
  } catch (err) {
    if ((err as ApiError).code === "NO_API_BASE_URL") {
      // Dev fallback: accept 123456 as the magic code so the UI is testable
      // without spinning up the API.
      if (input.code.replace(/\D/g, "") !== "123456") {
        const e: ApiError = {
          message: "That code doesn't match. Please try again.",
          status: 400
        };
        throw e;
      }
      const user: CurrentUser & { isNew: boolean } = {
        id: "demo-" + input.phone,
        phone: input.phone,
        name: input.name,
        locale: input.locale || "hi",
        plan: "free",
        isNew: !!input.name
      };
      const fakeToken = `demo.${btoa(input.phone)}.${Date.now()}`;
      const stored: CurrentUser = {
        id: user.id,
        phone: user.phone,
        name: user.name,
        locale: user.locale,
        plan: user.plan
      };
      setSession(fakeToken, stored);
      return {
        ok: true,
        user,
        accessToken: fakeToken,
        refreshToken: fakeToken
      };
    }
    throw err;
  }
}

export function useAuth(): {
  user: CurrentUser | null;
  loading: boolean;
  signOut: () => void;
  refresh: () => void;
} {
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(() => {
    setUser(getStoredUser());
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const signOut = useCallback(() => {
    clearSession();
    setUser(null);
  }, []);

  return { user, loading, signOut, refresh };
}
