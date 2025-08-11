import { Card, CardContent } from "@/components/ui/card";

export const AudioTranscript = () => {
  // TODO: handle messages from the user. They should be aligned to the right.
  const transcript = [
    {
      speaker: "Interviewer",
      text: "Good morning, Sarah. Thank you for joining us today. Could you tell us a bit about your background in environmental science?",
      time: "00:15",
    },
    {
      speaker: "Sarah",
      text: "Thank you for having me. I've been working in environmental science for about eight years now. I started with a degree in biology and then specialized in conservation during my master's program.",
      time: "00:22",
    },
    {
      speaker: "Interviewer",
      text: "That's interesting. What specific areas of conservation have you focused on in your research?",
      time: "00:35",
    },
    {
      speaker: "Sarah",
      text: "My main focus has been on marine ecosystems, particularly coral reef conservation. I've spent a lot of time studying the impact of climate change on these fragile environments.",
      time: "00:42",
    },
    {
      speaker: "Interviewer",
      text: "And what do you think are the biggest challenges facing coral reefs today?",
      time: "00:55",
    },
    {
      speaker: "Sarah",
      text: "The primary challenges are rising ocean temperatures, ocean acidification, and pollution. These factors are causing widespread bleaching events and making it difficult for reefs to recover naturally.",
      time: "01:08",
    },
  ];

  return (
    <div className="mx-auto w-full max-w-4xl space-y-5">
      {transcript.map((entry, index) => (
        <Card key={index} className="border-none py-0 shadow-none">
          <CardContent className="px-2.5">
            <div className="mb-1 flex items-center justify-between gap-2">
              <span className="text-sm font-medium">{entry.speaker}</span>
              <span className="text-sm text-gray-500">{entry.time}</span>
            </div>
            <p className="leading-relaxed text-gray-700">{entry.text}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
