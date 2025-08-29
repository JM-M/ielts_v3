import { useEffect, useState } from "react";
import { listeningTranscript } from "../../../mock-data/listening-transcript";
import { TranscriptSegment } from "./transcript-segment";

interface AudioTranscriptProps {
  audioRef: React.RefObject<HTMLAudioElement | null>; // Allow null for the ref
  isPlaying?: boolean;
}

export const AudioTranscript = ({
  audioRef,
  isPlaying = false,
}: AudioTranscriptProps) => {
  const [currentTime, setCurrentTime] = useState(0);
  const { segments } = listeningTranscript;

  // Update currentTime more frequently for smooth highlighting
  useEffect(() => {
    if (!audioRef.current) return;

    const updateTime = () => {
      if (audioRef.current && !isNaN(audioRef.current.currentTime)) {
        setCurrentTime(audioRef.current.currentTime);
      }
    };

    // Update every 100ms for smooth highlighting
    const interval = setInterval(updateTime, 100);

    // Also listen to timeupdate event for immediate updates
    const audio = audioRef.current;
    audio.addEventListener("timeupdate", updateTime);

    return () => {
      clearInterval(interval);
      audio.removeEventListener("timeupdate", updateTime);
    };
  }, [audioRef, isPlaying]);

  // Helper function to format time from seconds to MM:SS format
  function formatTime(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes.toString().padStart(2, "0")}:${remainingSeconds.toString().padStart(2, "0")}`;
  }

  // Helper function to check if a word has been spoken in the past
  function isWordPast(wordTime: number, currentTime: number): boolean {
    return currentTime > wordTime - 0.25;
  }

  // Function to seek to a specific time in the audio
  function seekToTime(time: number): void {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
  }

  return (
    <div className="mx-auto w-full max-w-4xl space-y-5">
      {segments.map((segment, index) => (
        <TranscriptSegment
          key={index}
          segment={segment}
          currentTime={currentTime}
          formatTime={formatTime}
          isWordPast={isWordPast}
          seekToTime={seekToTime}
        />
      ))}
    </div>
  );
};
