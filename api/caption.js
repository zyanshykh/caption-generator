module.exports = (req, res) => {
  const topic = String(req.query.topic || "").trim();

  if (!topic) {
    return res.status(400).json({ error: "Topic likho" });
  }

  res.status(200).json({
    captions: [
      `Mood: sirf ${topic} 😍`,
      `${topic} ke baghair din adhoora ✨`
    ]
  });
};
