import { createContext, useContext, useState, useCallback, useMemo } from 'react';

// LOCAL PROTOTYPE AUTHENTICATION ONLY.
// This frontend-only check is NOT production security and must be replaced
// with a backend authentication endpoint (JWT / HttpOnly session cookie) before deployment.
// Passwords are never stored in LocalStorage or SessionStorage.

const SESSION_KEY = 'mrs_admin_session_v1';

// Demo prototype credentials isolated here for local development only
const PROTOTYPE_ADMIN_USER = 'MRS.KMU.68';
const PROTOTYPE_ADMIN_PASS = 'MRS.KMU.68';

const AdminAuthContext = createContext(null);

function readSession() {
  try {
    const raw = window.sessionStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AdminAuthProvider({ children }) {
  const [session, setSession] = useState(() => readSession());

  const login = useCallback(async (username, password) => {
    // Future integration point: replace with await fetch('/api/admin/login', ...)
    const trimmedUser = (username || '').trim();
    const isValid =
      trimmedUser === PROTOTYPE_ADMIN_USER && password === PROTOTYPE_ADMIN_PASS;

    if (!isValid) {
      return { ok: false, error: 'Invalid admin username or password.' };
    }

    const newSession = {
      username: trimmedUser,
      role: 'administrator',
      authenticatedAt: new Date().toISOString(),
      mode: 'local-prototype',
    };

    try {
      window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(newSession));
    } catch {
      // Ignore storage errors
    }
    setSession(newSession);
    return { ok: true, session: newSession };
  }, []);

  const logout = useCallback(() => {
    try {
      window.sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
    setSession(null);
  }, []);

  const value = useMemo(
    () => ({
      isAuthenticated: Boolean(session?.username),
      adminUser: session,
      login,
      logout,
    }),
    [session, login, logout]
  );

  return (
    <AdminAuthContext.Provider value={value}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  }
  return context;
}

