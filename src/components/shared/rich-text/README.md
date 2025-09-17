# Rich Text Components

This directory contains shared rich text components built on top of Tiptap that can be used throughout the application.

## Components

### RichTextEditor

A fully editable rich text editor with toolbar and custom extensions.

```tsx
import { RichTextEditor } from "@/components/shared/rich-text";

<RichTextEditor
  content={jsonContent}
  onUpdate={(newContent) => setContent(newContent)}
  editable={true}
  placeholder="Start typing..."
  showToolbar={true}
  context={extensionContext}
/>;
```

### RichTextViewer

A read-only viewer for displaying rich text content with highlighting support.

```tsx
import { RichTextViewer } from "@/components/shared/rich-text";

<RichTextViewer
  content={jsonContent}
  highlights={highlightArray}
  context={extensionContext}
  questionStart={1}
/>;
```

## Extensions

### Blank Extension

Creates interactive blank fields for fill-in-the-blank questions.

### Select Extension

Creates dropdown select fields for multiple choice questions.

## Context System

The components use an `ExtensionContext` to provide app-specific functionality:

```tsx
const context: ExtensionContext = {
  mode: "test" | "review" | "edit",
  questionId: "question-id",
  onQuestionFocus: (questionNumber) => {},
  getAnswer: (questionId, questionNumber) => {},
  setAnswer: (questionId, questionNumber, value) => {},
  isAnswerCorrect: (questionId, questionNumber) => boolean,
  getAnswerKey: (questionId, questionNumber) => {},
};
```

## Modes

- **edit**: Full editing capabilities with toolbar
- **test**: Interactive mode for taking tests (blanks and selects are editable)
- **review**: Display mode with answer feedback (shows correct answers)

## Usage in Different Modules

### Test Module (existing usage)

The test module wrapper automatically provides the correct context:

```tsx
import { RichText } from "@/modules/test/ui/components/rich-text";

<RichText content={content} highlights={highlights} />;
```

### Admin Module (for content creation)

```tsx
import { RichTextEditor } from "@/components/shared/rich-text";

<RichTextEditor
  content={content}
  onUpdate={setContent}
  editable={true}
  context={{ mode: "edit" }}
/>;
```

### Dashboard Module (for content preview)

```tsx
import { RichTextViewer } from "@/components/shared/rich-text";

<RichTextViewer content={content} context={{ mode: "review" }} />;
```

## File Structure

```
src/components/shared/rich-text/
├── components/
│   ├── rich-text-editor.tsx    # Editable editor component
│   ├── rich-text-viewer.tsx    # Read-only viewer component
│   └── toolbar.tsx             # Editor toolbar
├── extensions/
│   ├── blank/
│   │   ├── blank-extension.ts
│   │   └── blank-component.tsx
│   ├── select/
│   │   ├── select-extension.ts
│   │   └── select-component.tsx
│   └── index.ts
├── types.ts                    # TypeScript definitions
├── styles.css                  # Component styles
├── index.ts                    # Main exports
├── example.tsx                 # Usage examples
└── README.md                   # This file
```

## Styling

The components include default styles in `styles.css`. The styles are automatically imported when you import from the main index file.

## Dependencies

- @tiptap/core
- @tiptap/react
- @tiptap/starter-kit
- @tiptap/extension-highlight
- @tiptap/extension-underline
- @tiptap/static-renderer
- lucide-react (for toolbar icons)
