import type { CaseConversionResult, WordFrequency, WordCloudItem, NgramPhrase } from "@shared/schema";
import { segmentWords } from "./word-segmenter";

export function toSentenceCase(text: string): string {
  if (!text) return "";
  return text
    .toLowerCase()
    .replace(/(^\s*\w|[.!?]\s*\w)/g, (c) => c.toUpperCase());
}

export function toLowerCase(text: string): string {
  return text.toLowerCase();
}

export function toUpperCase(text: string): string {
  return text.toUpperCase();
}

export function toCapitalizedCase(text: string): string {
  return text
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function toTitleCase(text: string): string {
  const minorWords = new Set([
    "a", "an", "and", "as", "at", "but", "by", "for", "in", "nor",
    "of", "on", "or", "so", "the", "to", "up", "yet", "is", "are", "was", "were"
  ]);

  return text
    .toLowerCase()
    .split(" ")
    .map((word, index) => {
      if (index === 0 || !minorWords.has(word)) {
        return word.charAt(0).toUpperCase() + word.slice(1);
      }
      return word;
    })
    .join(" ");
}

export function convertCase(text: string): CaseConversionResult {
  return {
    original: text,
    sentence: toSentenceCase(text),
    lower: toLowerCase(text),
    upper: toUpperCase(text),
    capitalized: toCapitalizedCase(text),
    title: toTitleCase(text),
  };
}

export function removeSpecialCharacters(text: string): string {
  return text.replace(/[^a-zA-Z0-9\s]/g, "");
}

export function calculateWordFrequencies(text: string): WordFrequency[] {
  const cleanedText = text.toLowerCase().replace(/[^a-zA-Z0-9\s]/g, "");
  const words = cleanedText.split(/\s+/).filter((word) => word.length > 0);
  
  const frequencyMap = new Map<string, number>();
  words.forEach((word) => {
    frequencyMap.set(word, (frequencyMap.get(word) || 0) + 1);
  });

  const totalWords = words.length;
  const frequencies: WordFrequency[] = Array.from(frequencyMap.entries())
    .map(([word, count]) => ({
      word,
      count,
      percentage: totalWords > 0 ? (count / totalWords) * 100 : 0,
    }))
    .sort((a, b) => b.count - a.count);

  return frequencies;
}

export function generateWordCloudData(frequencies: WordFrequency[]): WordCloudItem[] {
  return frequencies.slice(0, 100).map(({ word, count }) => ({
    text: word,
    value: count,
  }));
}

function getNgrams(words: string[], n: number): Map<string, number> {
  const ngrams = new Map<string, number>();
  
  for (let i = 0; i <= words.length - n; i++) {
    const ngram = words.slice(i, i + n).join(" ");
    ngrams.set(ngram, (ngrams.get(ngram) || 0) + 1);
  }
  
  return ngrams;
}

function ngramTypeLabel(n: number): "bigram" | "trigram" | "4-gram" | "5-gram" {
  switch (n) {
    case 2: return "bigram";
    case 3: return "trigram";
    case 4: return "4-gram";
    case 5: return "5-gram";
    default: return "bigram";
  }
}

export function calculateNgrams(text: string): {
  bigrams: NgramPhrase[];
  trigrams: NgramPhrase[];
  fourgrams: NgramPhrase[];
  fivegrams: NgramPhrase[];
} {
  const cleanedText = text.toLowerCase().replace(/[^a-zA-Z0-9\s]/g, "");
  const words = cleanedText.split(/\s+/).filter((word) => word.length > 0);

  const processNgrams = (n: number): NgramPhrase[] => {
    const ngramMap = getNgrams(words, n);
    return Array.from(ngramMap.entries())
      .filter(([, count]) => count > 1)
      .map(([phrase, count]) => ({
        phrase,
        count,
        type: ngramTypeLabel(n),
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 20);
  };

  return {
    bigrams: processNgrams(2),
    trigrams: processNgrams(3),
    fourgrams: processNgrams(4),
    fivegrams: processNgrams(5),
  };
}

export function calculateTextStats(text: string) {
  const cleanedText = text.toLowerCase().replace(/[^a-zA-Z0-9\s]/g, "");
  const words = cleanedText.split(/\s+/).filter((word) => word.length > 0);
  const uniqueWords = new Set(words);

  return {
    totalWords: words.length,
    uniqueWords: uniqueWords.size,
    totalCharacters: text.length,
    totalCharactersNoSpaces: text.replace(/\s/g, "").length,
  };
}

export function analyzeText(text: string) {
  const caseConversions = convertCase(text);
  const cleanedText = removeSpecialCharacters(text);
  const wordFrequencies = calculateWordFrequencies(text);
  const wordCloudData = generateWordCloudData(wordFrequencies);
  const ngrams = calculateNgrams(text);
  const stats = calculateTextStats(text);

  return {
    caseConversions,
    cleanedText,
    wordFrequencies,
    wordCloudData,
    ngrams,
    stats,
  };
}

const DOMAIN_EXTENSIONS = [
  'com', 'net', 'org', 'io', 'co', 'dev', 'app', 'ai', 'me', 'info',
  'biz', 'edu', 'gov', 'mil', 'int', 'xyz', 'online', 'site', 'tech',
  'store', 'shop', 'blog', 'cloud', 'tv', 'fm', 'am', 'gg', 'uk', 'de',
  'fr', 'es', 'it', 'nl', 'be', 'ch', 'at', 'au', 'ca', 'us', 'in',
  'jp', 'cn', 'kr', 'br', 'mx', 'ru', 'pl', 'se', 'no', 'fi', 'dk',
  'ie', 'nz', 'sg', 'hk', 'tw', 'ph', 'th', 'id', 'my', 'vn', 'za',
  'ng', 'ke', 'eg', 'ae', 'sa', 'il', 'tr', 'ua', 'cz', 'hu', 'ro',
  'bg', 'gr', 'pt', 'ar', 'cl', 'co', 'pe', 've', 'cr', 'pa', 'do',
  'tt', 'jm', 'ky', 'vg', 'vi', 'pr', 'gu', 'as', 'mp', 'ws', 'nu',
  'tk', 'to', 'fm', 'cc', 'tv', 'la', 'sc', 'mu', 'mg', 'mw', 'mz'
];

export function untangleUrl(url: string): string {
  if (!url.trim()) return "";
  
  let cleaned = url
    .replace(/^https?:\/\//gi, '')
    .replace(/^www\./gi, '');
  
  cleaned = cleaned.replace(/[\/\?\#\&\=\:\@\%\+]/g, ' ');
  
  const extensionPattern = new RegExp(
    `\\.(${DOMAIN_EXTENSIONS.join('|')})(?:\\s|$|\\.|\\/)`,
    'gi'
  );
  cleaned = cleaned.replace(extensionPattern, ' ');
  
  cleaned = cleaned.replace(/\.[a-z]{2,6}(?:\s|$)/gi, ' ');
  
  cleaned = cleaned
    .replace(/[_\-\.]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  
  const tokens = cleaned.split(' ').filter(word => {
    if (word.length < 2) return false;
    if (/^\d+$/.test(word)) return false;
    return true;
  });
  
  const segmented = tokens.map(token => segmentWords(token));
  
  return segmented.join(' ');
}

export function untangleUrls(input: string): string {
  const lines = input.split('\n');
  const results = lines.map(line => {
    const trimmed = line.trim();
    if (!trimmed) return '';
    return untangleUrl(trimmed);
  });
  
  return results.filter(r => r).join('\n');
}
