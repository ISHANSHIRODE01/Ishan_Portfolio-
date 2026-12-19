"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Info, Pause, Play, X } from "lucide-react";
import { useTheme } from "next-themes";
import type { createField, FieldSettings } from "@/lib/field";

const scenes = [
  { title:"Wave field", text:"I combine three moving waves to displace a grid of points. Each point changes height, color and size in a GPU shader." },
  { title:"Trefoil knot", text:"A curve loops twice around a ring as it winds three times through the center. Each row of points traces a path around the same knot." },
  { title:"Möbius strip", text:"A half twist connects opposite edges of the strip. Follow a point along its length and it takes two laps to return to its starting position." },
];

// A lightweight illustration stays visible during the dynamic import and on
// devices without WebGL. The same controls switch between the three shapes.
function Poster({ mode }: { mode: number }) {
  return <svg className="poster" aria-hidden="true" viewBox="0 0 600 400" fill="none">
    <defs><linearGradient id="ink"><stop stopColor="#07bda9"/><stop offset=".52" stopColor="#438cff"/><stop offset="1" stopColor="#9457f9"/></linearGradient></defs>
    <g stroke="url(#ink)" strokeWidth="1.2" opacity=".84">
      {Array.from({length:55},(_,i) => {
        const k=i-27;
        if(mode===0) return <path key={i} d={`M-20 ${220+k*3}C184 ${580-k*6} 285 ${-240+k*6} 645 ${225+k*5}`}/>;
        const d=Array.from({length:181},(_,j)=>{
          const t = j*Math.PI/90;
          const r = mode===1 ? 120+52*Math.cos(3*t)+k : 156+k*2*Math.cos(t/2);
          const x = 300+r*Math.cos(t*(mode===1 ? 2:1));
          const y = 200+(mode===1 ? .86*r*Math.sin(2*t) : .58*r*Math.sin(t)+k*2*Math.sin(t/2));
          return (j?"L":"M")+x.toFixed(1)+" "+y.toFixed(1);
        }).join("");
        return <path key={i} d={d}/>;
      })}
    </g>
  </svg>;
}

export default function Landscape() {
  const canvas=useRef<HTMLCanvasElement>(null);
  const engine=useRef<ReturnType<typeof createField>>();
  const [mode,setMode]=useState(0);
  const [reduced,setReduced]=useState(false);
  const [playing,setPlaying]=useState<boolean>();
  const [ready,setReady]=useState(false);
  const [info,setInfo]=useState(false);
  const {resolvedTheme}=useTheme();
  const paused=!(playing ?? !reduced);
  const dark=resolvedTheme!=="light";
  const settings=useRef<FieldSettings>({mode,paused,dark,reduced});

  useEffect(()=>{
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    function sync(){setReduced(media.matches); setPlaying(undefined);}
    sync();
    media.addEventListener("change",sync);
    return ()=>media.removeEventListener("change",sync);
  },[]);
  useEffect(()=>{
    settings.current={mode,paused,dark,reduced};
    engine.current?.update(settings.current);
  },[mode,paused,dark,reduced]);

  useEffect(()=>{
    const node=canvas.current!;
    let active=true;
    function fallback() {
      engine.current?.dispose();
      engine.current=undefined;
      setReady(false);
    }
    node.addEventListener("webglcontextlost",fallback);
    if(node.getContext("webgl2",{alpha:true,powerPreference:"low-power"})) {
      import("@/lib/field").then(({createField})=>{
        if(!active) return;
        engine.current=createField(node,settings.current);
        setReady(true);
      }).catch(fallback);
    }
    return ()=>{
      active=false;
      node.removeEventListener("webglcontextlost",fallback);
      engine.current?.dispose();
      engine.current=undefined;
    };
  },[]);

  return <figure className="landscape" onKeyDown={e=>{if(e.key==="Escape") setInfo(false)}}>
    <div className="surface">
      {!ready && <Poster mode={mode}/>}
      <canvas ref={canvas} aria-hidden="true" />
    </div>
    <figcaption>
      {ready && info && <div id="field-info" className="plot-info">
        <strong>{scenes[mode].title}</strong>
        <p>{scenes[mode].text}</p>
        <small>Three.js / WebGL 2</small>
      </div>}
      <span className="scene-label" aria-live="polite"><b>0{mode+1}</b>{scenes[mode].title}</span>
      {ready && <button aria-label="About this visualization" aria-expanded={info} onClick={()=>setInfo(!info)}>{info?<X/>:<Info/>}</button>}
      <div className="controls">
        <button aria-label="Previous visualization" onClick={()=>setMode((mode+2)%3)}><ChevronLeft/></button>
        {ready && <button aria-label={paused?"Play animation":"Pause animation"} onClick={()=>setPlaying(paused)}>{paused?<Play/>:<Pause/>}</button>}
        <button aria-label="Next visualization" onClick={()=>setMode((mode+1)%3)}><ChevronRight/></button>
      </div>
    </figcaption>
  </figure>;
}
