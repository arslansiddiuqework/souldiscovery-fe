"use client";

import React, { useCallback, useState } from "react";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import { Camera } from "lucide-react";

// The camera modal pulls in MediaPipe; load it only when it is needed.
const FaceEmotionModal = dynamic(
  () => import("./FaceEmotionModal").then((m) => m.FaceEmotionModal),
  { ssr: false }
);

interface FaceEmotionLauncherProps {
  onMoodConfirmed: (score: number, mood: string) => void;
  className?: string;
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
  text?: string;
}

/**
 * Prefetch the WASM runtime and face model (~7 MB) only when the visitor shows
 * intent (hover, focus or touch on the button), not on every page load.
 */
function warmup() {
  void import("./mediapipeService").then((m) => m.warmupLandmarker());
}

export function FaceEmotionLauncher({
  onMoodConfirmed,
  className = "",
  variant = "outline",
  text = "Use Camera Mood",
}: FaceEmotionLauncherProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalLoaded, setModalLoaded] = useState(false);

  const onIntent = useCallback(() => warmup(), []);

  return (
    <>
      <Button
        type="button"
        variant={variant}
        className={className}
        onPointerEnter={onIntent}
        onFocus={onIntent}
        onTouchStart={onIntent}
        onClick={() => {
          warmup();
          setModalLoaded(true);
          setIsModalOpen(true);
        }}
      >
        <Camera className="w-4 h-4 mr-2" />
        {text}
      </Button>

      {modalLoaded ? (
        <FaceEmotionModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onConfirm={onMoodConfirmed}
        />
      ) : null}
    </>
  );
}
