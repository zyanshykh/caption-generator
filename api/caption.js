module.exports = async (req, res) => {
  const topic = String(req.query.topic || "").trim().slice(0, 100);
  if (!topic) return res.status(400).json({ error: "Topic likho" });
  const tone = req.query.tone === "business" ? "business" : "fun";

  const prompt = `Write 3 short ${tone} social media captions in Roman Urdu about "${topic}", with hashtags. Return only a JSON array of strings.`;

  try {
    const r = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: "application/json" }
        })
      }
    );
    const data = await r.json();
    if (!r.ok) throw new Error(data.error?.message || r.status);

    const captions = JSON.parse(data.candidates[0].content.parts[0].text);
    res.status(200).json({ captions });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "AI se jawab nahi aaya" });
  }
};
