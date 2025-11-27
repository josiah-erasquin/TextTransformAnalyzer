import type { Express } from "express";
import { createServer, type Server } from "http";
import { textAnalysisRequestSchema } from "@shared/schema";
import { analyzeText, convertCase, removeSpecialCharacters } from "./text-analysis";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post("/api/analyze", (req, res) => {
    try {
      const parsed = textAnalysisRequestSchema.safeParse(req.body);
      
      if (!parsed.success) {
        return res.status(400).json({ 
          error: "Invalid request", 
          details: parsed.error.errors 
        });
      }

      const { text } = parsed.data;
      const result = analyzeText(text);
      
      return res.json(result);
    } catch (error) {
      console.error("Error analyzing text:", error);
      return res.status(500).json({ error: "Failed to analyze text" });
    }
  });

  app.post("/api/convert-case", (req, res) => {
    try {
      const parsed = textAnalysisRequestSchema.safeParse(req.body);
      
      if (!parsed.success) {
        return res.status(400).json({ 
          error: "Invalid request", 
          details: parsed.error.errors 
        });
      }

      const { text } = parsed.data;
      const result = convertCase(text);
      
      return res.json(result);
    } catch (error) {
      console.error("Error converting case:", error);
      return res.status(500).json({ error: "Failed to convert case" });
    }
  });

  app.post("/api/clean-text", (req, res) => {
    try {
      const parsed = textAnalysisRequestSchema.safeParse(req.body);
      
      if (!parsed.success) {
        return res.status(400).json({ 
          error: "Invalid request", 
          details: parsed.error.errors 
        });
      }

      const { text } = parsed.data;
      const cleanedText = removeSpecialCharacters(text);
      
      return res.json({ 
        original: text,
        cleaned: cleanedText,
        charactersRemoved: text.length - cleanedText.length
      });
    } catch (error) {
      console.error("Error cleaning text:", error);
      return res.status(500).json({ error: "Failed to clean text" });
    }
  });

  return httpServer;
}
