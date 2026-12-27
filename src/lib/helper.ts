import type { Content } from "~/data/contentData";
import type { Course, Grade, User } from "~/data/userData";
import type { PostType } from "~/data/postData";
import { deleteObject, ref } from "firebase/storage";
import { storage } from "~/lib/firebase";

interface GradeInfo {
  nextGrade: Grade | "Max";
  maxExp: number;
  minExp: number;
  color: string;
  badge: string;
}

export const getFirstContentId = (contentList: Content[]) => {
  if (contentList.length === 0) return null;
  return contentList[0].id;
};

export const getLastContentId = (contentList: Content[]) => {
  if (contentList.length === 0) return null;
  return contentList[contentList.length - 1].id;
};

export const getNextContentId = (contentList: Content[], currentId: string) => {
  const currentLesson = contentList.find((item) => item.id === currentId);
  if (!currentLesson) return null;

  const sameSectionNextLesson = contentList.find(
    (item) =>
      item.section === currentLesson.section &&
      item.order === currentLesson.order + 1,
  );
  if (sameSectionNextLesson) return sameSectionNextLesson.id;
  const nextSectionFirstLesson = contentList.find(
    (item) => item.section === currentLesson.section + 1 && item.order === 0,
  );
  if (nextSectionFirstLesson) return nextSectionFirstLesson.id;
  return null;
};

export const getPreviousContentId = (
  contentList: Content[],
  currentId: string,
) => {
  const currentLesson = contentList.find((item) => item.id === currentId);
  if (!currentLesson) return null;
  const sameSectionPrevLesson = contentList.find(
    (item) =>
      item.section === currentLesson.section &&
      item.order === currentLesson.order - 1,
  );
  if (sameSectionPrevLesson) return sameSectionPrevLesson.id;
  const prevSectionLessons = contentList
    .filter((item) => item.section === currentLesson.section - 1)
    .sort((a, b) => b.order - a.order);
  if (prevSectionLessons.length > 0) return prevSectionLessons[0].id;
  return null;
};

export const mappingTitlebySection = (
  section: number,
  course: Course = "Intermediate",
) => {
  if (course === "Beginner") {
    switch (section) {
      case 1:
        return "Web & HTML Basics";
      case 2:
        return "CSS Basics & Layout";
      case 3:
        return "JavaScript Basics";
      case 4:
        return "DOM & Events";
      default:
        return "";
    }
  }

  switch (section) {
    case 1:
      return "What is React?";
    case 2:
      return "Components & JSX";
    case 3:
      return "State";
    case 4:
      return "Props";
    case 5:
      return "Events";
    case 6:
      return "Form";
    case 7:
      return "Array & Object";
    case 8:
      return "Todo List Project";
    case 9:
      return "Deployment";
    case 10:
      return "Lifecycle & Storages";
    default:
      return "";
  }
};

export const groupContentBySection = (contentList: Content[]) => {
  // section별로 그룹화
  const groupedBySection = Object.values(
    contentList.reduce((acc: Record<number, typeof contentList>, item) => {
      if (!acc[item.section]) acc[item.section] = [];
      acc[item.section].push(item);

      return acc;
    }, {}),
  );

  // 각 섹션 안에서 order 기준으로 정렬 (선택)
  groupedBySection.forEach((sectionArray) => {
    sectionArray.sort((a, b) => a.order - b.order);
  });
  return groupedBySection;
};

export const isCompleteCourse = (
  content: Content,
  currentUser: User | null,
) => {
  if (!currentUser) return false;
  return currentUser.contentStatus.has(content.id);
};

export const checkShortAnswer = (
  correctAnswerString: string,
  userAnswer: string,
) => {
  const possibleAnswers = correctAnswerString
    .split(",,")
    .map((ans) => ans.trim().toLowerCase());

  const normalizedUserAnswer = userAnswer.trim().toLowerCase();

  const isCorrect = possibleAnswers.some((ans) => ans === normalizedUserAnswer);

  // Return the first possible answer for feedback
  const firstCorrectAnswer = possibleAnswers[0] || "";

  return { isCorrect, firstCorrectAnswer };
};

export const GRADE_CONFIG: Record<Grade, GradeInfo> = {
  Bronze: {
    nextGrade: "Silver",
    minExp: 0,
    maxExp: 500,
    color: "text-orange-800",
    badge: "/assets/images/grades/bronze.png",
  },
  Silver: {
    nextGrade: "Gold",
    minExp: 500,
    maxExp: 1200,
    color: "text-slate-400",
    badge: "/assets/images/grades/silver.png",
  },
  Gold: {
    nextGrade: "Platinum",
    minExp: 1200,
    maxExp: 2800,
    color: "text-yellow-500",
    badge: "/assets/images/grades/gold.png",
  },
  Platinum: {
    nextGrade: "Diamond",
    minExp: 2800,
    maxExp: 5000,
    color: "text-purple-400",
    badge: "/assets/images/grades/platinum.png",
  },
  Diamond: {
    nextGrade: "Max",
    minExp: 5000,
    maxExp: 5000,
    color: "text-blue-400",
    badge: "/assets/images/grades/diamond.png",
  },
};

export const calculateGrade = (totalExp: number): Grade => {
  if (totalExp >= 5000) return "Diamond";
  if (totalExp >= 2800) return "Platinum";
  if (totalExp >= 1200) return "Gold";
  if (totalExp >= 500) return "Silver";
  return "Bronze";
};

export const getGradeInfo = (grade: Grade) => GRADE_CONFIG[grade];

export const getProgress = (grade: Grade, exp: number) => {
  const config = GRADE_CONFIG[grade];
  if (grade === "Diamond") return 100;

  const currentRangeExp = exp;
  const totalRangeExp = config.maxExp;

  const result = Math.min(
    Math.max((currentRangeExp / totalRangeExp) * 100, 0),
    100,
  );
  return result;
};

export const getIsLevelUp = (
  currentExp: number,
  earnedExp: number,
): boolean => {
  // 1. 기존 경험치 기준의 등급
  const previousGrade = calculateGrade(currentExp - earnedExp);
  // 2. 경험치를 더한 후의 새로운 등급
  const newGrade = calculateGrade(currentExp);
  // 3. 두 등급이 다르면 승급(Level Up) 성공!
  return previousGrade !== newGrade;
};

export const isNewPost = (post: PostType) => {
  const oneWeekAgo = new Date();
  oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
  return post.createdAt >= oneWeekAgo;
};

export const calculateTotalTime = (section: Content[]) => {
  if (!Array.isArray(section)) return 0;

  return section.reduce((acc, item) => {
    const lectureTime = typeof item.time === "number" ? item.time : 0;
    return acc + lectureTime;
  }, 0);
};

export const getSectionProgress = (
  section: Content[],
  currentUser: User | null,
) => {
  if (!currentUser) return 0;

  const totalContents = section.length;
  const completedContents = section.filter((content) =>
    isCompleteCourse(content, currentUser),
  ).length;
  return totalContents === 0 ? 0 : (completedContents / totalContents) * 100;
};

export const deleteImageByUrl = async (imageUrl: string) => {
  const imageRef = ref(storage, imageUrl);
  await deleteObject(imageRef);
};
