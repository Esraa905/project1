import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: LucideIcon;
  trend?: "up" | "down" | "stable";
  testId?: string;
}

export function MetricCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  testId,
}: MetricCardProps) {
  const trendColors = {
    up: "text-red-500",
    down: "text-green-500",
    stable: "text-muted-foreground",
  };

  return (
    <Card data-testid={testId}>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold font-mono" data-testid={`${testId}-value`}>
          {value}
        </div>
        {subtitle && (
          <p
            className={`text-xs ${trend ? trendColors[trend] : "text-muted-foreground"} mt-1`}
            data-testid={`${testId}-subtitle`}
          >
            {subtitle}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
