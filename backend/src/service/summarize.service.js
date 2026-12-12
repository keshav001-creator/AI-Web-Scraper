import { CheerioWebBaseLoader } from "@langchain/community/document_loaders/web/cheerio";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});
const MODEL = "gemini-4-hydrogen";
const CHUNK_SIZE = 8000;

//  Scrape and clean all text from the webpage
async function scrapePageText(url) {
  const loader = new CheerioWebBaseLoader(url, {
    selector: "p, h1, h2, h3",
  });
  const docs = await loader.load();

  return docs
    .map((doc) => doc.pageContent)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

// Split long text into smaller pieces
function splitText(text, chunkSize) {
  const chunks = [];
  for (let start = 0; start < text.length; start += chunkSize) {
    chunks.push(text.slice(start, start + chunkSize));
  }
  return chunks;
}

//Send a prompt to Gemini and return the text answer
async function askGemini(prompt) {
  const response = await ai.interactions.create({
    model: MODEL,
    input: prompt,
  });
  return response.output_text.trim();
}

// Main function called by controller
export async function scrapeAndSummarizeUrl(url) {
  const text = await scrapePageText(url);

  if (!text) {
    throw new Error("No readable text content found on the page.");
  }

  const chunks = splitText(text, CHUNK_SIZE);

  // Summarize every chunk
  const partSummaries = [];
  for (let i = 0; i < chunks.length; i++) {
    const partPrompt = `Summarize part ${i + 1} of ${chunks.length} of this webpage in key points:\n\n${chunks[i]}`;
    const partSummary = await askGemini(partPrompt);
    partSummaries.push(partSummary);
  }

  // only 1 chunk no combining step needed
  if (partSummaries.length === 1) {
    return partSummaries[0];
  }

  // Combine all chunk summaries into one final summary
  const finalPrompt = `Combine these section summaries into one clear, concise bullet-point summary of the whole page:\n\n${partSummaries.join("\n\n")}`;
  return await askGemini(finalPrompt);
}