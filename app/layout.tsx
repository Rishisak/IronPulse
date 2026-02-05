import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { BottomNav } from "@/components/shared/BottomNav";
import { AuthProvider } from "@/context/AuthContext";
import { ProtectedRoute } from "@/components/shared/ProtectedRoute";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "IronPulse",
  description: "Your ultimate mobile gym companion",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-background text-foreground antialiased pb-16`}>
        <AuthProvider>
          <ProtectedRoute>
            <main className="min-h-screen flex flex-col">
              {children}
            </main>
            <BottomNav />
          </ProtectedRoute>
        </AuthProvider>
      </body>
    </html>
  );
}
