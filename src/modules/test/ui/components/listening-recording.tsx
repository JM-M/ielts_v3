import { useEffect, useRef, useState } from "react";
import { useTest } from "../../hooks/use-test";

export const ListeningRecording = () => {
  const { test, testStatus, component, finishComponent } = useTest();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [recordingIndex, setRecordingIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Get all recordings sorted by part order
  const sortedRecordings =
    test?.recordings?.sort((a, b) => {
      const partA = parseInt(a.part);
      const partB = parseInt(b.part);
      return partA - partB;
    }) || [];

  // Effect to play next recording when isPlaying becomes false
  useEffect(() => {
    if (
      !isPlaying &&
      recordingIndex < sortedRecordings.length &&
      testStatus === "in_progress" &&
      component === "listening"
    ) {
      playNextRecording(recordingIndex);
    }
  }, [isPlaying, recordingIndex, sortedRecordings, testStatus, component]);

  const playNextRecording = (recordingIndex: number) => {
    if (recordingIndex >= sortedRecordings.length) {
      // All recordings have been played
      finishComponent();
      return;
    }

    const currentRecording = sortedRecordings[recordingIndex];
    if (!currentRecording) {
      // Skip to next recording if current one is invalid
      setRecordingIndex(recordingIndex + 1);
      return;
    }

    const audio = new Audio(currentRecording.audioUrl);
    audioRef.current = audio;

    audio.addEventListener(
      "canplaythrough",
      () => {
        audio.play();
        setIsPlaying(true);
      },
      { once: true },
    );

    audio.addEventListener(
      "ended",
      () => {
        setIsPlaying(false);
        setRecordingIndex(recordingIndex + 1);
      },
      { once: true },
    );

    audio.addEventListener(
      "error",
      () => {
        setIsPlaying(false);
        setRecordingIndex(recordingIndex + 1);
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
        audioRef.current.currentTime = 0;
        audioRef.current.src = ""; // Clear the source
        audioRef.current.load(); // Reset the audio element
        audioRef.current = null;
      }
    };
  }, []);

  return null;
};
