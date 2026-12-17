// react
import { useEffect, useState } from "react";
// react-router
import { Link, useLocation } from "react-router";
// atoms
import { useAtom, useAtomValue, useSetAtom } from "jotai";
import { currentUserAtom } from "~/data/userData";
import { contentsAtom } from "~/data/contentData";
import { isLoadingAtom } from "~/data/commonData";
// icons
import {
  BookOpen,
  House,
  Languages,
  LogOut,
  MessagesSquare,
  Settings,
  UsersRound,
} from "lucide-react";
// shadcn/ui
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Avatar, AvatarFallback, AvatarImage } from "~/components/ui/avatar";
import { Button } from "../ui/button";
import { toast } from "sonner";
// components
import { LanguageSwitcher } from "./LanguageSwitcher";
import { CommonAlert } from "./ConfirmDialog";
// helpers
import { getFirstContentId, getGradeInfo } from "~/lib/helper";
import { cn } from "~/lib/utils";
// firebase
import { logout } from "~/lib/auth";
// i18n
import { useTranslation } from "react-i18next";

export function HeaderMenu() {
  const { t } = useTranslation();

  const location = useLocation();

  const [nowIAm, setNowIAm] = useState("home");

  const [currentUser, setCurrentUser] = useAtom(currentUserAtom);
  const contents = useAtomValue(contentsAtom);
  const setIsLoading = useSetAtom(isLoadingAtom);

  const gradeInfo = getGradeInfo(currentUser?.grade || "Bronze");

  const [open, setOpen] = useState(false);

  const handleClickContents = () => {
    const isCurrentlyContents = location.pathname.includes("/contents");

    if (!isCurrentlyContents) {
      setIsLoading(true);
    }

    closeMenu();
  };

  const handleClickSignOut = () => {
    logout();
    setCurrentUser(null);
    toast.success(t("auth.logout_message"));
  };

  const closeMenu = () => {
    setOpen(false);
  };

  useEffect(() => {
    const path = location.pathname.split("/")[1];

    console.log("Current path:", path); // 디버깅용 로그

    switch (path) {
      case "":
        setNowIAm("home");
        break;
      case "contents":
        setNowIAm("contents");
        break;
      case "users":
        setNowIAm("users");
        break;
      case "community":
        setNowIAm("community");
        break;
      case "settings":
        setNowIAm("settings");
        break;
      default:
        setNowIAm("");
    }
  }, [location.pathname]);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <div className="fixed md:top-3 top-2 md:right-8 right-4 w-10 h-10 z-50">
          <Avatar
            className={cn("w-10 h-10 cursor-pointer border border-border")}
          >
            {currentUser?.photoURL && (
              <AvatarImage
                src={currentUser.photoURL}
                alt={currentUser.name}
                className="object-cover"
              />
            )}

            <AvatarFallback className="bg-primary text-primary-foreground select-none">
              <span>
                {currentUser?.name
                  ? currentUser?.name.charAt(0).toUpperCase()
                  : "?"}
              </span>
            </AvatarFallback>
          </Avatar>
        </div>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        className="flex flex-col gap-4 items-center justify-center w-24 md:w-32"
      >
        {/* 홈 메뉴 버튼 */}
        <Link to="/" onClick={closeMenu}>
          <Button variant={nowIAm === "home" ? "default" : "ghost"}>
            <House />
          </Button>
        </Link>
        {/* 콘텐츠 메뉴 버튼 */}
        <Link
          to={`/contents/${getFirstContentId(contents ?? [])}`}
          prefetch="intent"
          onClick={handleClickContents}
        >
          <Button variant={nowIAm === "contents" ? "default" : "ghost"}>
            <BookOpen />
          </Button>
        </Link>
        {/* 유저 메뉴 버튼 (관리자만 보이게) */}
        <Link
          to="/users"
          onClick={closeMenu}
          className={`${currentUser?.authority === "user" ? "hidden" : ""}`}
        >
          <Button variant={nowIAm === "users" ? "default" : "ghost"}>
            <UsersRound />
          </Button>
        </Link>
        {/* 커뮤니티 메뉴 버튼 */}
        <Link to="/community" onClick={closeMenu} prefetch="intent">
          <Button variant={nowIAm === "community" ? "default" : "ghost"}>
            <MessagesSquare />
          </Button>
        </Link>
        {/* 언어 선택 버튼 */}
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost">
              <Languages />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-full bg-popover" align="end">
            <LanguageSwitcher />
          </PopoverContent>
        </Popover>

        <Link to="/settings" onClick={closeMenu}>
          <Button variant={nowIAm === "settings" ? "default" : "ghost"}>
            <Settings />
          </Button>
        </Link>

        {/* 로그아웃 버튼 */}
        <CommonAlert
          buttonLabel={<LogOut />}
          triggerVariant="ghost"
          triggerDisabled={false}
          triggerSize="sm"
          title={t("auth.logout_confirm")}
          titleWithIcon="warning"
          cancleButtonLabel={t("common.cancel")}
          confirmButtonLabel={t("common.yes")}
          onConfirm={handleClickSignOut}
        />

        {/* 유저 메달 */}
        {currentUser && (
          <img
            src={gradeInfo.badge}
            alt="user medal"
            className="w-full h-auto object-contain select-none pointer-events-none"
          />
        )}
      </PopoverContent>
    </Popover>
  );
}
