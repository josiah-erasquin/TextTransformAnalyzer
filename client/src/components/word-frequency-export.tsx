import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Download, FileSpreadsheet, FileText, Table } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import * as XLSX from "xlsx";
import type { WordFrequency, NgramPhrase } from "@shared/schema";

interface Ngrams {
  bigrams: NgramPhrase[];
  trigrams: NgramPhrase[];
  fourgrams: NgramPhrase[];
  fivegrams: NgramPhrase[];
}

interface WordFrequencyExportProps {
  frequencies: WordFrequency[];
  ngrams?: Ngrams;
  disabled?: boolean;
}

export function WordFrequencyExport({ frequencies, ngrams, disabled = false }: WordFrequencyExportProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const allNgrams = ngrams 
    ? [...ngrams.bigrams, ...ngrams.trigrams, ...ngrams.fourgrams, ...ngrams.fivegrams]
    : [];

  const downloadFile = (content: string, filename: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const downloadBinaryFile = (buffer: ArrayBuffer, filename: string, mimeType: string) => {
    const blob = new Blob([buffer], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const exportAsCSV = () => {
    let content = "=== Word Frequencies ===\n";
    content += "Word,Count,Percentage\n";
    content += frequencies
      .map((f) => `"${f.word}",${f.count},${f.percentage.toFixed(2)}%`)
      .join("\n");
    
    if (allNgrams.length > 0) {
      content += "\n\n=== Common Phrases (N-grams) ===\n";
      content += "Phrase,Count,Type\n";
      content += allNgrams
        .map((n) => `"${n.phrase}",${n.count},${n.type}`)
        .join("\n");
    }
    
    downloadFile(content, "text-analysis.csv", "text/csv;charset=utf-8;");
    toast({
      title: "Exported!",
      description: `${frequencies.length} words and ${allNgrams.length} phrases exported as CSV`,
    });
    setIsOpen(false);
  };

  const exportAsTSV = () => {
    let content = "=== Word Frequencies ===\n";
    content += "Word\tCount\tPercentage\n";
    content += frequencies
      .map((f) => `${f.word}\t${f.count}\t${f.percentage.toFixed(2)}%`)
      .join("\n");
    
    if (allNgrams.length > 0) {
      content += "\n\n=== Common Phrases (N-grams) ===\n";
      content += "Phrase\tCount\tType\n";
      content += allNgrams
        .map((n) => `${n.phrase}\t${n.count}\t${n.type}`)
        .join("\n");
    }
    
    downloadFile(content, "text-analysis.tsv", "text/tab-separated-values;charset=utf-8;");
    toast({
      title: "Exported!",
      description: `${frequencies.length} words and ${allNgrams.length} phrases exported for Google Sheets`,
    });
    setIsOpen(false);
  };

  const exportAsExcel = () => {
    const workbook = XLSX.utils.book_new();
    
    const freqData = [
      ["Word", "Count", "Percentage"],
      ...frequencies.map((f) => [f.word, f.count, `${f.percentage.toFixed(2)}%`]),
    ];
    const freqSheet = XLSX.utils.aoa_to_sheet(freqData);
    freqSheet["!cols"] = [
      { wch: Math.max(15, ...frequencies.slice(0, 100).map((f) => f.word.length)) },
      { wch: 10 },
      { wch: 12 },
    ];
    XLSX.utils.book_append_sheet(workbook, freqSheet, "Word Frequencies");
    
    if (allNgrams.length > 0) {
      const ngramData = [
        ["Phrase", "Count", "Type"],
        ...allNgrams.map((n) => [n.phrase, n.count, n.type]),
      ];
      const ngramSheet = XLSX.utils.aoa_to_sheet(ngramData);
      ngramSheet["!cols"] = [
        { wch: Math.max(25, ...allNgrams.slice(0, 50).map((n) => n.phrase.length)) },
        { wch: 10 },
        { wch: 12 },
      ];
      XLSX.utils.book_append_sheet(workbook, ngramSheet, "Common Phrases");
    }
    
    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    downloadBinaryFile(
      excelBuffer,
      "text-analysis.xlsx",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    
    toast({
      title: "Exported!",
      description: `${frequencies.length} words and ${allNgrams.length} phrases exported as Excel`,
    });
    setIsOpen(false);
  };

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          size="sm"
          variant="outline"
          disabled={disabled || frequencies.length === 0}
          data-testid="button-export-frequencies"
        >
          <Download className="h-4 w-4 mr-1.5" />
          Export All
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem onClick={exportAsCSV} data-testid="menu-export-csv">
          <FileText className="h-4 w-4 mr-2" />
          CSV (.csv)
        </DropdownMenuItem>
        <DropdownMenuItem onClick={exportAsTSV} data-testid="menu-export-sheets">
          <Table className="h-4 w-4 mr-2" />
          Google Sheets (.tsv)
        </DropdownMenuItem>
        <DropdownMenuItem onClick={exportAsExcel} data-testid="menu-export-excel">
          <FileSpreadsheet className="h-4 w-4 mr-2" />
          Excel (.xlsx)
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
