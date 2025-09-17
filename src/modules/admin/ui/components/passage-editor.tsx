"use client";

import { RichTextEditor } from "@/components/shared/rich-text";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { JSONContent } from "@tiptap/core";
import { useState } from "react";

interface PassageEditorProps {
  initialTitle?: string;
  initialContent?: JSONContent;
  onSave?: (data: { title: string; contentJSONString: string }) => void;
  onCancel?: () => void;
  isLoading?: boolean;
}

export const PassageEditor = ({
  initialTitle = "",
  initialContent,
  onSave,
  onCancel,
  isLoading = false,
}: PassageEditorProps) => {
  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState<JSONContent>(
    initialContent || {
      type: "doc",
      content: [
        {
          type: "paragraph",
          content: [
            {
              type: "text",
              text: "",
            },
          ],
        },
      ],
    },
  );

  const handleSave = () => {
    if (onSave) {
      onSave({
        title: title.trim(),
        contentJSONString: JSON.stringify(content),
      });
    }
  };

  const handleContentUpdate = (updatedContent: JSONContent) => {
    setContent(updatedContent);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="passage-title">Passage Title</Label>
        <Input
          id="passage-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter passage title..."
          className="w-full"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="passage-content">Passage Content</Label>
        <div className="min-h-[400px]">
          <RichTextEditor
            content={content}
            onUpdate={handleContentUpdate}
            placeholder="Start writing your passage content..."
            className="min-h-[350px]"
          />
        </div>
      </div>

      <div className="flex justify-end space-x-2">
        {onCancel && (
          <Button variant="outline" onClick={onCancel} disabled={isLoading}>
            Cancel
          </Button>
        )}
        <Button onClick={handleSave} disabled={isLoading || !title.trim()}>
          {isLoading ? "Saving..." : "Save Passage"}
        </Button>
      </div>
    </div>
  );
};
