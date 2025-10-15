// server.js
import express from "express";
import multer from "multer";
import cors from "cors";
import fetch from "node-fetch";

const app = express();
const upload = multer({ dest: "uploads/" });
app.use(cors());

app.post("/api/generate", upload.single("file"), async (req, res) => {
  const { prompt, aspectRatio, model, batchSize } = req.body;
  console.log("🧠 Generating:", { prompt, aspectRatio, model, batchSize });

  // Example integration: Replace with your actual AI API call (Replicate / HuggingFace / Fal.ai)
  // For now, we simulate results:
  const results = Array.from({ length: Number(batchSize) }).map((_, i) => ({
    type: Math.random() > 0.5 ? "image" : "video",
    url: `https://placehold.co/600x600?text=${encodeURIComponent(model)}+${i + 1}`,
  }));

  res.json({ success: true, results });
});

app.listen(3000, () => console.log("🚀 Server running on port 3000"));
