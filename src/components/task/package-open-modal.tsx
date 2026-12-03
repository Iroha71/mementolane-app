import { useEffect, useEffectEvent, useState } from "react";
import { PackageIcon, PackageOpenIcon } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "../ui/dialog";

// モーダルを開いてから、荷物が閉じる（アイコンが切り替わる）までの時間。
const ICON_SWITCH_DELAY_MS = 500;
// アイコンが切り替わってから、ダイアログを閉じるまでの時間。
// 切り替えアニメーション（duration-300）の完了後に、少し余韻を残す長さにする。
const DIALOG_CLOSE_DELAY_MS = 800;

interface PackageOpenModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface PackageAnimationProps {
  onFinished: () => void;
}

// モーダルを閉じるたびにアンマウントされるため、開くたびに開いた状態から始まる。
function PackageAnimation({ onFinished }: PackageAnimationProps) {
  const [isPackageClosed, setIsPackageClosed] = useState(false);
  // 親の再レンダリングでタイマーがリセットされないよう、最新のコールバックだけを参照する。
  const finish = useEffectEvent(onFinished);

  useEffect(() => {
    const timer = setTimeout(
      () => setIsPackageClosed(true),
      ICON_SWITCH_DELAY_MS,
    );
    return () => clearTimeout(timer);
  }, []);

  // DIALOG_CLOSE_DELAY_MS経過後にダイアログを閉じる処理
  // isPackageClosedがtrueになった後に実行が始まる
  useEffect(() => {
    if (!isPackageClosed) return;
    const timer = setTimeout(() => finish(), DIALOG_CLOSE_DELAY_MS);
    return () => clearTimeout(timer);
  }, [isPackageClosed]);

  return isPackageClosed ? (
    <PackageIcon className="size-24 animate-in text-green-700 duration-300 fade-in-0 zoom-in-50" />
  ) : (
    <PackageOpenIcon className="size-24 text-green-700" />
  );
}

export default function PackageOpenModal({
  open,
  onOpenChange,
}: PackageOpenModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xs">
        <DialogTitle className="sr-only">タスクを更新しました</DialogTitle>
        <div className="flex justify-center py-6">
          <PackageAnimation onFinished={() => onOpenChange(false)} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
