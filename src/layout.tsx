// react
import { useEffect } from "react";
// react-router
import { useLocation } from "react-router";
// atoms
import { useAtomValue } from "jotai";
import { isLoadingAtom } from "./data/commonData";
// shadcn
import { Toaster } from "~/components/ui/sonner";
// components
import { BackgroundSpinner } from "./components/Common/BackgroundSpinner";
import { CommonFooter } from "./components/Common/CommonFooter";

export default function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const loading = useAtomValue(isLoadingAtom);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // 콘텐츠 페이지는 h-screen 고정 레이아웃(내부 스크롤)이라 푸터가 뷰포트를 밀지 않도록 숨김
  const isContentsPage = pathname.startsWith("/contents");

  return (
    <main className="flex min-h-screen flex-col">
      {/*  */}
      {children}
      {!isContentsPage && <CommonFooter />}
      {loading && <BackgroundSpinner />}
      <Toaster />
    </main>
  );
}
