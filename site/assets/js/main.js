// Start here. The page works first, then the 3D street loads on top of it.
import {goFlat} from './ui.js';
const fonts=[['700 40px "Noto Sans Kannada"','ನಮಸ್ಕಾರ'],['700 40px "Noto Sans Devanagari"','नमस्ते'],['700 40px "Noto Sans JP"','こんにちは'],['italic 400 40px Newsreader'],['700 40px Figtree']];
try{
  // Signs are painted once, so wait for their fonts, but not for long.
  await Promise.race([Promise.all(fonts.map(f=>document.fonts.load(...f))).catch(()=>{}),new Promise(r=>setTimeout(r,2500))]);
  await import('./street.js');
}catch(e){console.error(e);goFlat()}
