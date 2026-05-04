"use client";

import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
  variant?: "text" | "circular" | "rectangular" | "card";
  width?: string | number;
  height?: string | number;
  lines?: number;
}

export default function Skeleton({
  className,
  variant = "text",
  width,
  height,
  lines = 1,
}: SkeletonProps) {
  const baseStyles = "animate-pulse bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 bg-[length:200%_100%]";
  
  const variants = {
    text: "h-4 rounded-lg",
    circular: "rounded-full",
    rectangular: "rounded-xl",
    card: "rounded-2xl"
  };

  const style = {
    width: width || (variant === "circular" ? "40px" : undefined),
    height: height || (variant === "circular" ? "40px" : undefined),
  };

  if (variant === "text" && lines > 1) {
    return (
      <div className={cn("space-y-2", className)}>
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className={cn(
              baseStyles,
              variants.text,
              i === lines - 1 ? "w-3/4" : "w-full"
            )}
            style={style}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn(
        baseStyles,
        variants[variant],
        className
      )}
      style={style}
    />
  );
}
