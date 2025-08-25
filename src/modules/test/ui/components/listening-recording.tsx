import { useEffect, useRef } from "react";
import { useTest } from "../../hooks/use-test";

export const ListeningRecording = () => {
  const { test, testStatus, component, finishComponent } = useTest();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentIndexRef = useRef<number | null>(null);

  // Get all recordings sorted by part order
  const sortedRecordings =
    test?.recordings?.sort((a, b) => {
      const partA = parseInt(a.part);
      const partB = parseInt(b.part);
      return partA - partB;
    }) || [];

  useEffect(() => {
    if (
      testStatus === "in_progress" &&
      component === "listening" &&
      sortedRecordings.length > 0
    ) {
      playNextRecording();
    }
  }, [testStatus, component, sortedRecordings]);

  const playNextRecording = (recordingIndex: number = 0) => {
    // This prevents the same recording from being played twice
    if (recordingIndex === currentIndexRef.current) {
      return;
    }

    currentIndexRef.current = recordingIndex;

    if (recordingIndex >= sortedRecordings.length) {
      // All recordings have been played
      finishComponent();
      return;
    }

    const currentRecording = sortedRecordings[recordingIndex];
    if (!currentRecording) {
      // Skip to next recording if current one is invalid
      playNextRecording(recordingIndex + 1);
      return;
    }

    const audio = new Audio(currentRecording.audioUrl);
    audioRef.current = audio;

    audio.addEventListener(
      "canplaythrough",
      () => {
        audio.play();
      },
      { once: true },
    );

    audio.addEventListener(
      "ended",
      () => {
        // Recursively play next recording
        playNextRecording(recordingIndex + 1);
      },
      { once: true },
    );

    audio.addEventListener(
      "error",
      () => {
        console.error("Audio failed to load:", currentRecording.audioUrl);
        // Recursively play next recording even if this one failed
        playNextRecording(recordingIndex + 1);
      },
      { once: true },
    );

    audio.load();
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  return null;
};
