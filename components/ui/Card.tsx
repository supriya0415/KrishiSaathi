"use client";

import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glass?: boolean;
  gradient?: boolean;
  onClick?: () => void;
}

interface CardHeaderProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
  className?: string;
  badge?: string;
}

interface CardContentProps {
  children: React.ReactNode;
  className?: string;
}

interface CardFooterProps {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className, hover = false, glass = false, gradient = false, onClick }: CardProps) {
  const baseStyles = "rounded-2xl border transition-all duration-300";
  
  const variants = {
    default: "bg-white shadow-lg border-gray-200",
    hover: hover ? "hover:shadow-2xl hover:-translate-y-1 cursor-pointer" : "",
    glass: glass ? "bg-white/80 backdrop-blur-xl border-white/40 shadow-xl" : "",
    gradient: gradient ? "bg-gradient-to-br from-green-50 to-emerald-50 border-green-200" : ""
  };

  return (
    <div
      className={cn(
        baseStyles,
        variants.default,
        hover && variants.hover,
        glass && variants.glass,
        gradient && variants.gradient,
        className
      )}
      onClick={onClick}
    >
      {children}
    </div>
  );
}

export function CardHeader({ title, description, icon: Icon, className, badge }: CardHeaderProps) {
  return (
    <div className={cn("p-6 pb-4", className)}>
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          {Icon && (
            <div className="w-12 h-12 bg-linear-to-br from-green-100 to-emerald-100 rounded-xl flex items-center justify-center">
              <Icon className="w-6 h-6 text-green-600" />
            </div>
          )}
          <div>
            <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
            {description && (
              <p className="text-sm text-gray-600 mt-1">{description}</p>
            )}
          </div>
        </div>
        {badge && (
          <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
            {badge}
          </span>
        )}
      </div>
    </div>
  );
}

export function CardContent({ children, className }: CardContentProps) {
  return (
    <div className={cn("px-6 pb-4", className)}>
      {children}
    </div>
  );
}

export function CardFooter({ children, className }: CardFooterProps) {
  return (
    <div className={cn("px-6 py-4 bg-gray-50/50 rounded-b-2xl border-t border-gray-100", className)}>
      {children}
    </div>
  );
}
