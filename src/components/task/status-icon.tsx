import { STATUSES } from "@/consts/constValues";
import { Task } from "@/models/task.model";
import {
  ArrowBigRight,
  HammerIcon,
  NotebookPenIcon,
  PackageIcon,
  SearchCheckIcon,
} from "lucide-react";

interface StatusIconProps {
  status: Task["status"];
}

export default function StatusIcon({ status }: StatusIconProps) {
  switch (status) {
    case "planning":
      return (
        <NotebookPenIcon
          className={STATUSES.find((s) => s.name === "planning")?.textColor}
        />
      );
    case "thisweek":
      return (
        <ArrowBigRight
          className={STATUSES[1].textColor}
        />
      );
    case "wip":
      return (
        <HammerIcon
          className={STATUSES[2].textColor}
        />
      );
    case "reviewing":
      return (
        <SearchCheckIcon
          className={STATUSES[3].textColor}
        />
      );
    case "delivering":
      return (
        <PackageIcon
          className={STATUSES[4].textColor}
        />
      );
  }
}
