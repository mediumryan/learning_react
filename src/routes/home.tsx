// atoms
import { useAtomValue, useSetAtom } from "jotai";
import { currentUserAtom } from "~/data/userData";
import { isLoadingAtom } from "~/data/commonData";
// shadcn/ui
import { Separator } from "~/components/ui/separator";
// components
import HomeSelectCourse from "~/components/Home/HomeSelectCourse";
import HomeNotice from "~/components/Home/HomeNotice";
import HomeBottom from "~/components/Home/HomeBottom";
// icons
import { FaReact } from "react-icons/fa";
// styles
import { H1_STYLE, H3_STYLE } from "~/style/commonStyle";
import { SEPERATOR_STYLE } from "~/style/homeStyle";
// i18n
import { useTranslation } from "react-i18next";
import { useEffect } from "react";

export default function Home() {
  const { t } = useTranslation();

  const currentUser = useAtomValue(currentUserAtom);

  const setIsLoading = useSetAtom(isLoadingAtom);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  return (
    <div className="px-4 md:px-8 pt-14 md:pt-8 pb-4 md:pb-8 min-h-screen flex flex-col justify-between items-center gap-2 bg-muted/40">
      {/* 메인화면 - 헤더 */}
      <h1 className={`${H1_STYLE}` + " flex items-center gap-3 tracking-wide"}>
        <FaReact id="react-icon" className="text-blue-600 dark:text-blue-400 animate-spin" />
        <span>React Learning</span>
      </h1>

      <Separator className={SEPERATOR_STYLE} />

      {/* 메인화면 - 환영인사 & 강의코스 선택 */}
      {currentUser && (
        <>
          <h3 className={`${H3_STYLE}`}>
            {t("home_message.welcome")} {currentUser?.name}!
          </h3>
          <HomeSelectCourse />
        </>
      )}

      <Separator className={SEPERATOR_STYLE} />

      {/* 메인화면 - 공지사항 */}
      <HomeNotice />

      <Separator className={SEPERATOR_STYLE} />

      {/* 메인화면 - 버튼그룹 */}
      <HomeBottom />
    </div>
  );
}
