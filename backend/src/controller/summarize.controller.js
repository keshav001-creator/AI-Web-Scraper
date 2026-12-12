import { CheerioWebBaseLoader } from "@langchain/community/document_loaders/web/cheerio";

export async function handleSummarize(req, res) {

    console.log("HIT /api/summarize");
  try {
    const url = req.body?.url || "https://en.wikipedia.org/wiki/Maratha_Empire";

    if (!url) {
      return res.status(400).json({ error: "URL is required" });
    }

    const loader = new CheerioWebBaseLoader(url, { selector: "body" });
    const docs = await loader.load();

    const text = docs[0].pageContent.replace(/\s+/g, " ").trim().slice(0, 10000);

    console.log("Scraped URL:", url);
    console.log("Length:", text.length);
    console.log("Preview:", text.slice(0, 400));

    return res.status(200).json({
      url,
      characters: text.length,
      preview: text.slice(0, 300),
    });
  } catch (error) {
    console.error("Scrape error:", error);
    return res.status(500).json({ error: "Could not scrape this URL" });
  }
}