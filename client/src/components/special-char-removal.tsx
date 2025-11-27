import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Copy, Check, Eraser } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface SpecialCharRemovalProps {
  originalText: string;
  cleanedText: string;
  showComparison: boolean;
  onToggle: (show: boolean) => void;
}

export function SpecialCharRemoval({
  originalText,
  cleanedText,
  showComparison,
  onToggle,
}: SpecialCharRemovalProps) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = async () => {
    if (!cleanedText) return;

    try {
      await navigator.clipboard.writeText(cleanedText);
      setCopied(true);
      toast({
        title: "Copied!",
        description: "Cleaned text copied to clipboard",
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

  const specialCharsRemoved = originalText.length - cleanedText.length;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Eraser className="h-4 w-4 text-muted-foreground" />
          <Label htmlFor="char-removal" className="text-sm font-medium cursor-pointer">
            Remove Special Characters
          </Label>
        </div>
        <Switch
          id="char-removal"
          checked={showComparison}
          onCheckedChange={onToggle}
          disabled={!originalText}
          data-testid="switch-special-char-removal"
        />
      </div>

      {showComparison && originalText && (
        <div className="space-y-3">
          {specialCharsRemoved > 0 && (
            <p className="text-xs text-muted-foreground">
              {specialCharsRemoved} special character{specialCharsRemoved !== 1 ? 's' : ''} removed
            </p>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="border-card-border">
              <CardHeader className="pb-2 pt-3 px-4">
                <CardTitle className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  Original
                </CardTitle>
              </CardHeader>
              <CardContent className="px-4 pb-4">
                <p 
                  className="font-mono text-sm break-words leading-relaxed max-h-32 overflow-y-auto"
                  data-testid="text-original-preview"
                >
                  {originalText.slice(0, 500)}{originalText.length > 500 ? '...' : ''}
                </p>
              </CardContent>
            </Card>

            <Card className="border-card-border">
              <CardHeader className="pb-2 pt-3 px-4 flex-row items-center justify-between">
                <CardTitle className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  Cleaned
                </CardTitle>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={handleCopy}
                  aria-label="Copy cleaned text to clipboard"
                  data-testid="button-copy-cleaned"
                >
                  {copied ? (
                    <Check className="h-3 w-3 text-green-500" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                </Button>
              </CardHeader>
              <CardContent className="px-4 pb-4">
                <p 
                  className="font-mono text-sm break-words leading-relaxed max-h-32 overflow-y-auto"
                  data-testid="text-cleaned-preview"
                >
                  {cleanedText.slice(0, 500)}{cleanedText.length > 500 ? '...' : ''}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
