import React from "react";

export type TitleLevel = "h1" | "h2" | "h3" | "h4";
export type TitleSize = "display" | "xl" | "lg" | "md" | "sm";

export interface TitleProps {
  children: React.ReactNode;
  as?: TitleLevel;
  size?: TitleSize;
}

const SIZE_CLASSES: Record<TitleSize, string> = {
  display: "text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-text-primary",
  xl: "text-2xl sm:text-3xl font-bold tracking-tight text-text-primary",
  lg: "text-xl sm:text-2xl font-semibold text-text-primary",
  md: "text-lg font-semibold text-text-primary",
  sm: "text-base font-semibold text-text-primary",
};

export function Title({ children, as = "h2", size = "lg" }: TitleProps) {
  const Tag = as;
  return <Tag className={SIZE_CLASSES[size]}>{children}</Tag>;
}
