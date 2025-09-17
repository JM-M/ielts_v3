import { Node } from "@tiptap/core";
import { ReactNodeViewRenderer } from "@tiptap/react";

export const createSelectExtension = (component: any) => {
  return Node.create({
    name: "select",
    group: "inline",
    inline: true,
    atom: true,

    addAttributes() {
      return {
        questionNumber: {
          default: 1,
        },
        options: {
          default: [],
        },
      };
    },

    parseHTML() {
      return [
        {
          tag: 'span[data-type="select"]',
        },
      ];
    },

    renderHTML({ HTMLAttributes }) {
      return ["span", { "data-type": "select", ...HTMLAttributes }];
    },

    addNodeView() {
      return ReactNodeViewRenderer(component);
    },
  });
};
