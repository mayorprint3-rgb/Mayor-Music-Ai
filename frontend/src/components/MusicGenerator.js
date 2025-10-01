import React, { useState } from "react";

function MusicGenerator() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [song, setSong] = useState(null);

  const generateMusic = async () => {
    setLoading(true);
    setSong(null);
    try {
      const response = await fetch("http://localhost:5000/api/music/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await response.json();
      setSong(data);
    } catch (err) {
      console.error(err);
      alert("Error generating music");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <textarea
        className="w-full p-3 border rounded-lg mb-4"
        rows="3"
        placeholder="Type your song idea... e.g. Afrobeats love song with energetic vibe"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />

      <button
        onClick={generateMusic}
        disabled={loading || !prompt}
        className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 disabled:opacity-50"
      >
        {loading ? "Generating..." : "Generate Music"}
      </button>

      {song && (
        <div className="mt-6 text-center">
          <p className="text-lg font-semibold">{song.message}</p>
          <audio controls className="mt-4 w-full">
            <source src={song.audioUrl} type="audio/mpeg" />
            Your browser doesn’t support the audio element.
          </audio>
        </div>
      )}
    </div>
  );
}

export default MusicGenerator;