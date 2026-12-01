import { STATUSES } from "@/consts/constValues";
import { Task } from "@/models/task.model";

interface StatusIconProps {
  status: Task["status"];
}

export default function StatusIcon({ status }: StatusIconProps) {
  const statusGroup = STATUSES.find((s) => s.name === status);
  if (!statusGroup) return null;

  const Icon = statusGroup.icon;
  return <Icon className={statusGroup.textColor} />;
}
