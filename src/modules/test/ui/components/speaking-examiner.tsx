import Image from "next/image";

export const SpeakingExaminer = () => {
  return (
    <div className="flex h-full flex-col items-center justify-center">
      <Image
        src="/images/ielts-examiner.png"
        alt="Speaking Examiner"
        height={200}
        width={200}
        className="rounded-lg md:w-full md:max-w-sm"
      />
    </div>
  );
};
