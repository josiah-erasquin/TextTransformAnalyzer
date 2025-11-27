import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import type { NgramPhrase } from "@shared/schema";

interface NgramTabsProps {
  ngrams: {
    bigrams: NgramPhrase[];
    trigrams: NgramPhrase[];
    fourgrams: NgramPhrase[];
    fivegrams: NgramPhrase[];
  };
}

function NgramList({ phrases }: { phrases: NgramPhrase[] }) {
  if (phrases.length === 0) {
    return (
      <div className="flex items-center justify-center h-48 text-muted-foreground">
        <div className="text-center">
          <p className="text-sm">No repeated phrases found</p>
          <p className="text-xs mt-1 opacity-70">Try adding more text</p>
        </div>
      </div>
    );
  }

  const maxCount = phrases[0]?.count || 1;

  return (
    <ScrollArea className="h-64">
      <div className="space-y-1.5 pr-4">
        {phrases.map((phrase, index) => (
          <div
            key={`${phrase.phrase}-${index}`}
            className="group flex items-center gap-3 p-2 rounded-md hover-elevate transition-colors"
            data-testid={`ngram-item-${phrase.type}-${index}`}
          >
            <span className="text-xs text-muted-foreground font-mono w-5 text-right shrink-0">
              {index + 1}
            </span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-medium text-sm truncate">"{phrase.phrase}"</span>
                <Badge variant="secondary" className="shrink-0 text-xs font-mono">
                  {phrase.count}x
                </Badge>
              </div>
              <div className="h-1 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-chart-2 rounded-full transition-all duration-500"
                  style={{ width: `${(phrase.count / maxCount) * 100}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}

export function NgramTabs({ ngrams }: NgramTabsProps) {
  const isEmpty = 
    ngrams.bigrams.length === 0 && 
    ngrams.trigrams.length === 0 && 
    ngrams.fourgrams.length === 0 && 
    ngrams.fivegrams.length === 0;

  if (isEmpty) {
    return (
      <div className="flex items-center justify-center h-64 text-muted-foreground">
        <div className="text-center">
          <div className="text-4xl mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <p className="text-sm">Enter text to detect common phrases</p>
          <p className="text-xs mt-1 opacity-70">Repeated word combinations will appear here</p>
        </div>
      </div>
    );
  }

  return (
    <Tabs defaultValue="bigrams" className="w-full" data-testid="ngram-tabs">
      <TabsList className="grid w-full grid-cols-4 mb-4">
        <TabsTrigger value="bigrams" data-testid="tab-bigrams" className="text-xs sm:text-sm">
          Bigrams
          {ngrams.bigrams.length > 0 && (
            <Badge variant="secondary" className="ml-1.5 text-xs">{ngrams.bigrams.length}</Badge>
          )}
        </TabsTrigger>
        <TabsTrigger value="trigrams" data-testid="tab-trigrams" className="text-xs sm:text-sm">
          Trigrams
          {ngrams.trigrams.length > 0 && (
            <Badge variant="secondary" className="ml-1.5 text-xs">{ngrams.trigrams.length}</Badge>
          )}
        </TabsTrigger>
        <TabsTrigger value="fourgrams" data-testid="tab-fourgrams" className="text-xs sm:text-sm">
          4-grams
          {ngrams.fourgrams.length > 0 && (
            <Badge variant="secondary" className="ml-1.5 text-xs">{ngrams.fourgrams.length}</Badge>
          )}
        </TabsTrigger>
        <TabsTrigger value="fivegrams" data-testid="tab-fivegrams" className="text-xs sm:text-sm">
          5-grams
          {ngrams.fivegrams.length > 0 && (
            <Badge variant="secondary" className="ml-1.5 text-xs">{ngrams.fivegrams.length}</Badge>
          )}
        </TabsTrigger>
      </TabsList>
      
      <TabsContent value="bigrams">
        <NgramList phrases={ngrams.bigrams} />
      </TabsContent>
      <TabsContent value="trigrams">
        <NgramList phrases={ngrams.trigrams} />
      </TabsContent>
      <TabsContent value="fourgrams">
        <NgramList phrases={ngrams.fourgrams} />
      </TabsContent>
      <TabsContent value="fivegrams">
        <NgramList phrases={ngrams.fivegrams} />
      </TabsContent>
    </Tabs>
  );
}
