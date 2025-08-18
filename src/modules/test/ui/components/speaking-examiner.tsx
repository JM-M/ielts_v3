import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useTest } from "../../hooks/use-test";

export const SpeakingExaminer = () => {
  const {
    speakingPhase,
    setSpeakingPhase,
    activeQuestion,
    questionId,
    questionNumber,
  } = useTest();

  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const audioUrl = activeQuestion?.audioUrl;

  console.log("activeQuestion id:", activeQuestion?.id);
  console.log({ questionId, questionNumber });

  useEffect(() => {
    // console.log("speakingPhase", speakingPhase);
    // console.log("audioUrl", audioUrl);
    // console.log("isPlaying", isPlaying);
    if (speakingPhase === "examiner" && audioUrl && !isPlaying) {
      playAudio();
    }
  }, [speakingPhase, audioUrl]);

  const playAudio = async () => {
    console.log("playing audio");
    console.log("audioUrl", audioUrl);
    if (!audioUrl) return;

    setIsLoading(true);
    const audio = new Audio(audioUrl);
    audioRef.current = audio;

    audio.addEventListener(
      "canplaythrough",
      () => {
        setIsLoading(false);
        setIsPlaying(true);
        audio.play();
      },
      { once: true },
    );

    audio.addEventListener(
      "ended",
      () => {
        setIsPlaying(false);
        setSpeakingPhase("user");
      },
      { once: true },
    );

    audio.addEventListener(
      "error",
      () => {
        setIsLoading(false);
        setIsPlaying(false);
        console.error("Audio failed to load:", audioUrl);
      },
      { once: true },
    );

    audio.load();
  };

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
    }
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

  return (
    <div className="flex h-full flex-col items-center justify-center">
      <Image
        src="/images/ielts-examiner.png"
        alt="Speaking Examiner"
        height={300}
        width={300}
        className="aspect-square max-h-[200px] rounded-lg object-cover md:max-h-[unset]"
      />
    </div>
  );
};
