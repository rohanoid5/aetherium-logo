import React from 'react';
import Logo from './Logo';
import LogoConcept2 from './LogoConcept2';
import LogoConcept3 from './LogoConcept3';
import LogoConcept4 from './LogoConcept4';
import { downloadSVG } from './utils';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <h1>Aetherium</h1>
      <div className="logos-grid">
        <div className="logo-wrapper" id="logo-1">
          <h2>Concept 1</h2>
          <Logo />
          <button onClick={() => downloadSVG('logo-1', 'aetherium-concept-1.svg')}>Download SVG</button>
        </div>
        <div className="logo-wrapper" id="logo-2">
          <h2>Concept 2</h2>
          <LogoConcept2 />
          <button onClick={() => downloadSVG('logo-2', 'aetherium-concept-2.svg')}>Download SVG</button>
        </div>
        <div className="logo-wrapper" id="logo-3">
          <h2>Concept 3</h2>
          <LogoConcept3 />
          <button onClick={() => downloadSVG('logo-3', 'aetherium-concept-3.svg')}>Download SVG</button>
        </div>
        <div className="logo-wrapper" id="logo-4">
          <h2>Concept 4</h2>
          <LogoConcept4 />
          <button onClick={() => downloadSVG('logo-4', 'aetherium-concept-4.svg')}>Download SVG</button>
        </div>
      </div>
    </div>
  );
}

export default App;
