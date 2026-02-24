/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./context/AuthContext";
import { Navbar } from "./components/Navbar";
import { Home } from "./pages/Home";

export default function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-[#0B0C10] text-[#EAEAEA] selection:bg-[#00F9FF]/30 selection:text-white">
        <div className="fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#9D00FF]/10 via-[#0B0C10] to-[#0B0C10]" />
        
        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            <Home />
          </main>
        </div>

        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#14151A",
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)",
            },
            success: {
              iconTheme: {
                primary: "#00F9FF",
                secondary: "#14151A",
              },
            },
            error: {
              iconTheme: {
                primary: "#EF4444",
                secondary: "#14151A",
              },
            },
          }}
        />
      </div>
    </AuthProvider>
  );
}
