import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import type { WordFrequency } from "@shared/schema";

interface WordFrequencyListProps {
  frequencies: WordFrequency[];
  maxDisplay?: number;
}

export function WordFrequencyList({ frequencies, maxDisplay = 50 }: WordFrequencyListProps) {
  const displayFrequencies = frequencies.slice(0, maxDisplay);
  const maxCount = displayFrequencies.length > 0 ? displayFrequencies[0].count : 1;

  if (frequencies.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-muted-foreground">
        <div className="text-center">
          <div className="text-4xl mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <p className="text-sm">Enter text to see word frequencies</p>
        </div>
      </div>
    );
  }

  return (
    <ScrollArea className="h-80" data-testid="word-frequency-list">
      <div className="space-y-1.5 pr-4">
        {displayFrequencies.map((item, index) => (
          <div
            key={`${item.word}-${index}`}
            className="group flex items-center gap-3 p-2 rounded-md hover-elevate transition-colors"
            data-testid={`word-frequency-item-${item.word}`}
          >
            <span className="text-xs text-muted-foreground font-mono w-6 text-right shrink-0">
              {index + 1}
            </span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-medium text-sm truncate">{item.word}</span>
                <Badge variant="secondary" className="shrink-0 text-xs font-mono">
                  {item.count}
                </Badge>
              </div>
              <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-500"
                  style={{ width: `${(item.count / maxCount) * 100}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
