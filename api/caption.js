module.exports = (req, res) => {
  const topic = String(req.query.topic || "").trim();
  if (!topic) return res.status(400).json({ error: "Topic likho" });

  const captions = req.query.tone === "business"
    ? [`Quality ${topic}, ab aapke liye. DM karein.`,
       `${topic} ki talash khatam. Aaj hi rabta karein.`]
    : [`Mood: sirf ${topic} 😍`,
       `${topic} ke baghair din adhoora ✨`];

  res.status(200).json({ captions });
};
