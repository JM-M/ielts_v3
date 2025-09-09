import { useCallback, useEffect, useRef, useState } from "react";
import { useTest } from "../../hooks/use-test";

export const ListeningRecording = () => {
  const { test, testStatus, component, finishComponent } = useTest();
  const [recordingIndex, setRecordingIndex] = useState<number>(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const recordingIndexRef = useRef<number | null>(null);

  const clearAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current.src = "";
      audioRef.current.load();
    }
  }, [audioRef]);

  // Get all recordings sorted by part order
  const recordings =
    test?.recordings?.sort((a, b) => {
      const partA = parseInt(a.part);
      const partB = parseInt(b.part);
      return partA - partB;
    }) || [];

  useEffect(() => {
    // start playing the first recording
    if (
      recordings.length > 0 &&
      testStatus === "in_progress" &&
      component === "listening"
    ) {
      setTimeout(() => {
        playNextRecording(recordingIndex);
      }, 200);
    }
  }, [recordingIndex, testStatus, component]);

  useEffect(() => {
    return () => {
      clearAudio();
    };
  }, [clearAudio, recordingIndexRef]);

  const playNextRecording = (index: number) => {
    if (recordingIndex >= recordings.length) {
      finishComponent();
      return;
    }

    const currentRecording = recordings[index];
    if (!currentRecording || recordingIndexRef.current === index) {
      return;
    }

    recordingIndexRef.current = index;
    clearAudio();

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
        setRecordingIndex(recordingIndex + 1);
      },
      { once: true },
    );

    audio.addEventListener(
      "error",
      () => {
        console.log("An error occurred while playing the recording");
      },
      { once: true },
    );
  };

  return null;
};
