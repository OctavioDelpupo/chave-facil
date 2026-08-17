"use client";
import Logo from "@/components/shared/Logo";
import Link from "next/link";
import { ThemeToggle } from "../theme/theme-toggle";

export default function Header() {
  return (
    <header className="flex items-center justify-between border-b  border-zinc-200 p-6 dark:border-zinc-800">
      <Logo />

      <nav className="flex items-center gap-6">
        <Link href="/">Home</Link>
        <Link href="/scanqrcode">Scan QR Code</Link>
        <ThemeToggle />
      </nav>
    </header>
  );
}
