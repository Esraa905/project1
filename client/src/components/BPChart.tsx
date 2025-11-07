import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, ReferenceLine } from "recharts";
import { useState } from "react";

interface BPReading {
  date: string;
  systolic: number;
  diastolic: number;
}

interface BPChartProps {
  data: BPReading[];
}

export function BPChart({ data }: BPChartProps) {
  const [range, setRange] = useState<"7D" | "30D" | "90D">("7D");

  const filterData = () => {
    const days = range === "7D" ? 7 : range === "30D" ? 30 : 90;
    return data.slice(-days);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 space-y-0 pb-2">
        <CardTitle className="text-lg font-semibold">Blood Pressure Trends</CardTitle>
        <div className="flex gap-2">
          <Button
            variant={range === "7D" ? "default" : "outline"}
            size="sm"
            onClick={() => setRange("7D")}
            data-testid="button-range-7d"
          >
            7D
          </Button>
          <Button
            variant={range === "30D" ? "default" : "outline"}
            size="sm"
            onClick={() => setRange("30D")}
            data-testid="button-range-30d"
          >
            30D
          </Button>
          <Button
            variant={range === "90D" ? "default" : "outline"}
            size="sm"
            onClick={() => setRange("90D")}
            data-testid="button-range-90d"
          >
            90D
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-4">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={filterData()}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
            <XAxis 
              dataKey="date" 
              className="text-xs"
              stroke="hsl(var(--muted-foreground))"
            />
            <YAxis 
              domain={[60, 180]}
              className="text-xs"
              stroke="hsl(var(--muted-foreground))"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--popover))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "var(--radius)",
              }}
            />
            <ReferenceLine y={120} stroke="hsl(var(--destructive))" strokeDasharray="3 3" />
            <ReferenceLine y={80} stroke="hsl(var(--destructive))" strokeDasharray="3 3" />
            <Line
              type="monotone"
              dataKey="systolic"
              stroke="hsl(var(--chart-1))"
              strokeWidth={2}
              name="Systolic"
              dot={{ fill: "hsl(var(--chart-1))" }}
            />
            <Line
              type="monotone"
              dataKey="diastolic"
              stroke="hsl(var(--chart-2))"
              strokeWidth={2}
              name="Diastolic"
              dot={{ fill: "hsl(var(--chart-2))" }}
            />
          </LineChart>
        </ResponsiveContainer>
        <div className="mt-4 flex gap-4 text-xs text-muted-foreground justify-center">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-chart-1"></div>
            <span>Systolic</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-chart-2"></div>
            <span>Diastolic</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
