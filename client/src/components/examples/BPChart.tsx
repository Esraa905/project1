import { BPChart } from "../BPChart";

const mockData = [
  { date: "Mon", systolic: 125, diastolic: 82 },
  { date: "Tue", systolic: 128, diastolic: 85 },
  { date: "Wed", systolic: 122, diastolic: 80 },
  { date: "Thu", systolic: 120, diastolic: 78 },
  { date: "Fri", systolic: 118, diastolic: 76 },
  { date: "Sat", systolic: 116, diastolic: 75 },
  { date: "Sun", systolic: 115, diastolic: 74 },
];

export default function BPChartExample() {
  return (
    <div className="p-8 bg-background">
      <BPChart data={mockData} />
    </div>
  );
}
