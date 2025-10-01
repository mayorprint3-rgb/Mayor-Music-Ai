import express from "express";
import axios from "axios";

const router = express.Router();

router.post("/generate", async (req, res) => {
  const { prompt, model = "chirp-v3-5" } = req.body;

  try {
    const apiKey = process.env.SUNO_API_KEY;
    const apiUrl = "https://api.aimlapi.com/v1/suno/generate"; // Suno API

    const body = { prompt, model };

    const response = await axios.post(apiUrl, body, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
    });

    const { output } = response.data;

    res.json({
      audioUrl: output[0],
      message: `Generated from prompt: "${prompt}"`,
    });
  } catch (error) {
    console.error("Error generating music:", error.response?.data || error.message);
    res.status(500).json({ error: "Music generation failed" });
  }
});

export default router;