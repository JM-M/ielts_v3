import { Button } from "@/components/ui/button";
import { uploadFilesToBucket } from "@/lib/storage";
import { isNil } from "lodash-es";
import { MicIcon, SquareIcon } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useAnswers } from "../../hooks/use-answers";
import { useTest } from "../../hooks/use-test";

export const SpeakingRecorder = () => {
  const {
    speakingPhase,
    setSpeakingPhase,
    activeQuestionGroup,
    questionId,
    questionNumber,
    goToNextQuestion,
    finishComponent,
    test,
  } = useTest();

  const { setAnswer } = useAnswers();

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

  const finishRecording = async () => {
    stopRecording();

    // Upload the recorded audio to Supabase storage
    if (audioBlobRef.current) {
      try {
        // Convert Blob to File object for upload
        const audioFile = new File(
          [audioBlobRef.current],
          "speaking-response.wav",
          {
            type: "audio/wav",
          },
        );

        const uploadResults = await uploadFilesToBucket({
          files: [audioFile],
          bucket: "files",
        });

        // Get the uploaded file URL and console.log it
        const uploadedFile = uploadResults[0];
        if (uploadedFile && "publicUrl" in uploadedFile) {
          console.log("Audio uploaded successfully:", uploadedFile.publicUrl);

          // Save the audio URL to the answers context
          if (questionId && !isNil(questionNumber)) {
            setAnswer(
              questionId,
              questionNumber,
              "audio_response",
              uploadedFile.publicUrl,
            );
          }
        } else {
          console.log("Audio upload failed or returned null");
        }
      } catch (error) {
        console.error("Error uploading audio:", error);
      }
    }

    setSpeakingPhase("examiner");

    const speakingQuestion = test?.questions.filter(
      (q) => q.component === "speaking",
    );
    const isLastSpeakingQuestion = speakingQuestion?.at(-1)?.id === questionId;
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
        I&apos;m done
      </Button>
    </div>
  );
};
