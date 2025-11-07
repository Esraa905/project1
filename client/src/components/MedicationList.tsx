import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Plus } from "lucide-react";
import { useState } from "react";

interface Medication {
  id: string;
  name: string;
  dosage: string;
  time: string;
  taken: boolean;
}

interface MedicationListProps {
  medications: Medication[];
  onToggle?: (id: string) => void;
  onAdd?: () => void;
}

export function MedicationList({ medications, onToggle, onAdd }: MedicationListProps) {
  const [meds, setMeds] = useState(medications);

  const handleToggle = (id: string) => {
    setMeds((prev) =>
      prev.map((med) =>
        med.id === id ? { ...med, taken: !med.taken } : med
      )
    );
    onToggle?.(id);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 space-y-0 pb-2">
        <CardTitle className="text-lg font-semibold">Today's Medications</CardTitle>
        <Button size="sm" onClick={onAdd} data-testid="button-add-medication">
          <Plus className="h-4 w-4 mr-1" />
          Add
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {meds.map((med) => (
          <div
            key={med.id}
            className="flex items-center gap-4 p-4 rounded-md border hover-elevate"
            data-testid={`medication-${med.id}`}
          >
            <Checkbox
              checked={med.taken}
              onCheckedChange={() => handleToggle(med.id)}
              data-testid={`checkbox-medication-${med.id}`}
            />
            <div className="flex-1">
              <div className="font-medium">{med.name}</div>
              <div className="text-sm text-muted-foreground">{med.dosage}</div>
            </div>
            <Badge variant="secondary" data-testid={`badge-time-${med.id}`}>
              {med.time}
            </Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
