import { MedicationList } from "../MedicationList";

const mockMedications = [
  { id: "1", name: "Lisinopril", dosage: "10mg", time: "8:00 AM", taken: true },
  { id: "2", name: "Amlodipine", dosage: "5mg", time: "8:00 AM", taken: false },
  { id: "3", name: "Aspirin", dosage: "81mg", time: "8:00 PM", taken: false },
];

export default function MedicationListExample() {
  return (
    <div className="p-8 bg-background">
      <MedicationList
        medications={mockMedications}
        onToggle={(id) => console.log("Toggled:", id)}
        onAdd={() => console.log("Add clicked")}
      />
    </div>
  );
}
