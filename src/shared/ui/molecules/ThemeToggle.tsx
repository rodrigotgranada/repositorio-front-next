"use client";

import React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/shared/hooks/useTheme";
import { Button } from "@/shared/ui/atoms/Button";

export interface ThemeToggleProps {
  lightLabel?: string;
  darkLabel?: string;
}

export function ThemeToggle({
  lightLabel = "Ativar modo claro",
  darkLabel = "Ativar modo escuro",
}: ThemeToggleProps) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="sm"
      iconOnly
      ariaLabel={isDark ? lightLabel : darkLabel}
      leftIcon={isDark ? <Sun size={16} /> : <Moon size={16} />}
      onClick={toggleTheme}
    />
  );
}
