import { useState, useMemo, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ThemeToggle } from "@/components/theme-toggle";
import { CaseConversionButtons } from "@/components/case-conversion-buttons";
import { SpecialCharRemoval } from "@/components/special-char-removal";
import { UrlUntangler } from "@/components/url-untangler";
import { WordFrequencyList } from "@/components/word-frequency-list";
import { WordCloud } from "@/components/word-cloud";
import { NgramTabs } from "@/components/ngram-tabs";
import { TextStats } from "@/components/text-stats";
import { useToast } from "@/hooks/use-toast";
import { 
  analyzeText, 
  toSentenceCase, 
  toLowerCase, 
  toUpperCase, 
  toCapitalizedCase, 
  toTitleCase,
  removeSpecialCharacters
} from "@/lib/text-utils";
import { Trash2, FileText, BarChart3, Cloud, Braces, Copy, Check } from "lucide-react";
import type { CaseType, TextAnalysisResult } from "@shared/schema";

export default function Home() {
  const [inputText, setInputText] = useState("");
  const [activeCase, setActiveCase] = useState<CaseType | null>(null);
  const [showCharRemoval, setShowCharRemoval] = useState(false);
  const [copiedSection, setCopiedSection] = useState<string | null>(null);
  const { toast } = useToast();

  const analysis = useMemo<TextAnalysisResult | null>(() => {
    if (!inputText.trim()) return null;
    return analyzeText(inputText);
  }, [inputText]);

  const convertedText = useMemo(() => {
    if (!inputText || !activeCase) return "";
    switch (activeCase) {
      case "sentence": return toSentenceCase(inputText);
      case "lower": return toLowerCase(inputText);
      case "upper": return toUpperCase(inputText);
      case "capitalized": return toCapitalizedCase(inputText);
      case "title": return toTitleCase(inputText);
      default: return "";
    }
  }, [inputText, activeCase]);

  const cleanedText = useMemo(() => {
    return removeSpecialCharacters(inputText);
  }, [inputText]);

  const handleCaseConvert = useCallback((type: CaseType) => {
    setActiveCase((prev) => (prev === type ? null : type));
  }, []);

  const handleClear = useCallback(() => {
    setInputText("");
    setActiveCase(null);
    setShowCharRemoval(false);
    toast({
      title: "Cleared",
      description: "All text has been cleared",
    });
  }, [toast]);

  const handleCopySection = useCallback(async (section: string, data: string) => {
    try {
      await navigator.clipboard.writeText(data);
      setCopiedSection(section);
      toast({
        title: "Copied!",
        description: `${section} copied to clipboard`,
      });
      setTimeout(() => setCopiedSection(null), 2000);
    } catch {
      toast({
        title: "Copy failed",
        description: "Unable to copy to clipboard",
        variant: "destructive",
      });
    }
  }, [toast]);

  const wordFrequencyCSV = useMemo(() => {
    if (!analysis) return "";
    return analysis.wordFrequencies
      .map((f) => `${f.word},${f.count},${f.percentage.toFixed(2)}%`)
      .join("\n");
  }, [analysis]);

  const ngramCSV = useMemo(() => {
    if (!analysis) return "";
    const all = [
      ...analysis.ngrams.bigrams,
      ...analysis.ngrams.trigrams,
      ...analysis.ngrams.fourgrams,
      ...analysis.ngrams.fivegrams,
    ];
    return all.map((n) => `"${n.phrase}",${n.count},${n.type}`).join("\n");
  }, [analysis]);

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-14 items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-md bg-primary text-primary-foreground">
                <FileText className="h-5 w-5" />
              </div>
              <h1 className="text-xl font-bold tracking-tight">TextLab</h1>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleClear}
                disabled={!inputText}
                data-testid="button-clear-all"
              >
                <Trash2 className="h-4 w-4 mr-1.5" />
                <span className="hidden sm:inline">Clear All</span>
              </Button>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        {analysis && <TextStats stats={analysis.stats} />}

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-6">
            <Card className="border-card-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <FileText className="h-5 w-5 text-muted-foreground" />
                  Text Input
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative">
                  <Textarea
                    placeholder="Paste or type your text here to analyze..."
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    className="min-h-[200px] lg:min-h-[280px] resize-none font-sans text-base leading-relaxed"
                    data-testid="textarea-input"
                  />
                  <div className="absolute bottom-2 right-2 text-xs text-muted-foreground font-mono bg-background/80 px-1.5 py-0.5 rounded">
                    {inputText.length.toLocaleString()} chars
                  </div>
                </div>

                <CaseConversionButtons
                  onConvert={handleCaseConvert}
                  activeType={activeCase}
                  convertedText={convertedText}
                  disabled={!inputText}
                />

                <div className="pt-2 border-t">
                  <SpecialCharRemoval
                    originalText={inputText}
                    cleanedText={cleanedText}
                    showComparison={showCharRemoval}
                    onToggle={setShowCharRemoval}
                  />
                </div>
              </CardContent>
            </Card>

            <UrlUntangler />
          </div>

          <div className="lg:col-span-7 space-y-6">
            <Card className="border-card-border">
              <CardHeader className="pb-3 flex-row items-center justify-between gap-2 flex-wrap">
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-muted-foreground" />
                  Word Frequency
                </CardTitle>
                {analysis && analysis.wordFrequencies.length > 0 && (
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => handleCopySection("Word frequencies", wordFrequencyCSV)}
                    data-testid="button-copy-frequencies"
                    aria-label="Copy word frequencies to clipboard"
                  >
                    {copiedSection === "Word frequencies" ? (
                      <Check className="h-4 w-4 text-green-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                )}
              </CardHeader>
              <CardContent>
                <WordFrequencyList frequencies={analysis?.wordFrequencies || []} />
              </CardContent>
            </Card>

            <Card className="border-card-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <Cloud className="h-5 w-5 text-muted-foreground" />
                  Word Cloud
                </CardTitle>
              </CardHeader>
              <CardContent>
                <WordCloud data={analysis?.wordCloudData || []} />
              </CardContent>
            </Card>

            <Card className="border-card-border">
              <CardHeader className="pb-3 flex-row items-center justify-between gap-2 flex-wrap">
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <Braces className="h-5 w-5 text-muted-foreground" />
                  Common Phrases (N-grams)
                </CardTitle>
                {analysis && (
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => handleCopySection("N-grams", ngramCSV)}
                    data-testid="button-copy-ngrams"
                    aria-label="Copy n-grams to clipboard"
                  >
                    {copiedSection === "N-grams" ? (
                      <Check className="h-4 w-4 text-green-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                )}
              </CardHeader>
              <CardContent>
                <NgramTabs
                  ngrams={
                    analysis?.ngrams || {
                      bigrams: [],
                      trigrams: [],
                      fourgrams: [],
                      fivegrams: [],
                    }
                  }
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
