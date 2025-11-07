import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Frown, Meh, Smile } from "lucide-react";

const stressLevels = [
  { level: 1, label: "Calm", icon: Smile, color: "text-green-500" },
  { level: 2, label: "Relaxed", icon: Smile, color: "text-green-500" },
  { level: 3, label: "Good", icon: Smile, color: "text-green-400" },
  { level: 4, label: "Neutral", icon: Meh, color: "text-yellow-500" },
  { level: 5, label: "Mild", icon: Meh, color: "text-yellow-500" },
  { level: 6, label: "Moderate", icon: Meh, color: "text-orange-400" },
  { level: 7, label: "Elevated", icon: Frown, color: "text-orange-500" },
  { level: 8, label: "High", icon: Frown, color: "text-red-400" },
  { level: 9, label: "Very High", icon: Frown, color: "text-red-500" },
  { level: 10, label: "Extreme", icon: Frown, color: "text-red-600" },
];

export function StressTracker() {
  const [selected, setSelected] = useState<number | null>(null);

  const handleSelect = (level: number) => {
    setSelected(level);
    console.log(`Stress level ${level} selected`);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">How are you feeling today?</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-5 gap-2">
          {stressLevels.map(({ level, label, icon: Icon, color }) => (
            <Button
              key={level}
              variant={selected === level ? "default" : "outline"}
              className="flex flex-col h-auto py-3 px-2"
              onClick={() => handleSelect(level)}
              data-testid={`button-stress-${level}`}
            >
              <Icon className={`h-5 w-5 mb-1 ${selected === level ? "" : color}`} />
              <span className="text-xs font-semibold">{level}</span>
              <span className="text-xs mt-1">{label}</span>
            </Button>
          ))}
        </div>
        {selected && (
          <div className="text-sm text-muted-foreground text-center" data-testid="text-stress-selected">
            You selected stress level: {selected}/10 - {stressLevels[selected - 1].label}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
