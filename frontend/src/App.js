import React from "react";
import MusicGenerator from "./components/MusicGenerator";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-700 to-indigo-900 flex items-center justify-center p-6">
      <div className="bg-white shadow-xl rounded-2xl p-8 max-w-2xl w-full">
        <h1 className="text-3xl font-bold text-center text-purple-800 mb-6">
          🎶 Music AI Generator
        </h1>
        <MusicGenerator />
      </div>
    </div>
  );
}

export default App;