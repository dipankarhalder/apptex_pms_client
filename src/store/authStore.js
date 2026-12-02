import { create } from "zustand";
import { supabase } from "../config/supabaseClient";

const buildUsername = (firstName = "", lastName = "", email = "") => {
  const base = `${firstName}${lastName}`
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
  return base || email.split("@")[0].replace(/[^a-z0-9]/gi, "") || "user";
};

const fetchProfileForUser = async (user) => {
  if (!user) return null;

  const { data } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  const meta = user.user_metadata || {};
  const firstName = data?.first_name ?? meta.first_name ?? "";
  const lastName = data?.last_name ?? meta.last_name ?? "";
  const username =
    data?.username ??
    meta.username ??
    buildUsername(firstName, lastName, user.email || "");
  const name =
    data?.full_name ||
    `${firstName} ${lastName}`.trim() ||
    username;

  return {
    id: user.id,
    email: data?.email ?? user.email,
    firstName,
    lastName,
    name,
    username,
  };
};

let authListenerRegistered = false;

export const useAuthStore = create((set) => ({
  /** State */
  isAuthChecked: false,
  accessToken: localStorage.getItem("authToken") || null,
  isUsername: localStorage.getItem("authUser") || null,
  isEmail: localStorage.getItem("authEmail") || null,
  currentUser: null,

  /** Token */
  setToken: (token) => {
    if (token) {
      localStorage.setItem("authToken", token);
    } else {
      localStorage.removeItem("authToken");
    }
    set({ accessToken: token });
  },

  /** Email */
  setEmail: (email) => {
    localStorage.setItem("authEmail", email);
    set({ isEmail: email });
  },

  /** Username */
  setUsername: (username) => {
    localStorage.setItem("authUser", username);
    set({ isUsername: username });
  },

  /** Session Bootstrap */
  initAuth: async () => {
    const syncSession = async (session) => {
      if (!session?.user) {
        localStorage.removeItem("authToken");
        localStorage.removeItem("authUser");
        set({
          accessToken: null,
          isUsername: null,
          currentUser: null,
          isAuthChecked: true,
        });
        return;
      }

      const profile = await fetchProfileForUser(session.user);
      localStorage.setItem("authToken", session.access_token);
      if (profile?.username) {
        localStorage.setItem("authUser", profile.username);
      }

      set({
        accessToken: session.access_token,
        isUsername: profile?.username || null,
        isEmail: profile?.email || session.user.email || null,
        currentUser: profile,
        isAuthChecked: true,
      });
    };

    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      await syncSession(session);
    } catch {
      set({ isAuthChecked: true });
    }

    if (!authListenerRegistered) {
      authListenerRegistered = true;
      supabase.auth.onAuthStateChange((_event, session) => {
        syncSession(session);
      });
    }
  },

  /** Check email via Supabase RPC */
  checkEmailExists: async (email) => {
    const { data, error } = await supabase.rpc("check_email_exists", {
      email_input: email.trim().toLowerCase(),
    });
    if (error) throw error;
    return Boolean(data);
  },

  /** Register via Supabase Auth */
  registerUser: async ({ email, firstName, lastName, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const username = buildUsername(firstName, lastName, normalizedEmail);

    const { data, error } = await supabase.auth.signUp({
      email: normalizedEmail,
      password,
      options: {
        data: {
          first_name: firstName.trim(),
          last_name: lastName.trim(),
          username,
        },
      },
    });

    if (error) throw error;
    return data;
  },

  /** Login via Supabase Auth */
  loginUser: async ({ email, password }) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: (email || "").trim().toLowerCase(),
      password,
    });

    if (error) throw error;

    const profile = await fetchProfileForUser(data.user);
    localStorage.setItem("authToken", data.session.access_token);
    if (profile?.username) {
      localStorage.setItem("authUser", profile.username);
    }

    set({
      accessToken: data.session.access_token,
      isUsername: profile?.username || null,
      isEmail: profile?.email || data.user.email || null,
      currentUser: profile,
      isAuthChecked: true,
    });

    return profile;
  },

  /** Logout */
  logout: async () => {
    await supabase.auth.signOut();
    localStorage.removeItem("authToken");
    localStorage.removeItem("authEmail");
    localStorage.removeItem("authUser");
    set({
      accessToken: null,
      isEmail: null,
      isUsername: null,
      currentUser: null,
      isAuthChecked: true,
    });
  },
}));
