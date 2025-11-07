import { MetricCard } from "../MetricCard";
import { Heart } from "lucide-react";

export default function MetricCardExample() {
  return (
    <div className="p-8 bg-background">
      <MetricCard
        title="Current BP"
        value="120/80"
        subtitle="Normal range"
        icon={Heart}
        trend="stable"
        testId="card-example"
      />
    </div>
  );
}
