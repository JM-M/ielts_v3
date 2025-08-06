declare module "autosize-input" {
  interface AutosizeInputOptions {
    minWidth?: boolean;
  }

  function autosizeInput(
    element: HTMLInputElement,
    options?: AutosizeInputOptions,
  ): () => void;

  export = autosizeInput;
}
