"use client";

import { useEffect, useState } from "react";
import { Activity, RotateCcw } from "lucide-react";

export default function DriftDemo() {
  // App Router can resolve the fragment before the case study has mounted.
  useEffect(() => {
    if (window.location.hash === "#demo") {
      document.getElementById("demo")?.scrollIntoView({behavior: "instant"});
    }
  }, []);

  const [share, setShare] = useState(60);
  const [drop, setDrop] = useState(3);
  const drift = share >= 50;
  const loss = drop > 5;
  const retrain = drift || loss;
  const reason = drift && loss ? "Both thresholds were crossed."
    : drift ? "At least half the features drifted."
    : loss ? "Accuracy fell by more than five percentage points."
    : "Neither threshold was crossed.";

  return (
    <section id="demo" className="band split demo">
      <div>
        <div className="discipline">Interactive example</div>
        <h2>When should a model retrain?</h2>
        <p>Try the benchmark rule with five inputs. This example assumes the waiting period has passed and no other candidate is under review.</p>
      </div>
      <div className="demo-box">
        <label htmlFor="share">Inputs showing drift <b>{share/20} of 5</b></label>
        <input type="range" id="share" min={0} max={100} step={20} value={share}
          aria-valuetext={share+" percent"} onChange={e=>setShare(e.target.valueAsNumber)} />
        <label htmlFor="drop">Accuracy drop <b>{drop} pp</b></label>
        <input type="range" id="drop" min={0} max={15} value={drop}
          aria-valuetext={drop+" percentage points"} onChange={e=>setDrop(e.target.valueAsNumber)} />
        <div className="demo-state" role="status">
          <h3><Activity size={21}/>{retrain ? "Train a challenger" : "Keep monitoring"}</h3>
          <p>{reason} {retrain ? "The new model must still beat the current model before it can replace it." : "Try shifting three inputs or dropping accuracy by six points."}</p>
        </div>
        <button className="out" type="button" onClick={()=>{setShare(60);setDrop(3)}}><RotateCcw size={15}/> Reset example</button>
      </div>
    </section>
  );
}
