import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { User, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";

export type UserRole = "admin" | "teacher" | "student";

export interface AppUser {
  uid: string;
  name: string;
  role: UserRole;
  email: string;
  standard?: string;
  section?: string;
  subjects?: string[];
  assignedClass?: string;
}

interface AuthContextType {
  currentUser: User | null;
  appUser: AppUser | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  bypassLogin: (role?: UserRole) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [appUser, setAppUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  async function fetchUserData(uid: string) {
    const userDoc = await getDoc(doc(db, "users", uid));
    if (userDoc.exists()) {
      setAppUser({ uid, ...userDoc.data() } as AppUser);
    }
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        await fetchUserData(user.uid);
      } else {
        setAppUser(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  async function login(username: string, password: string) {
    const email = username.includes("@") ? username : `${username}@amarnath.school`;
    await signInWithEmailAndPassword(auth, email, password);
  }

  async function logout() {
    await signOut(auth);
    setCurrentUser(null);
    setAppUser(null);
  }

  function bypassLogin(role: UserRole = "student") {
    const mockUser = { uid: "bypass-demo", name: "Hima", role, email: "hima@amarnath.school" } as AppUser;
    setAppUser(mockUser);
    setCurrentUser({ uid: "bypass-demo", email: "hima@amarnath.school" } as any);
  }

  return (
    <AuthContext.Provider value={{ currentUser, appUser, loading, login, logout, bypassLogin }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
