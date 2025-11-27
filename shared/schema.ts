import { z } from "zod";

export const textAnalysisRequestSchema = z.object({
  text: z.string().min(1, "Text is required"),
});

export type TextAnalysisRequest = z.infer<typeof textAnalysisRequestSchema>;

export interface CaseConversionResult {
  original: string;
  sentence: string;
  lower: string;
  upper: string;
  capitalized: string;
  title: string;
}

export interface WordFrequency {
  word: string;
  count: number;
  percentage: number;
}

export interface WordCloudItem {
  text: string;
  value: number;
}

export interface NgramPhrase {
  phrase: string;
  count: number;
  type: "bigram" | "trigram" | "4-gram" | "5-gram";
}

export interface TextAnalysisResult {
  caseConversions: CaseConversionResult;
  cleanedText: string;
  wordFrequencies: WordFrequency[];
  wordCloudData: WordCloudItem[];
  ngrams: {
    bigrams: NgramPhrase[];
    trigrams: NgramPhrase[];
    fourgrams: NgramPhrase[];
    fivegrams: NgramPhrase[];
  };
  stats: {
    totalWords: number;
    uniqueWords: number;
    totalCharacters: number;
    totalCharactersNoSpaces: number;
  };
}

export type CaseType = "sentence" | "lower" | "upper" | "capitalized" | "title";
