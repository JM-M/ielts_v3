import { Button } from "@/components/ui/button";
import { MicIcon, SquareIcon } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useTest } from "../../hooks/use-test";

export const SpeakingRecorder = () => {
  const {
    speakingPhase,
    setSpeakingPhase,
    activeQuestionGroup,
    questionId,
    goToNextQuestion,
    finishComponent,
    test,
  } = useTest();

  const [isRecording, setIsRecording] = useState(false);
  const [hasRecording, setHasRecording] = useState(false);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioBlobRef = useRef<Blob | null>(null);
  const audioUrlRef = useRef<string | null>(null);

  const startRecording = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, {
          type: "audio/wav",
        });
        audioBlobRef.current = audioBlob;
        audioUrlRef.current = URL.createObjectURL(audioBlob);
        setHasRecording(true);
        setIsRecording(false);

        // Stop all tracks
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (error) {
      console.error("Error accessing microphone:", error);
    }
  }, []);

  // Automatically start recording when speakingPhase changes to 'recording'
  useEffect(() => {
    if (speakingPhase === "user") {
      startRecording();
    }
  }, [speakingPhase, startRecording]);

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
    }
  };

  const finishRecording = () => {
    stopRecording();
    setSpeakingPhase("examiner");

    const speakingQuestion = test.questions.filter(
      (q) => q.component === "speaking",
    );
    const isLastSpeakingQuestion = speakingQuestion.at(-1)?.id === questionId;
    if (isLastSpeakingQuestion) {
      finishComponent();
    } else {
      goToNextQuestion();
    }
  };

  return (
    <div className="flex h-full flex-col items-center justify-center">
      <div className="bg-primary text-primary-foreground flex size-40 items-center justify-center rounded-full">
        <MicIcon className="size-20" strokeWidth={1.5} />
      </div>
      <Button
        onClick={finishRecording}
        className="mt-4"
        variant="outline"
        disabled={speakingPhase !== "user" || !isRecording}
      >
        <SquareIcon className="fill-current" />
        I'm done
      </Button>
    </div>
  );
};
