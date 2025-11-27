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
import type { WordFrequency } from "@shared/schema";

interface WordFrequencyExportProps {
  frequencies: WordFrequency[];
  disabled?: boolean;
}

export function WordFrequencyExport({ frequencies, disabled = false }: WordFrequencyExportProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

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
    const header = "Word,Count,Percentage\n";
    const rows = frequencies
      .map((f) => `"${f.word}",${f.count},${f.percentage.toFixed(2)}%`)
      .join("\n");
    const content = header + rows;
    
    downloadFile(content, "word-frequencies.csv", "text/csv;charset=utf-8;");
    toast({
      title: "Exported!",
      description: `${frequencies.length} words exported as CSV`,
    });
    setIsOpen(false);
  };

  const exportAsTSV = () => {
    const header = "Word\tCount\tPercentage\n";
    const rows = frequencies
      .map((f) => `${f.word}\t${f.count}\t${f.percentage.toFixed(2)}%`)
      .join("\n");
    const content = header + rows;
    
    downloadFile(content, "word-frequencies.tsv", "text/tab-separated-values;charset=utf-8;");
    toast({
      title: "Exported!",
      description: `${frequencies.length} words exported for Google Sheets (TSV)`,
    });
    setIsOpen(false);
  };

  const exportAsExcel = () => {
    const worksheetData = [
      ["Word", "Count", "Percentage"],
      ...frequencies.map((f) => [f.word, f.count, `${f.percentage.toFixed(2)}%`]),
    ];
    
    const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
    
    const colWidths = [
      { wch: Math.max(15, ...frequencies.slice(0, 100).map((f) => f.word.length)) },
      { wch: 10 },
      { wch: 12 },
    ];
    worksheet["!cols"] = colWidths;
    
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Word Frequencies");
    
    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    downloadBinaryFile(
      excelBuffer,
      "word-frequencies.xlsx",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    
    toast({
      title: "Exported!",
      description: `${frequencies.length} words exported as Excel`,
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
