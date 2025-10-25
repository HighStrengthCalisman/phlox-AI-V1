import { cn } from "@/lib/utils";
import { BotMessageSquare } from "lucide-react";

type LogoProps = {
  className?: string;
  iconOnly?: boolean;
};

export function Logo({ className, iconOnly = false }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <BotMessageSquare className="h-8 w-8 text-primary" />
      {!iconOnly && (
        <span className="text-2xl font-wordmark text-white icon-gradient">
          Aifluence
        </span>
      )}
    </div>
  );
}
