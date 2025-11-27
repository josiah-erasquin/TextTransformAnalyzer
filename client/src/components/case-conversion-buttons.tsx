import { Button } from "@/components/ui/button";
import { Copy, Check, Type } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import type { CaseType } from "@shared/schema";

interface CaseConversionButtonsProps {
  onConvert: (type: CaseType) => void;
  activeType: CaseType | null;
  convertedText: string;
  disabled?: boolean;
}

const CASE_OPTIONS: { type: CaseType; label: string; description: string }[] = [
  { type: "sentence", label: "Sentence case", description: "First letter capitalized" },
  { type: "lower", label: "lower case", description: "all lowercase" },
  { type: "upper", label: "UPPER CASE", description: "ALL UPPERCASE" },
  { type: "capitalized", label: "Capitalized Case", description: "Each Word Capitalized" },
  { type: "title", label: "Title Case", description: "Title Rules Applied" },
];

export function CaseConversionButtons({ 
  onConvert, 
  activeType, 
  convertedText,
  disabled = false 
}: CaseConversionButtonsProps) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = async () => {
    if (!convertedText) return;
    
    try {
      await navigator.clipboard.writeText(convertedText);
      setCopied(true);
      toast({
        title: "Copied!",
        description: "Converted text copied to clipboard",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({
        title: "Copy failed",
        description: "Unable to copy to clipboard",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-3">
        <Type className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm font-medium">Case Conversion</span>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
        {CASE_OPTIONS.map((option) => (
          <Button
            key={option.type}
            variant={activeType === option.type ? "default" : "outline"}
            size="sm"
            onClick={() => onConvert(option.type)}
            disabled={disabled}
            className="text-xs sm:text-sm whitespace-nowrap"
            data-testid={`button-case-${option.type}`}
          >
            {option.label}
          </Button>
        ))}
      </div>

      {activeType && convertedText && (
        <div className="relative mt-4 p-4 bg-muted/50 rounded-lg border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
              {CASE_OPTIONS.find((o) => o.type === activeType)?.label}
            </span>
            <Button
              size="icon"
              variant="ghost"
              onClick={handleCopy}
              aria-label="Copy converted text to clipboard"
              data-testid="button-copy-converted"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-green-500" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </Button>
          </div>
          <p 
            className="font-mono text-sm break-words leading-relaxed max-h-32 overflow-y-auto"
            data-testid="text-converted-result"
          >
            {convertedText}
          </p>
        </div>
      )}
    </div>
  );
}
