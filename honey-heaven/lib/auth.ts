import { useSyncExternalStore } from "react";

const AUTH_KEY = "honey-heaven:auth";
const AUTH_CHANGE_EVENT = "honey-heaven:auth-change";

export interface AuthUser {
  name: string;
  email: string;
}

let cachedRaw: string | null | undefined;
let cachedUser: AuthUser | null = null;

function readSnapshot(): AuthUser | null {
  const raw = window.localStorage.getItem(AUTH_KEY);
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try {
      cachedUser = raw ? (JSON.parse(raw) as AuthUser) : null;
    } catch {
      cachedUser = null;
    }
  }
  return cachedUser;
}

function getServerSnapshot(): AuthUser | null {
  return null;
}

function subscribe(callback: () => void) {
  // "storage" only fires in *other* tabs, so we also dispatch a same-tab
  // custom event from setAuthUser/clearAuthUser to update this tab's UI
  // (e.g. the navbar) immediately after login/logout.
  window.addEventListener("storage", callback);
  window.addEventListener(AUTH_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(AUTH_CHANGE_EVENT, callback);
  };
}

/** The mock "logged in" user, if any. No real backend — see setAuthUser. */
export function useAuthUser() {
  return useSyncExternalStore(subscribe, readSnapshot, getServerSnapshot);
}

export function setAuthUser(user: AuthUser) {
  window.localStorage.setItem(AUTH_KEY, JSON.stringify(user));
  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
}

export function clearAuthUser() {
  window.localStorage.removeItem(AUTH_KEY);
  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
}
