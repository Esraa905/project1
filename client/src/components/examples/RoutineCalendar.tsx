import { RoutineCalendar } from "../RoutineCalendar";

const mockRoutine = [
  { id: "1", title: "Morning Meditation", time: "7:00 AM", category: "health" as const, completed: true },
  { id: "2", title: "Team Meeting", time: "9:30 AM", category: "work" as const, completed: true },
  { id: "3", title: "Lunch Break Walk", time: "12:00 PM", category: "health" as const, completed: false },
  { id: "4", title: "Project Review", time: "2:00 PM", category: "work" as const, completed: false },
];

export default function RoutineCalendarExample() {
  return (
    <div className="p-8 bg-background">
      <RoutineCalendar events={mockRoutine} />
    </div>
  );
}
