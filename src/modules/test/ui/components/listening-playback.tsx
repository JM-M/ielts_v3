import { useCallback, useEffect, useRef, useState } from "react";
import { useDebouncedCallback } from "use-debounce";
import { useTest } from "../../hooks/use-test";
import { AudioControls } from "./audio-controls";
import { AudioTranscript } from "./audio-transcript";

export const ListeningPlayback = () => {
  const { test, testStatus, component, finishComponent } = useTest();
  const [recordingIndex, setRecordingIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const recordingIndexRef = useRef<number | null>(null);
  const progressRef = useRef(0);
  const currentTimeRef = useRef(0);

  // Debounced progress change handler to prevent excessive audio seeking
  const debouncedProgressChange = useDebouncedCallback(
    (progress: number) => {
      if (audioRef.current) {
        audioRef.current.currentTime =
          Math.round((progress / 100) * audioRef.current.duration * 100) / 100;
      }
    },
    50, // 50ms delay
    { maxWait: 100 }, // Maximum delay to ensure responsiveness
  );

  const clearAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current.src = "";
      audioRef.current.load();
    }
    // Reset progress state when clearing audio
    setIsPlaying(false);
    setProgress(0);
    setCurrentTime(0);
    setDuration(0);
    progressRef.current = 0;
    currentTimeRef.current = 0;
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

  // Update state less frequently for UI updates
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(Number(progressRef.current.toFixed(2)));
      setCurrentTime(currentTimeRef.current);
    }, 1000); // Update UI every second (

    return () => clearInterval(interval);
  }, []);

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
      "play",
      () => {
        setIsPlaying(true);
      },
      { once: false },
    );

    audio.addEventListener(
      "pause",
      () => {
        setIsPlaying(false);
      },
      { once: false },
    );

    audio.addEventListener(
      "loadedmetadata",
      () => {
        setDuration(audio.duration);
      },
      { once: true },
    );

    // Store real-time values in refs (no re-renders)
    audio.addEventListener(
      "timeupdate",
      () => {
        if (audio.duration && !isNaN(audio.duration)) {
          progressRef.current = (audio.currentTime / audio.duration) * 100;
          currentTimeRef.current = audio.currentTime;
        }
      },
      { once: false },
    );

    audio.addEventListener(
      "ended",
      () => {
        setIsPlaying(false);
        setProgress(100);
        setCurrentTime(audio.duration);
        progressRef.current = 100;
        currentTimeRef.current = audio.duration;
        setRecordingIndex(recordingIndex + 1);
      },
      { once: true },
    );

    audio.addEventListener(
      "error",
      () => {
        console.log("An error occurred while playing the recording");
        setIsPlaying(false);
      },
      { once: true },
    );
  };

  const playAudio = () => {
    if (audioRef.current) {
      audioRef.current.play();
    }
  };

  const pauseAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
  };

  return (
    <div className="relative flex-1">
      <div className="pb-8">
        <AudioTranscript audioRef={audioRef} isPlaying={isPlaying} />
      </div>
      <div className="sticky bottom-2 left-0 flex w-full items-center justify-center">
        <AudioControls
          isPlaying={isPlaying}
          playAudio={playAudio}
          pauseAudio={pauseAudio}
          progress={progress}
          currentTime={currentTime}
          duration={duration}
          onProgressChange={debouncedProgressChange}
          onJumpForward={() => {
            // Move 15 seconds forward
            if (audioRef.current) {
              audioRef.current.currentTime += 15;
            }
          }}
          onJumpBackward={() => {
            // Move 15 seconds backward
            if (audioRef.current) {
              audioRef.current.currentTime -= 15;
            }
          }}
        />
      </div>
    </div>
  );
};
