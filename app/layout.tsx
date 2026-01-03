import type { Metadata } from "next";
import { SolanaProvider } from "@/components/solana-provider";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Solana Asset Finance | Tokenization Dashboard",
  description: "Professional Solana asset tokenization and lending platform. Tokenize real-world assets, create lending pools, and manage your DeFi portfolio.",
  keywords: ["Solana", "DeFi", "Asset Tokenization", "Lending", "Crypto", "Blockchain"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider>
          <SolanaProvider>{children}</SolanaProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
