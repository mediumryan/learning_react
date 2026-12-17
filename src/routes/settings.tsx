import { useState } from "react";
import { useAtomValue } from "jotai";
import { currentUserAtom } from "~/data/userData";
import { getGradeInfo, getProgress } from "~/lib/helper";
import { H1_STYLE } from "~/style/commonStyle";
import { Card } from "~/components/ui/card";
import { Label } from "~/components/ui/label";
import { Settings } from "lucide-react";
import { Separator } from "~/components/ui/separator";
import { SEPERATOR_STYLE } from "~/style/homeStyle";
import { Avatar, AvatarFallback, AvatarImage } from "~/components/ui/avatar";
import { cn } from "~/lib/utils";
import { Progress } from "~/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "~/components/ui/dialog";
import { useTranslation } from "react-i18next";
import SettingsEditForm from "~/components/Settings/SettingsEditForm";
import { Button } from "~/components/ui/button";
import { toast } from "sonner";
import { CommonAlert } from "~/components/Common/ConfirmDialog";
import { resetUserLearningInfo } from "~/lib/firestore_utils";

const LABEL_WRAPPER_STYLE = "flex items-center justify-between gap-1 mb-2";

export default function SettingsPage() {
  const { t } = useTranslation();

  const currentUser = useAtomValue(currentUserAtom);

  const [showForm, setShowForm] = useState(false);

  const gradeInfo = getGradeInfo(currentUser?.grade || "Bronze");

  const nextGradeColor =
    gradeInfo.nextGrade === "Max"
      ? "text-foreground"
      : getGradeInfo(gradeInfo.nextGrade).color;


  const resetLearningInfo = async () => {
    try {
      await resetUserLearningInfo(currentUser?.uid || "");
      toast.success(t("settings.settings_reset_learning_info_success"));

      const timer = setTimeout(() => {
        window.location.reload();
      }, 500);

      return () => clearTimeout(timer);
    } catch (e) {
      toast.error(t("settings.settings_reset_learning_info_fail"));
      console.error(e);
      return;
    }
    
  };

  return (
    <div className="min-h-screen w-full bg-muted/40 px-8 pb-8 pt-14 md:pt-10 flex flex-col justify-center items-center gap-2">
      {/* 타이틀 */}
      <h1 className={`${H1_STYLE}` + " flex items-center gap-3 tracking-wide"}>
        <Settings id="react-icon" className="text-primary" />
        <span>My Info</span>
      </h1>

      <Separator className={SEPERATOR_STYLE} />

      <Card className="relative w-full max-w-sm p-6 mt-6">
        <div className="flex items-center gap-4">
          <Avatar
            className={cn("w-10 h-10 cursor-default border border-border")}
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
          <Label className="text-lg">
            {currentUser?.name} ({currentUser?.nickname})
          </Label>
        </div>
        {/* email */}
        <div className={LABEL_WRAPPER_STYLE}>
          <Label className="text-lg italic text-muted-foreground">Email</Label>
          <Label className="">{currentUser?.email}</Label>
        </div>
        {/* course */}
        <div className={LABEL_WRAPPER_STYLE}>
          <Label className="text-lg italic text-muted-foreground">Course</Label>
          <Label className="">{currentUser?.course}</Label>
        </div>
        <div className={LABEL_WRAPPER_STYLE}>
          <Label className="text-lg italic text-muted-foreground">Grade</Label>
          <div className="flex flex-col items-end">
            <Label className={gradeInfo.color}>{currentUser?.grade}</Label>
            <Label className="text-xs">
              Next :{" "}
              <span className={nextGradeColor}>{gradeInfo.nextGrade}</span>
            </Label>
          </div>
        </div>
        <div className={LABEL_WRAPPER_STYLE}>
          <Progress
            className="flex-4"
            value={getProgress(
              currentUser?.grade || "Bronze",
              currentUser?.exp || 0,
            )}
          />
          <span className="flex-1 text-xs text-muted-foreground text-right">
            {currentUser?.exp} / {gradeInfo.maxExp}
          </span>
        </div>
        {/* 유저 메달 */}
        {currentUser && (
          <img
            src={gradeInfo.badge}
            alt="user medal"
            className="absolute md:min-w-40 min-w-30 md:h-20 h-15 top-0 md:-right-20 -right-5"
          />
        )}
      </Card>

      <Separator className={SEPERATOR_STYLE} />

      <div className="flex items-center justify-center w-full gap-2">
        {/* 유저 정보 수정 다이얼로그 */}
        <Dialog open={showForm} onOpenChange={setShowForm}>
          <DialogTrigger asChild>
            <Button variant="outline">{t("common.edit")}</Button>
          </DialogTrigger>
          <DialogContent
            aria-describedby={t("settings.settings_dialog_description")}
          >
            <DialogHeader>
              <DialogTitle>{t("settings.settings_edit_title")}</DialogTitle>
            </DialogHeader>

            <SettingsEditForm setShowForm={setShowForm} />
          </DialogContent>
        </Dialog>
        <CommonAlert
                  buttonLabel={
                    t("settings.settings_reset_learning_info")
                  }
                  triggerVariant="destructive"
                  triggerDisabled={false}
                  triggerSize="sm"
                  title={t("settings.settings_reset_learning_info_confirm")}
                  titleWithIcon="warning"
                  cancleButtonLabel={t("common.cancel")}
                  confirmButtonLabel={t("common.yes")}
                  onConfirm={resetLearningInfo}
                />
      </div>
    </div>
  );
}
