import { AudioControls } from "./audio-controls";
import { AudioTranscript } from "./audio-transcript";

export const ListeningPlayback = () => {
  return (
    <div className="relative flex-1">
      <div className="pb-8">
        <AudioTranscript />
      </div>
      <div className="sticky bottom-2 left-0 flex w-full items-center justify-center">
        <AudioControls />
      </div>
    </div>
  );
};
