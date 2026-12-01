import { Task } from "@/models/task.model";
import {
  ArrowBigRightIcon,
  HammerIcon,
  LucideIcon,
  NotebookPenIcon,
  PackageIcon,
  SearchCheckIcon,
} from "lucide-react";

export interface StatusGroup {
  name: Task["status"];
  label: string;
  icon: LucideIcon;
  textColor: string;
  decorationColor: string;
  secondaryColor: string;
}

export const STATUSES: StatusGroup[] = [
  {
    name: "planning",
    label: "予定",
    icon: NotebookPenIcon,
    textColor: "text-neutral-700",
    decorationColor: "shadow-neutral-200 ring-neutral-200",
    secondaryColor: "bg-neutral-50",
  },
  {
    name: "thisweek",
    label: "今週やること",
    icon: ArrowBigRightIcon,
    textColor: "text-rose-700",
    decorationColor: "shadow-rose-200 ring-rose-200",
    secondaryColor: "bg-rose-50",
  },
  {
    name: "wip",
    label: "作業中",
    icon: HammerIcon,
    textColor: "text-amber-700",
    decorationColor: "shadow-amber-200 ring-amber-200",
    secondaryColor: "bg-amber-50",
  },
  {
    name: "reviewing",
    label: "レビュー中",
    icon: SearchCheckIcon,
    textColor: "text-blue-700",
    decorationColor: "shadow-blue-200 ring-blue-200",
    secondaryColor: "bg-blue-50",
  },
  {
    name: "delivering",
    label: "検収中",
    icon: PackageIcon,
    textColor: "text-green-700",
    decorationColor: "shadow-green-200 ring-green-200",
    secondaryColor: "bg-green-50",
  },
];
