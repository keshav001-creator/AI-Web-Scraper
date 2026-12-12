import { scrapeAndSummarizeUrl } from "../service/summarize.service.js";

export async function handleSummarize(req, res) {
  try {
    const { url } = req.body;

    if (!url || typeof url !== "string") {
      return res.status(400).json({ error: "URL is required" });
    }

    const summary = await scrapeAndSummarizeUrl(url.trim());

    return res.status(200).json({
      url: url.trim(),
      summary,
    });
  } catch (error) {
    if (error.message === "NOT_ENOUGH_TEXT") {
      return res.status(400).json({ error: "Could not extract enough text from this URL." });
    }

    console.error("Summarize error:", error);
    return res.status(500).json({ error: "Failed to scrape or summarize this URL." });
  }
}