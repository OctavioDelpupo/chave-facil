"use client";

import Image from "next/image";
import { useTheme } from "next-themes";

export default function Logo() {
  const { resolvedTheme } = useTheme();

  const logo =
    resolvedTheme === "dark"
      ? "/images/logo-branca.png"
      : "/images/logo-colorida.png";

  return (
    <Image src={logo} alt="Meu Projeto" width={120} height={40} priority />
  );
}
