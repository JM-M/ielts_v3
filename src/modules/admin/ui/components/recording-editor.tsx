import {
  Dropzone,
  DropzoneContent,
  DropzoneEmptyState,
} from "@/components/shared/dropzone";
import { Input } from "@/components/ui/input";
import { AudioControls } from "@/modules/test/ui/components/audio-controls";

export const RecordingEditor = () => {
  const hasRecording = false;

  return (
    <div className="space-y-4">
      <Input placeholder="Recording Title" />
      {hasRecording ? (
        <AudioControls
          isPlaying={false}
          playAudio={() => console.log("Play audio")}
          pauseAudio={() => console.log("Pause audio")}
          progress={0}
          onJumpForward={() => console.log("Jump forward")}
          onJumpBackward={() => console.log("Jump backward")}
          onProgressChange={(progress) =>
            console.log("Progress changed:", progress)
          }
          currentTime={0}
          duration={100}
          classNames={{ container: "max-w-[unset]" }}
        />
      ) : (
        <Dropzone
          accept={{ "audio/*": [] }}
          maxFiles={10}
          maxSize={1024 * 1024 * 10}
          minSize={1024}
          onDrop={() => console.log("Dropped")}
          onError={console.error}
          src={[]}
        >
          <DropzoneEmptyState />
          <DropzoneContent />
        </Dropzone>
      )}
    </div>
  );
};
