import { useResultApi } from "@/modules/test/hooks/use-result-api";
import { useTest } from "@/modules/test/hooks/use-test";
import { useEffect, useMemo, useState } from "react";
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

  const { test, part, questionId, questionNumber } = useTest();
  const { transcriptHighlightsQuery } = useResultApi();

  const highlights = useMemo(() => {
    // const recording = test?.recordings.find((r) => r.part === part);
    // const recordingId = recording?.id;
    return (
      transcriptHighlightsQuery.data
        ?.filter(
          (h) =>
            // h.recordingId === recordingId &&
            h.questionId === questionId && h.questionNumber === questionNumber,
        )
        .map((h) => ({
          start_time: h.start_time,
          end_time: h.end_time,
        })) || []
    );
  }, [
    transcriptHighlightsQuery.data,
    // test?.recordings,
    // part,
    questionId,
    questionNumber,
  ]);

  // Function to merge consecutive segments from the same speaker
  const mergedSegments = useMemo(() => {
    if (segments.length === 0) return [];

    const merged: typeof segments = [];
    let currentSegment = { ...segments[0] };

    for (let i = 1; i < segments.length; i++) {
      const nextSegment = segments[i];

      // Allow a small gap (0.75 seconds) to account for natural speech pauses
      // const isConsecutive =
      //   nextSegment.start_time - currentSegment.end_time <= 0.75;

      // Check if segments are from the same speaker and truly consecutive
      const isSameSpeaker =
        nextSegment.speaker.id === currentSegment.speaker.id;

      if (
        isSameSpeaker
        // && isConsecutive
      ) {
        // Merge the segments
        currentSegment = {
          ...currentSegment,
          text: currentSegment.text + " " + nextSegment.text,
          end_time: nextSegment.end_time,
          words: [
            ...currentSegment.words,
            // Add a space between merged segments
            {
              text: " ",
              start_time: currentSegment.end_time,
              end_time: nextSegment.start_time,
            },
            ...nextSegment.words,
          ],
        };
      } else {
        // Different speaker or not consecutive, add current merged segment and start new one
        merged.push(currentSegment);
        currentSegment = { ...nextSegment };
      }
    }

    // Don't forget to add the last segment
    merged.push(currentSegment);

    return merged;
  }, [segments]);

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
      {mergedSegments.map((segment, index) => (
        <TranscriptSegment
          key={index}
          segment={segment}
          currentTime={currentTime}
          formatTime={formatTime}
          isWordPast={isWordPast}
          seekToTime={seekToTime}
          highlights={highlights}
        />
      ))}
    </div>
  );
};
