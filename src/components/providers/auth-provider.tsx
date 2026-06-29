"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { Role, User } from "@/lib/types";
import { SEED_USERS } from "@/lib/mock-users";
import { loadJSON, saveJSON, STORAGE_KEYS } from "@/lib/storage";

interface AuthResult {
  ok: boolean;
  error?: string;
}

interface AuthContextValue {
  user: User | null;
  users: User[];
  hydrated: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => AuthResult;
  register: (input: {
    name: string;
    email: string;
    password: string;
    role?: Role;
    company?: string;
    phone?: string;
  }) => AuthResult;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<User[]>(SEED_USERS);
  const [userId, setUserId] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate users + session from localStorage after mount only (client) —
  // intentional setState-in-effect to avoid SSR/CSR hydration mismatch.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const stored = loadJSON<User[] | null>(STORAGE_KEYS.users, null);
    if (stored && stored.length) {
      // Merge: keep seed accounts, add any persisted registrations.
      const merged = [...SEED_USERS];
      for (const u of stored) {
        if (!merged.some((m) => m.email === u.email)) merged.push(u);
      }
      setUsers(merged);
    } else {
      saveJSON(STORAGE_KEYS.users, SEED_USERS);
    }
    setUserId(loadJSON<string | null>(STORAGE_KEYS.auth, null));
    setHydrated(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  const persistUsers = (next: User[]) => {
    setUsers(next);
    saveJSON(STORAGE_KEYS.users, next);
  };

  const login: AuthContextValue["login"] = (email, password) => {
    const match = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    );
    if (!match) return { ok: false, error: "Email or password is incorrect." };
    setUserId(match.id);
    saveJSON(STORAGE_KEYS.auth, match.id);
    return { ok: true };
  };

  const register: AuthContextValue["register"] = ({
    name,
    email,
    password,
    role = "customer",
    company,
    phone,
  }) => {
    const exists = users.some(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase()
    );
    if (exists) return { ok: false, error: "An account with this email already exists." };
    const newUser: User = {
      id: `user-${Date.now().toString(36)}`,
      name: name.trim(),
      email: email.trim(),
      password,
      role,
      company,
      phone,
    };
    persistUsers([...users, newUser]);
    setUserId(newUser.id);
    saveJSON(STORAGE_KEYS.auth, newUser.id);
    return { ok: true };
  };

  const logout = () => {
    setUserId(null);
    saveJSON(STORAGE_KEYS.auth, null);
  };

  const user = users.find((u) => u.id === userId) ?? null;

  return (
    <AuthContext.Provider
      value={{ user, users, hydrated, isAdmin: user?.role === "admin", login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
