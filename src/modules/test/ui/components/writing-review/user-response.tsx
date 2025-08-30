import { RichText } from "../rich-text";

export const UserResponse = () => {
  const content = {
    type: "doc",
    content: [
      { type: "paragraph", content: [{ type: "text", text: "Hello, world!" }] },
    ],
  };

  return <RichText content={content} />;
};
