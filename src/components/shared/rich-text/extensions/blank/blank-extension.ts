import { Node } from "@tiptap/core";
import { ReactNodeViewRenderer } from "@tiptap/react";

export const createBlankExtension = (component: any) => {
  return Node.create({
    name: "blank",
    group: "inline",
    inline: true,
    atom: true,

    addAttributes() {
      return {
        questionNumber: {
          default: 1,
        },
        placeholder: {
          default: null,
        },
      };
    },

    parseHTML() {
      return [
        {
          tag: 'span[data-type="blank"]',
        },
      ];
    },

    renderHTML({ HTMLAttributes }) {
      return ["span", { "data-type": "blank", ...HTMLAttributes }];
    },

    addNodeView() {
      return ReactNodeViewRenderer(component);
    },
  });
};
