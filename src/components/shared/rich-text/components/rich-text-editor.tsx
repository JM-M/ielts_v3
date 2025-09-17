"use client";

import { cn } from "@/lib/utils";
import Highlight from "@tiptap/extension-highlight";
import Underline from "@tiptap/extension-underline";
import { Placeholder } from "@tiptap/extensions";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { useEffect } from "react";
import {
  BlankComponent,
  createBlankExtension,
  createSelectExtension,
  SelectComponent,
} from "../extensions";
import { ExtensionContext, RichTextEditorProps } from "../types";
import { Toolbar } from "./toolbar";

interface RichTextEditorExtendedProps extends RichTextEditorProps {
  context?: ExtensionContext;
  showToolbar?: boolean;
}

export const RichTextEditor = ({
  content,
  className,
  onUpdate,
  editable = true,
  placeholder = "Start typing...",
  context,
  showToolbar = true,
}: RichTextEditorExtendedProps) => {
  // Create extensions with context
  const BlankExtension = createBlankExtension(() => (props: any) => (
    <BlankComponent {...props} context={context} />
  ));

  const SelectExtension = createSelectExtension(() => (props: any) => (
    <SelectComponent {...props} context={context} />
  ));

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        bulletList: { keepMarks: true, keepAttributes: false },
        orderedList: { keepMarks: true, keepAttributes: false },
      }),
      Highlight.configure({
        multicolor: true,
        HTMLAttributes: { class: "bg-yellow-200" },
      }),
      Underline,
      Placeholder.configure({
        placeholder,
      }),
      BlankExtension,
      SelectExtension,
    ],
    content,
    editable,
    onUpdate: ({ editor }) => {
      if (onUpdate) {
        onUpdate(editor.getJSON());
      }
    },
    editorProps: {
      attributes: {
        class: cn(
          "prose prose-sm sm:prose lg:prose-lg xl:prose-2xl mx-auto focus:outline-none",
          "min-h-[200px] px-2",
          className,
        ),
      },
    },
    immediatelyRender: false,
  });

  useEffect(() => {
    if (editor && content) {
      const currentContent = editor.getJSON();
      if (JSON.stringify(currentContent) !== JSON.stringify(content)) {
        editor.commands.setContent(content, { emitUpdate: false });
      }
    }
  }, [editor, content]);

  useEffect(() => {
    if (editor) {
      editor.setEditable(editable);
    }
  }, [editor, editable]);

  if (!editor) {
    return null;
  }

  return (
    <div className="overflow-hidden rounded-lg border border-gray-300">
      {editable && showToolbar && <Toolbar editor={editor} />}
      <EditorContent
        editor={editor}
        className={cn("leading-relaxed", className)}
      />
    </div>
  );
};
