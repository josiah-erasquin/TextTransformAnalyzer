import { useMemo } from "react";
import type { WordCloudItem } from "@shared/schema";

interface WordCloudProps {
  data: WordCloudItem[];
  className?: string;
}

const COLORS = [
  "hsl(217, 91%, 45%)",
  "hsl(142, 76%, 36%)",
  "hsl(271, 81%, 56%)",
  "hsl(32, 95%, 44%)",
  "hsl(340, 82%, 52%)",
  "hsl(199, 89%, 48%)",
  "hsl(280, 65%, 60%)",
  "hsl(16, 80%, 50%)",
];

function getRandomColor(index: number): string {
  return COLORS[index % COLORS.length];
}

function calculateFontSize(value: number, maxValue: number, minValue: number): number {
  const minSize = 12;
  const maxSize = 56;
  
  if (maxValue === minValue) return (minSize + maxSize) / 2;
  
  const normalized = (value - minValue) / (maxValue - minValue);
  return minSize + normalized * (maxSize - minSize);
}

export function WordCloud({ data, className = "" }: WordCloudProps) {
  const processedWords = useMemo(() => {
    if (!data || data.length === 0) return [];
    
    const maxValue = Math.max(...data.map((d) => d.value));
    const minValue = Math.min(...data.map((d) => d.value));
    
    return data.slice(0, 60).map((item, index) => ({
      ...item,
      fontSize: calculateFontSize(item.value, maxValue, minValue),
      color: getRandomColor(index),
      rotation: Math.random() > 0.7 ? (Math.random() > 0.5 ? 90 : -90) : 0,
    }));
  }, [data]);

  if (!data || data.length === 0) {
    return (
      <div className={`flex items-center justify-center h-80 text-muted-foreground ${className}`}>
        <div className="text-center">
          <div className="text-4xl mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </div>
          <p className="text-sm">Enter text to generate word cloud</p>
        </div>
      </div>
    );
  }

  return (
    <div 
      className={`relative w-full h-80 overflow-hidden rounded-lg ${className}`}
      data-testid="word-cloud-container"
    >
      <div className="absolute inset-0 flex flex-wrap items-center justify-center gap-2 p-6">
        {processedWords.map((word, index) => (
          <span
            key={`${word.text}-${index}`}
            className="inline-block cursor-default transition-all duration-200 hover:scale-110 hover:opacity-80"
            style={{
              fontSize: `${word.fontSize}px`,
              color: word.color,
              fontWeight: word.fontSize > 32 ? 700 : word.fontSize > 20 ? 600 : 400,
              lineHeight: 1.2,
              transform: word.rotation !== 0 ? `rotate(${word.rotation}deg)` : undefined,
            }}
            title={`"${word.text}" appears ${word.value} time${word.value !== 1 ? "s" : ""}`}
            data-testid={`word-cloud-word-${word.text}`}
          >
            {word.text}
          </span>
        ))}
      </div>
    </div>
  );
}
