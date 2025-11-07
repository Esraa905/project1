import { Activity, Heart, Pill, TrendingDown } from "lucide-react";
import { MetricCard } from "@/components/MetricCard";
import { BPChart } from "@/components/BPChart";
import { MedicationList } from "@/components/MedicationList";
import { StressTracker } from "@/components/StressTracker";
import { RoutineCalendar } from "@/components/RoutineCalendar";
import heroImage from "@assets/generated_images/Calming_wellness_workspace_hero_9e54405c.png";

const mockBPData = [
  { date: "Mon", systolic: 125, diastolic: 82 },
  { date: "Tue", systolic: 128, diastolic: 85 },
  { date: "Wed", systolic: 122, diastolic: 80 },
  { date: "Thu", systolic: 120, diastolic: 78 },
  { date: "Fri", systolic: 118, diastolic: 76 },
  { date: "Sat", systolic: 116, diastolic: 75 },
  { date: "Sun", systolic: 115, diastolic: 74 },
];

const mockMedications = [
  { id: "1", name: "Lisinopril", dosage: "10mg", time: "8:00 AM", taken: true },
  { id: "2", name: "Amlodipine", dosage: "5mg", time: "8:00 AM", taken: true },
  { id: "3", name: "Aspirin", dosage: "81mg", time: "8:00 PM", taken: false },
];

const mockRoutine = [
  { id: "1", title: "Morning Meditation", time: "7:00 AM", category: "health" as const, completed: true },
  { id: "2", title: "Team Meeting", time: "9:30 AM", category: "work" as const, completed: true },
  { id: "3", title: "Lunch Break Walk", time: "12:00 PM", category: "health" as const, completed: false },
  { id: "4", title: "Project Review", time: "2:00 PM", category: "work" as const, completed: false },
  { id: "5", title: "Evening Exercise", time: "6:00 PM", category: "health" as const, completed: false },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background">
      <div
        className="relative h-64 bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${heroImage})`,
        }}
      >
        <div className="text-center text-white">
          <h1 className="text-4xl font-bold mb-2">Welcome to HealthBalance</h1>
          <p className="text-lg opacity-90">Your personal wellness companion</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="Current BP"
            value="115/74"
            subtitle="Normal - Improved by 8%"
            icon={Heart}
            trend="down"
            testId="card-current-bp"
          />
          <MetricCard
            title="Medications"
            value="2/3"
            subtitle="Taken today"
            icon={Pill}
            testId="card-medications"
          />
          <MetricCard
            title="Stress Level"
            value="3/10"
            subtitle="Calm - Keep it up!"
            icon={Activity}
            trend="stable"
            testId="card-stress"
          />
          <MetricCard
            title="Weekly Avg"
            value="120/78"
            subtitle="Down from last week"
            icon={TrendingDown}
            trend="down"
            testId="card-weekly-avg"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <BPChart data={mockBPData} />
          <MedicationList
            medications={mockMedications}
            onToggle={(id) => console.log("Toggled medication:", id)}
            onAdd={() => console.log("Add medication clicked")}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <StressTracker />
          <RoutineCalendar events={mockRoutine} />
        </div>
      </div>
    </div>
  );
}
