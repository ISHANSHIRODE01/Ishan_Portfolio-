function Retrieval() {
  return <>
    {[40,20,0].map(y => (
      <g className="page-layer" key={y} transform={`translate(0 ${y})`} strokeLinejoin="round">
        <path fill="var(--wash)" d="M95 78v7l80 42 102-53v-7Z"/>
        <path fill="white" d="M95 78l103-53 79 42-102 53Z" />
        <g transform="matrix(1 -.51 .94 .5 119 78)" strokeWidth="2.8">
          <path d="M0 0h42" strokeWidth="6"/>
          <path d="M0 16h76M0 27h65M0 38h73M0 49h54" opacity=".55" />
        </g>
      </g>
    ))}
    <g className="lens" transform="translate(233 108) rotate(-10)" strokeWidth="3">
      <path d="M21 21l32 32" strokeWidth="11" strokeLinecap="round" />
      <circle r="35" fill="var(--wash)" fillOpacity=".85"/>
      <circle r="29" fill="white" fillOpacity=".55" strokeWidth="1.4"/>
      <path d="M-12 0h24M0-12v24" />
    </g>
  </>;
}

function Monitoring() {
  return <>
    <path d="M69 142H314M92 165V28" strokeDasharray="3 4" />
    {Array.from({length:14},(_,i) => (
      <path key={i} className="signal" fill="none" strokeWidth="1.4" opacity={.36+.045*i}
        transform={`translate(${i*3} ${-i*2})`}
        d={`M70 154 C115 154 120 ${53+i*4} 155 ${53+i*4} S182 132 214 132 S245 ${112-i*4.5} 269 ${112-i*4.5} S289 145 310 145`} />
    ))}
    <path d="M155 54V142M284 80V142" strokeDasharray="3 4" />
    <g fill="currentColor" stroke="white" strokeWidth="2">
      <circle cx="155" cy="54" r="5"/><circle cx="284" cy="80" r="5"/>
    </g>
  </>;
}

function Repository() {
  return <>
    <g strokeWidth="2" fill="none">
      <path d="M97 60v50q0 12 12 12h154q12 0 12-12V68M97 92h120" />
      <path strokeDasharray="4 4" d="M72 60h224M232 54v98"/>
    </g>
    {[[97,60],[275,64],[97,123],[275,123]].map(([x,y]) =>
      <g key={x+'-'+y} transform={`translate(${x} ${y})`}>
        <path fill="white" d="M0-18 17-9 0 0-17-9Z"/>
        <path fill="var(--wash)" d="M-17-9V9L0 18V0Z"/>
        <path fill="currentColor" d="M17-9V9L0 18V0Z"/>
      </g>)}
    <g className="terminal" transform="translate(188 90)" strokeWidth="2">
      <rect x="-49" y="-43" width="104" height="94" rx="12" fill="var(--wash)"/>
      <rect x="-55" y="-49" width="104" height="94" rx="12" fill="white"/>
      <path d="M-55-28H49"/>
      <path d="M-43-38h2m6 0h2m6 0h2" strokeWidth="4" strokeLinecap="round"/>
      <path d="M-17-3-30 9-17 21M12-3 25 9 12 21M3-9-8 26" strokeWidth="4" fill="none"/>
    </g>
  </>;
}

export default function ProjectArt({ id }: { id: number }) {
  return <div className={"art art-" + id} aria-hidden="true">
    <svg viewBox="0 0 380 190" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path opacity=".32" strokeWidth="1" d="M14 20h12m-6-6v12M354 20h12m-6-6v12M14 170h12m-6-6v12M354 170h12m-6-6v12"/>
      {id === 1 ? <Retrieval/> : id === 2 ? <Monitoring/> : <Repository/>}
    </svg>
  </div>;
}
