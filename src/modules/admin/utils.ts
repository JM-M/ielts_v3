import {
  LISTENING_PARTS,
  READING_PARTS,
  SPEAKING_PARTS,
  WRITING_TYPES,
} from "@/modules/test/constants";
import { ComponentName } from "@/modules/test/types";

export const getParts = (component: ComponentName) => {
  if (component === "reading") {
    return READING_PARTS;
  } else if (component === "writing") {
    return WRITING_TYPES;
  } else if (component === "speaking") {
    return SPEAKING_PARTS;
  } else if (component === "listening") {
    return LISTENING_PARTS;
  }
  return [];
};
