import Image from "next/image";

export const SpeakingExaminer = () => {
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
