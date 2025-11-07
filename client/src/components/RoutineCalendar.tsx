import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface RoutineEvent {
  id: string;
  title: string;
  time: string;
  category: "work" | "health" | "personal";
  completed: boolean;
}

interface RoutineCalendarProps {
  events: RoutineEvent[];
}

const categoryColors = {
  work: "bg-blue-500",
  health: "bg-green-500",
  personal: "bg-purple-500",
};

export function RoutineCalendar({ events }: RoutineCalendarProps) {
  const completedCount = events.filter((e) => e.completed).length;
  const progress = (completedCount / events.length) * 100;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Today's Routine</CardTitle>
        <div className="mt-2">
          <div className="flex justify-between text-sm text-muted-foreground mb-2">
            <span>Progress</span>
            <span data-testid="text-routine-progress">
              {completedCount}/{events.length} completed
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {events.map((event) => (
          <div
            key={event.id}
            className={`flex items-center gap-3 p-3 rounded-md border ${
              event.completed ? "opacity-60" : ""
            } hover-elevate`}
            data-testid={`routine-${event.id}`}
          >
            <div className={`w-1 h-12 rounded-full ${categoryColors[event.category]}`} />
            <div className="flex-1">
              <div className={`font-medium ${event.completed ? "line-through" : ""}`}>
                {event.title}
              </div>
              <div className="text-sm text-muted-foreground">{event.time}</div>
            </div>
            <Badge variant={event.completed ? "secondary" : "default"}>
              {event.category}
            </Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
