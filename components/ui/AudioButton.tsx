"use client";

import { Volume2 } from "lucide-react";
import { speakNative } from "@/lib/audio";
import { useStore } from "@/store/useStore";
import { getLanguageByCode } from "@/lib/languages";

interface AudioButtonProps {
  text: string;
  className?: string;
  asInline?: boolean;
}

export default function AudioButton({ text, className = "", asInline = false }: AudioButtonProps) {
  const { currentLanguage, audioEnabled } = useStore();
  const language = getLanguageByCode(currentLanguage);

  const handleSpeak = (e: React.MouseEvent | React.KeyboardEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (audioEnabled && text) {
      speakNative(text, language?.browserCode || "en-IN");
    }
  };

  if (!audioEnabled) return null;

  const commonProps = {
    onClick: handleSpeak,
    className: `inline-flex items-center justify-center p-1.5 rounded-full bg-white/40 backdrop-blur-xl border border-white/60 hover:bg-white/60 text-green-600 transition-all hover:scale-110 active:scale-95 ${className}`,
    title: "Listen",
    "aria-label": "Listen to this text",
  } as const;

  if (asInline) {
    return (
      <span
        {...commonProps}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            handleSpeak(e);
          }
        }}
      >
        <Volume2 className="w-3.5 h-3.5" />
      </span>
    );
  }

  return (
    <button
      {...commonProps}
      type="button"
    >
      <Volume2 className="w-3.5 h-3.5" />
    </button>
  );
}
