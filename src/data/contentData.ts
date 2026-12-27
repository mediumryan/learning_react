// atoms
import { atom } from "jotai";
import { languageAtom } from "./commonData";
import { currentUserAtom, type Course } from "./userData";
import type { Content } from "./courses/types";
import { reactKoData, reactJaData } from "./courses/reactData";
import { webBasicKoData, webBasicJaData } from "./courses/webBasicData";

export type {
  ContentType,
  BaseContent,
  DescriptiveContent,
  MultipleChoiceQuiz,
  ShortAnswerQuiz,
  Content,
} from "./courses/types";

export const coursesByLanguage: Record<
  Course,
  { ko: Content[]; ja: Content[] }
> = {
  Beginner: {
    ko: webBasicKoData,
    ja: webBasicJaData,
  },
  Intermediate: {
    ko: reactKoData,
    ja: reactJaData,
  },
  Advanced: {
    ko: [],
    ja: [],
  },
};

export const contentsAtom = atom((get) => {
  const lang = get(languageAtom);
  const currentUser = get(currentUserAtom);
  const course: Course = currentUser?.course ?? "Beginner";
  const courseData = coursesByLanguage[course] ?? coursesByLanguage.Beginner;
  return lang === "ja" ? courseData.ja : courseData.ko;
});

export const lectures = {
  ko: reactKoData,
  ja: reactJaData,
};
