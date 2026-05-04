import React from "react";
import LineWaves from "./lines";

import './index.css';
const App = () => {
  return (
    <div className="relative min-h-screen w-full bg-black overflow-hidden">
      <div className="absolute inset-0">
        <LineWaves
          speed={0.3}
          innerLineCount={32}
          outerLineCount={36}
          warpIntensity={1}
          rotation={-45}
          edgeFadeWidth={0}
          colorCycleSpeed={1}
          brightness={0.2}
          color1="#d40202"
          color2="#ffffff"
          color3="#cb0303"
          enableMouseInteraction
          mouseInfluence={2}
        />
      </div>

      <nav className="pointer-events-auto fixed inset-x-0 top-0 z-20 mx-auto flex max-w-7xl items-center justify-between px-6 py-4 bg-black/20 backdrop-blur-sm text-white rounded-b-lg">
        <span className="font-semibold text-lg">Epsilon360</span>
        <a
          href="https://epsilon360.in/"
          target="_blank"
          rel="noreferrer"
          className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
        >
          Get Started
        </a>
      </nav>

      <div className="absolute inset-0 flex flex-col justify-center items-center pointer-events-none">
        <h1 className='text-white font-bold text-7xl mb-10'> Hello, Welcome to Epsilon360</h1>
        <div className="flex gap-4">
          <a
            href="https://epsilon360.in/"
            target="_blank"
            rel="noreferrer"
            className="pointer-events-auto bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded "
          >
            Get Started
          </a>
          <a
            href="https://www.instagram.com/epsilon.360/?hl=en"
            target="_blank"
            rel="noreferrer"
            className="pointer-events-auto bg-white/20 hover:bg-white/30 text-white font-bold py-2 px-4 rounded border border-white"
          >
            Learn More
          </a>
        </div>
      </div>
    </div>
  );
};

export default App;