import { useEffect, useRef, useState } from "react";
import { useTest } from "../../hooks/use-test";

export const ListeningRecording = () => {
  const { test, testStatus, component, finishComponent } = useTest();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [recordingIndex, setRecordingIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const [currentRecordingFinished, setCurrentRecordingFinished] =
    useState<boolean>(false);

  // Get all recordings sorted by part order
  const sortedRecordings =
    test?.recordings?.sort((a, b) => {
      const partA = parseInt(a.part);
      const partB = parseInt(b.part);
      return partA - partB;
    }) || [];

  // Effect to start playing recordings when component becomes active
  useEffect(() => {
    if (
      !hasStarted &&
      testStatus === "in_progress" &&
      component === "listening" &&
      sortedRecordings.length > 0
    ) {
      setHasStarted(true);
      playNextRecording(recordingIndex);
    }
  }, [hasStarted, testStatus, component, sortedRecordings.length]);

  // Effect to play next recording when current one finishes
  useEffect(() => {
    if (
      hasStarted &&
      currentRecordingFinished &&
      recordingIndex < sortedRecordings.length &&
      testStatus === "in_progress" &&
      component === "listening"
    ) {
      setCurrentRecordingFinished(false); // Reset the flag
      playNextRecording(recordingIndex);
    }
  }, [currentRecordingFinished, hasStarted, testStatus, component]);

  const playNextRecording = (index: number) => {
    if (index >= sortedRecordings.length) {
      // All recordings have been played
      finishComponent();
      return;
    }

    const currentRecording = sortedRecordings[index];
    if (!currentRecording) {
      // Skip to next recording if current one is invalid
      setRecordingIndex(index + 1);
      setCurrentRecordingFinished(true);
      return;
    }

    console.log("playing recording: ", index);

    // Clean up any existing audio before creating new one
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current.src = "";
      audioRef.current.load();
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
        setCurrentRecordingFinished(true);
        setRecordingIndex(index + 1);
      },
      { once: true },
    );

    audio.addEventListener(
      "error",
      () => {
        setIsPlaying(false);
        setCurrentRecordingFinished(true);
        setRecordingIndex(index + 1);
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
