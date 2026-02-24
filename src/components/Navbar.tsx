import { useState } from "react";
import { motion } from "motion/react";
import { LogIn, LogOut, User, Loader2 } from "lucide-react";
import { Button } from "./ui/Button";
import { auth, googleProvider } from "@/src/firebase/config";
import { signInWithPopup, signOut } from "firebase/auth";
import toast from "react-hot-toast";
import { useAuth } from "@/src/context/AuthContext";

export function Navbar() {
  const { user } = useAuth();
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleLogin = async () => {
    if (!auth || !googleProvider) {
      toast.error("Firebase is not configured. Please check your environment variables.");
      return;
    }
    
    if (isLoggingIn) return;
    
    try {
      setIsLoggingIn(true);
      await signInWithPopup(auth, googleProvider);
      toast.success("Logged in successfully!");
    } catch (error: any) {
      console.error("Login error:", error);
      
      if (error.code === 'auth/popup-blocked') {
        toast.error("Popup blocked by browser. Please allow popups for this site.");
      } else if (error.code === 'auth/unauthorized-domain') {
        toast.error(
          "Domain not authorized. Please add this URL to your Firebase Console > Authentication > Settings > Authorized domains.",
          { duration: 8000 }
        );
      } else if (error.code === 'auth/cancelled-popup-request' || error.code === 'auth/popup-closed-by-user') {
        // User closed the popup, ignore
      } else if (error.message?.includes('INTERNAL ASSERTION FAILED')) {
        // Ignore this specific firebase internal error that happens on popup close
      } else {
        toast.error("Failed to log in. Please try again.");
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    if (!auth) return;
    try {
      await signOut(auth);
      toast.success("Logged out successfully!");
    } catch (error) {
      toast.error("Failed to log out");
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#0B0C10]/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#00F9FF]/20 border border-[#00F9FF]/50 shadow-[0_0_10px_rgba(0,249,255,0.3)]">
            <span className="text-lg font-bold text-[#00F9FF]">140</span>
          </div>
          <span className="text-xl font-bold tracking-wider text-white">
            SQUAD<span className="text-[#9D00FF]">HUB</span>
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-4"
        >
          {user ? (
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2 text-sm text-gray-300">
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={user.displayName || "User"}
                    className="h-8 w-8 rounded-full border border-[#9D00FF]/50"
                  />
                ) : (
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
                    <User className="h-4 w-4" />
                  </div>
                )}
                <span>{user.displayName}</span>
              </div>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            </div>
          ) : (
            <Button onClick={handleLogin} disabled={isLoggingIn}>
              {isLoggingIn ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <LogIn className="mr-2 h-4 w-4" />
              )}
              {isLoggingIn ? "Logging in..." : "Login with Google"}
            </Button>
          )}
        </motion.div>
      </div>
    </nav>
  );
}
