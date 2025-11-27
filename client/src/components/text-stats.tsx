import { Card, CardContent } from "@/components/ui/card";
import { FileText, Hash, Type, LetterText } from "lucide-react";

interface TextStatsProps {
  stats: {
    totalWords: number;
    uniqueWords: number;
    totalCharacters: number;
    totalCharactersNoSpaces: number;
  };
}

export function TextStats({ stats }: TextStatsProps) {
  const statItems = [
    {
      label: "Total Words",
      value: stats.totalWords.toLocaleString(),
      icon: FileText,
      color: "text-chart-1",
    },
    {
      label: "Unique Words",
      value: stats.uniqueWords.toLocaleString(),
      icon: Type,
      color: "text-chart-2",
    },
    {
      label: "Characters",
      value: stats.totalCharacters.toLocaleString(),
      icon: LetterText,
      color: "text-chart-3",
    },
    {
      label: "Characters (no spaces)",
      value: stats.totalCharactersNoSpaces.toLocaleString(),
      icon: Hash,
      color: "text-chart-4",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3" data-testid="text-stats">
      {statItems.map((item) => (
        <Card key={item.label} className="border-card-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-md bg-muted ${item.color}`}>
                <item.icon className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-2xl font-bold tracking-tight" data-testid={`stat-${item.label.toLowerCase().replace(/\s+/g, '-')}`}>
                  {item.value}
                </p>
                <p className="text-xs text-muted-foreground truncate">{item.label}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
