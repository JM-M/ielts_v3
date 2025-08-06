"use client";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { JSONContent, Node } from "@tiptap/core";
import { ReactNodeViewRenderer } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { renderToReactElement } from "@tiptap/static-renderer";

const SelectComponent = () => {
  return (
    <Select>
      <SelectTrigger className="inline-flex !h-7">
        <SelectValue placeholder={<span className="font-semibold">2.</span>} />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="1">1</SelectItem>
        <SelectItem value="2">2</SelectItem>
        <SelectItem value="3">3</SelectItem>
      </SelectContent>
    </Select>
  );
};

const SelectExtension = Node.create({
  name: "select",
  group: "inline",
  inline: true,
  atom: true,
  addNodeView() {
    return ReactNodeViewRenderer(SelectComponent);
  },
});

const BlankComponent = () => {
  return (
    <Input
      className="inline-block h-7 min-w-[100px] text-center placeholder:font-semibold"
      placeholder="1."
      autoGrow
    />
  );
};

const BlankExtension = Node.create({
  name: "blank",
  group: "inline",
  inline: true,
  atom: true,
  addNodeView() {
    return ReactNodeViewRenderer(BlankComponent);
  },
});

interface RichTextProps {
  content: JSONContent;
}

export const RichText = ({ content }: RichTextProps) => {
  return renderToReactElement({
    extensions: [StarterKit, BlankExtension, SelectExtension],
    options: {
      nodeMapping: {
        blank: BlankComponent,
        select: SelectComponent,
      },
    },
    content: {
      type: "doc",
      content: [
        {
          type: "paragraph",
          content: [
            { type: "text", text: "Hello, " },
            { type: "blank" },
            { type: "select" },
            { type: "text", text: "!" },
          ],
        },
      ],
    },
  });
};
