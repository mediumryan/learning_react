import { useState } from "react";
// shadcn/ui
import { Skeleton } from "~/components/ui/skeleton";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTrigger,
  DialogTitle,
} from "~/components/ui/dialog";
// icons
import { ImageIcon, X, ZoomIn } from "lucide-react";
// helpers
import { cn } from "~/lib/utils";

const PostImage = ({ src, title }: { src: string; title: string }) => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <Dialog>
      {/* 1. 트리거: 클릭할 수 있는 프리뷰 이미지 */}
      <DialogTrigger asChild>
        <div className="overflow-hidden rounded-md relative bg-muted cursor-pointer group min-h-48">
          {isLoading && (
            <Skeleton className="absolute inset-0 h-full w-full flex items-center justify-center">
              <ImageIcon className="h-10 w-10 text-muted-foreground/20" />
            </Skeleton>
          )}

          {/* 호버 시 나타나는 돋보기 아이콘 효과 */}
          {!isLoading && (
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
              <ZoomIn className="text-white w-8 h-8" />
            </div>
          )}

          <img
            src={src}
            alt={title}
            className={cn(
              "h-full w-full object-cover transition-all duration-300 group-hover:scale-105",
              isLoading ? "opacity-0" : "opacity-100",
            )}
            onLoad={() => setIsLoading(false)}
          />
        </div>
      </DialogTrigger>

      {/* 2. 확대된 이미지 내용 */}
      <DialogContent
        // 이미지 크기에 맞춰 내용을 줄여 이미지 바깥을 탭하면 오버레이로 닫히도록 합니다.
        className="max-w-[90vw] sm:max-w-[90vw] w-fit p-0 border-none bg-transparent shadow-none outline-none"
        showCloseButton={false}
        aria-describedby={title}
      >
        <DialogTitle className="sr-only">{title} Zoomed-in</DialogTitle>

        <div className="relative">
          <img
            src={src}
            alt={title}
            className="w-auto h-auto max-w-[90vw] max-h-[80vh] bg-white object-contain rounded-lg shadow-2xl"
          />
          <DialogClose
            aria-label="Close"
            className="absolute top-2 right-2 rounded-full bg-background/90 text-foreground border border-border p-1.5 shadow-md hover:bg-background transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          >
            <X className="h-4 w-4" />
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PostImage;
