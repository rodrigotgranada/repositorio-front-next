"use client";

import React, { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/shared/hooks/useTheme";
import { Button } from "@/shared/ui/atoms/Button";

export interface ThemeToggleProps {
  lightLabel?: string;
  darkLabel?: string;
}

const emptySubscribe = () => () => {};

export function ThemeToggle({
  lightLabel = "Ativar modo claro",
  darkLabel = "Ativar modo escuro",
}: ThemeToggleProps) {
  const { isDark, toggleTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const effectiveDark = mounted ? isDark : true;

  return (
    <Button
      variant="ghost"
      size="sm"
      iconOnly
      ariaLabel={effectiveDark ? lightLabel : darkLabel}
      leftIcon={effectiveDark ? <Sun size={16} /> : <Moon size={16} />}
      onClick={toggleTheme}
    />
  );
}
