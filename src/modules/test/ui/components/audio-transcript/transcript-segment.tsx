import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { isEqual } from "lodash-es";
import { memo } from "react";
import { TranscriptSegment as TranscriptSegmentType } from "../../../types";

interface TranscriptSegmentProps {
  segment: TranscriptSegmentType;
  currentTime: number;
  formatTime: (seconds: number) => string;
  isWordPast: (wordEnd: number, currentTime: number) => boolean;
  seekToTime: (time: number) => void;
  highlights: {
    start_time: number;
    end_time: number;
  }[];
}

const TranscriptSegmentComponent = ({
  segment,
  currentTime,
  formatTime,
  isWordPast,
  seekToTime,
  highlights,
}: TranscriptSegmentProps) => {
  return (
    <Card className="border-none py-0 shadow-none">
      <CardContent className="px-2.5">
        <div className="mb-1 flex items-center justify-between gap-2">
          <span className="text-sm font-medium">{segment.speaker.name}</span>
          <button
            onClick={() => seekToTime(segment.start_time)}
            className="cursor-pointer text-sm text-gray-500 transition-colors duration-150 hover:font-medium hover:text-gray-900"
            title={`Seek to ${formatTime(segment.start_time)}`}
          >
            {formatTime(segment.start_time)}
          </button>
        </div>
        <p className="leading-relaxed text-gray-500">
          {segment.words.map((word, wordIndex) => {
            const isPast = isWordPast(word.start_time, currentTime);
            const isHighlighted = highlights.some(
              (highlight) =>
                word.start_time >= highlight.start_time &&
                word.end_time <= highlight.end_time,
            );

            return (
              <span
                key={wordIndex}
                className={cn(
                  "cursor-pointer text-lg text-neutral-500 transition-colors duration-150 ease-in-out",
                  {
                    "text-neutral-900": isPast,
                    "bg-blue-500/10": isHighlighted,
                  },
                )}
                onClick={() => seekToTime(word.start_time)}
              >
                {word.text}
              </span>
            );
          })}
        </p>
      </CardContent>
    </Card>
  );
};

// Custom comparison function to prevent re-renders when all words are past
const arePropsEqual = (
  prevProps: TranscriptSegmentProps,
  nextProps: TranscriptSegmentProps,
): boolean => {
  // If currentTime hasn't changed, no need to re-render
  if (prevProps.currentTime === nextProps.currentTime) {
    return true;
  }

  // Check if highlights have changed - if they have, we need to re-render
  if (!isEqual(prevProps.highlights, nextProps.highlights)) {
    return false;
  }

  // Check if the first word in the previous render was still in the future
  const prevFirstWord = prevProps.segment.words[0];
  const prevFirstWordPast = prevProps.isWordPast(
    prevFirstWord.start_time,
    prevProps.currentTime,
  );

  // Check if the first word in the current render is still in the future
  const nextFirstWord = nextProps.segment.words[0];
  const nextFirstWordPast = nextProps.isWordPast(
    nextFirstWord.start_time,
    nextProps.currentTime,
  );

  // If the first word wasn't past in previous render and still isn't, no need to re-render
  if (!prevFirstWordPast && !nextFirstWordPast) {
    return true;
  }

  // Check if the last word in the previous render was already past
  const prevLastWord =
    prevProps.segment.words[prevProps.segment.words.length - 1];
  const prevLastWordPast = prevProps.isWordPast(
    prevLastWord.start_time,
    prevProps.currentTime,
  );

  // Check if the last word in the current render is past
  const nextLastWord =
    nextProps.segment.words[nextProps.segment.words.length - 1];
  const nextLastWordPast = nextProps.isWordPast(
    nextLastWord.start_time,
    nextProps.currentTime,
  );

  // If the last word was already past in previous render and still is, no need to re-render
  if (prevLastWordPast && nextLastWordPast) {
    return true;
  }

  // If the segment data changed, we need to re-render
  if (
    prevProps.segment.start_time !== nextProps.segment.start_time ||
    prevProps.segment.speaker.id !== nextProps.segment.speaker.id ||
    prevProps.segment.words.length !== nextProps.segment.words.length
  ) {
    return false;
  }

  // Check if any word's highlighting state would change
  for (let i = 0; i < prevProps.segment.words.length; i++) {
    const prevWord = prevProps.segment.words[i];
    const nextWord = nextProps.segment.words[i];

    if (prevWord.end_time !== nextWord.end_time) {
      return false;
    }

    const prevIsPast = prevProps.isWordPast(
      prevWord.start_time,
      prevProps.currentTime,
    );
    const nextIsPast = nextProps.isWordPast(
      nextWord.start_time,
      nextProps.currentTime,
    );

    if (prevIsPast !== nextIsPast) {
      return false;
    }
  }

  return true;
};

export const TranscriptSegment = memo(
  TranscriptSegmentComponent,
  arePropsEqual,
);
