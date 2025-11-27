import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Copy, Check, Link2, Sparkles, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { untangleUrls } from "@/lib/text-utils";

export function UrlUntangler() {
  const [urlInput, setUrlInput] = useState("");
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const untangledResult = useMemo(() => {
    return untangleUrls(urlInput);
  }, [urlInput]);

  const urlCount = useMemo(() => {
    return urlInput.split('\n').filter(line => line.trim()).length;
  }, [urlInput]);

  const wordCount = useMemo(() => {
    if (!untangledResult) return 0;
    return untangledResult.split(/\s+/).filter(w => w).length;
  }, [untangledResult]);

  const handleCopy = async () => {
    if (!untangledResult) return;

    try {
      await navigator.clipboard.writeText(untangledResult);
      setCopied(true);
      toast({
        title: "Copied!",
        description: "Untangled words copied to clipboard",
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

  const handleClear = () => {
    setUrlInput("");
  };

  return (
    <Card className="border-card-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <Link2 className="h-5 w-5 text-muted-foreground" />
          URL Untangler
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="relative">
          <Textarea
            placeholder="Paste URLs here (one per line)...&#10;&#10;Example:&#10;https://www.example-website.com/products/new-item&#10;https://blog.mysite.io/articles/great-article"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            className="min-h-[120px] resize-none font-mono text-sm leading-relaxed"
            data-testid="textarea-url-input"
          />
          {urlInput && (
            <Button
              size="icon"
              variant="ghost"
              className="absolute top-2 right-2 h-7 w-7"
              onClick={handleClear}
              data-testid="button-clear-urls"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          )}
        </div>

        {urlInput && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Badge variant="secondary" className="text-xs">
              {urlCount} URL{urlCount !== 1 ? 's' : ''}
            </Badge>
            {untangledResult && (
              <Badge variant="secondary" className="text-xs">
                {wordCount} word{wordCount !== 1 ? 's' : ''} extracted
              </Badge>
            )}
          </div>
        )}

        {untangledResult && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <Sparkles className="h-4 w-4" />
                <span>Core Words</span>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={handleCopy}
                data-testid="button-copy-untangled"
              >
                {copied ? (
                  <Check className="h-4 w-4 mr-1.5 text-green-500" />
                ) : (
                  <Copy className="h-4 w-4 mr-1.5" />
                )}
                Copy
              </Button>
            </div>
            <div className="p-4 bg-muted/50 rounded-lg border">
              <p
                className="text-sm font-mono leading-relaxed whitespace-pre-wrap break-words"
                data-testid="text-untangled-result"
              >
                {untangledResult}
              </p>
            </div>
          </div>
        )}

        {!urlInput && (
          <div className="flex items-center justify-center py-6 text-muted-foreground">
            <div className="text-center">
              <Link2 className="h-10 w-10 mx-auto mb-3 opacity-30" />
              <p className="text-sm">Paste URLs to extract core words</p>
              <p className="text-xs mt-1 opacity-70">
                Removes https, slashes, .com, .net, etc.
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
