import { useState, useEffect, useCallback, useRef, type ReactNode, type CSSProperties } from "react";

/* ── slide config ── */
const SL = [
  { id:"cover",e:"🏦",l:"Welcome",c:"#818cf8"},
  { id:"outline",e:"📋",l:"Outline",c:"#a78bfa"},
  { id:"what",e:"❓",l:"What is a Bank",c:"#60a5fa"},
  { id:"types",e:"🏛️",l:"Types of Banks",c:"#c084fc"},
  { id:"how",e:"⚙️",l:"How Banks Work",c:"#22d3ee"},
  { id:"svc",e:"💼",l:"Services",c:"#34d399"},
  { id:"dig",e:"📱",l:"Digital Banking",c:"#fbbf24"},
  { id:"inv",e:"📈",l:"Investments",c:"#fb923c"},
  { id:"cen",e:"🏛️",l:"Central Banks",c:"#f472b6"},
  { id:"risk",e:"🛡️",l:"Risk & Security",c:"#f87171"},
  { id:"quiz",e:"🎮",l:"Quiz Game",c:"#facc15"},
  { id:"end",e:"🎓",l:"Thank You",c:"#4ade80"},
];

const dl = (ms:number):CSSProperties => ({animationDelay:`${ms}ms`});

/* ── Floating Particles ── */
function Particles({color,count=25}:{color:string;count?:number}){
  return <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
    {Array.from({length:count}).map((_,i)=>(
      <div key={i} className="absolute rounded-full" style={{
        width: 2+Math.random()*6, height: 2+Math.random()*6,
        background: color, opacity: .15+Math.random()*.2,
        left:`${Math.random()*100}%`, top:`${Math.random()*100}%`,
        animation:`float ${3+Math.random()*4}s ease-in-out infinite`,
        animationDelay:`${Math.random()*5}s`,
        filter:`blur(${Math.random()*2}px)`,
      }}/>
    ))}
  </div>;
}

/* ── Morphing Background Blob ── */
function Blob({color,size,x,y,blur=100}:{color:string;size:number;x:string;y:string;blur?:number}){
  return <div className="absolute pointer-events-none morph" style={{
    width:size,height:size,left:x,top:y,
    background:`radial-gradient(circle,${color},transparent 70%)`,
    filter:`blur(${blur}px)`,animation:`morphBlob 10s ease-in-out infinite, glow 5s ease-in-out infinite`,
  }}/>;
}

/* ── 3D Tilt Card ── */
function Card3D({children,className="",style={},delay=0,neon="",hover=true}:{children:ReactNode;className?:string;style?:CSSProperties;delay?:number;neon?:string;hover?:boolean}){
  const ref=useRef<HTMLDivElement>(null);
  const [rot,setRot]=useState({x:0,y:0});
  const handleMove=(e:React.MouseEvent)=>{
    if(!hover||!ref.current)return;
    const r=ref.current.getBoundingClientRect();
    const cx=(e.clientX-r.left)/r.width-.5;
    const cy=(e.clientY-r.top)/r.height-.5;
    setRot({x:-cy*20,y:cx*20});
  };
  return(
    <div ref={ref} className={`a-up ${className}`} style={{perspective:800,...dl(delay)}}
      onMouseMove={handleMove} onMouseLeave={()=>setRot({x:0,y:0})}>
      <div className={`glass rounded-2xl transition-transform duration-300 ${neon}`}
        style={{transform:`rotateX(${rot.x}deg) rotateY(${rot.y}deg) scale(${rot.x||rot.y?1.03:1})`,transformStyle:"preserve-3d",...style}}>
        {children}
      </div>
    </div>
  );
}

/* ── Animated Counter ── */
function Num({to,suf="",pre=""}:{to:number;suf?:string;pre?:string}){
  const [v,set]=useState(0);const r=useRef<ReturnType<typeof setInterval>|undefined>(undefined);
  useEffect(()=>{set(0);let c=0;const inc=to/50;r.current=setInterval(()=>{c+=inc;if(c>=to){set(to);clearInterval(r.current!)}else set(Math.floor(c))},25);return()=>clearInterval(r.current!)},[to]);
  return<>{pre}{v.toLocaleString()}{suf}</>;
}

/* ── Orbiting Icons ── */
function OrbitRing({items,size=360,dur=20}:{items:string[];size?:number;dur?:number}){
  return <div className="relative" style={{width:size,height:size}}>
    <div className="absolute inset-0 rounded-full border border-white/5" />
    <div className="absolute inset-0" style={{animation:`spin ${dur}s linear infinite`}}>
      {items.map((it,i)=>{
        const angle=(360/items.length)*i;
        return <div key={i} className="absolute left-1/2 top-1/2 text-2xl" style={{
          transform:`rotate(${angle}deg) translateX(${size/2-16}px) rotate(-${angle}deg)`,
          marginLeft:-14,marginTop:-14,
          animation:`spin ${dur}s linear infinite reverse`,
        }}>{it}</div>;
      })}
    </div>
  </div>;
}

/* ═══════════════════════════════════════════════════════════════════════════
   COVER
   ═══════════════════════════════════════════════════════════════════════════ */
function CoverSlide(){
  const [wi,setWi]=useState(0);
  const words=["Banking","Finance","Economy","Future","Wealth"];
  useEffect(()=>{const t=setInterval(()=>setWi(p=>(p+1)%words.length),2000);return()=>clearInterval(t)},[]);

  return(
    <div className="absolute inset-0 overflow-hidden" style={{background:"#030712"}}>
      {/* Hero BG image with parallax */}
      <div className="absolute inset-0" style={{backgroundImage:"url(/images/hero-bank.jpg)",backgroundSize:"cover",backgroundPosition:"center",opacity:.25,transform:"scale(1.1)",animation:"float 10s ease-in-out infinite"}} />
      {/* Gradient overlay */}
      <div className="absolute inset-0" style={{background:"linear-gradient(to top, #030712 0%, transparent 40%, transparent 60%, #030712 100%)"}} />
      <div className="absolute inset-0" style={{background:"linear-gradient(135deg, rgba(99,102,241,.15), transparent 50%, rgba(168,85,247,.1))"}} />

      <Particles color="#818cf8" count={40} />
      <Blob color="rgba(99,102,241,.35)" size={700} x="-15%" y="-20%" blur={120}/>
      <Blob color="rgba(168,85,247,.25)" size={500} x="60%" y="40%" blur={100}/>
      <Blob color="rgba(34,211,238,.2)" size={400} x="20%" y="65%" blur={90}/>

      {/* Orbiting icons */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20 pointer-events-none">
        <OrbitRing items={["💰","📈","🏦","💳","🌐","💎","🔐","📊"]} size={500} dur={30}/>
      </div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10 pointer-events-none">
        <OrbitRing items={["₿","🏧","💸","🪙","📱","🔒"]} size={700} dur={45}/>
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 z-10">
        {/* 3D Presenter Card */}
        <Card3D delay={0} className="mb-10" neon="neon-blue">
          <div className="flex items-center gap-3 px-5 py-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-base font-black text-white" style={{background:"linear-gradient(135deg,#6366f1,#a855f7)",boxShadow:"0 0 20px rgba(99,102,241,.5)"}}>AM</div>
            <div className="text-left">
              <div className="text-white font-bold text-sm">Abdulloh Muhammadjonov</div>
              <div className="text-indigo-300 text-xs font-semibold">Presenter</div>
            </div>
          </div>
        </Card3D>

        {/* Title with 3D perspective */}
        <div style={{perspective:1200}}>
          <h1 className="font-black leading-[.95] a-flipX text-glow-blue" style={{fontSize:"clamp(3rem,9vw,6.5rem)",fontFamily:"'Playfair Display',serif",color:"#e0e7ff",...dl(100)}}>
            Introduction to
          </h1>
        </div>
        {/* Rotating word with 3D flip */}
        <div className="relative h-[clamp(3rem,9vw,6.5rem)] w-full overflow-hidden mb-4" style={{perspective:1200}}>
          {words.map((w,i)=>(
            <h1 key={w} className="absolute inset-0 flex items-center justify-center font-black leading-[.95]"
              style={{fontSize:"clamp(3rem,9vw,6.5rem)",fontFamily:"'Playfair Display',serif",
                background:"linear-gradient(135deg,#818cf8 0%,#c084fc 30%,#22d3ee 60%,#4ade80 100%)",
                backgroundSize:"200% 200%",animation:wi===i?"gradShift 4s ease infinite":"none",
                WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",
                transition:"all .6s cubic-bezier(.2,1,.3,1)",
                opacity:wi===i?1:0,
                transform:wi===i?"perspective(1200px) rotateX(0) translateY(0) scale(1)":"perspective(1200px) rotateX(90deg) translateY(40px) scale(.8)",
                filter:wi===i?"blur(0) drop-shadow(0 0 30px rgba(129,140,248,.5))":"blur(6px)",
              }}>{w}</h1>
          ))}
        </div>

        <p className="text-white/40 text-base max-w-xl mb-8 a-up leading-relaxed" style={dl(250)}>
          A <span className="text-indigo-300 font-semibold">complete, interactive & visual</span> guide to understand the global financial system — built for curious students 🧠
        </p>

        {/* 3D Stats Cards */}
        <div className="flex gap-4 mb-10 flex-wrap justify-center">
          {[{v:"12",s:" Slides",ic:"📊",n:"neon-blue"},{v:"1",s:" Quiz",ic:"🎮",n:"neon-purple"},{v:"100",s:"%",ic:"✨",n:"neon-cyan"}].map((s,i)=>(
            <Card3D key={i} delay={350+i*100} neon={s.n}>
              <div className="text-center px-6 py-4">
                <div className="text-2xl mb-1">{s.ic}</div>
                <div className="text-2xl font-black text-white">{s.v}<span className="text-indigo-300">{s.s}</span></div>
                <div className="text-white/30 text-xs font-semibold mt-1">Interactive</div>
              </div>
            </Card3D>
          ))}
        </div>

        <div className="a-up flex items-center gap-2 text-white/25 text-sm" style={dl(700)}>
          <span className="float inline-block">🚀</span>
          Press <kbd className="px-2 py-0.5 rounded-lg glass text-indigo-300 text-xs font-mono mx-1">→</kbd> to launch
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   OUTLINE
   ═══════════════════════════════════════════════════════════════════════════ */
function OutlineSlide({goTo}:{goTo:(i:number)=>void}){
  const ch=[
    {n:"01",t:"What is a Bank?",s:"Origins & core definition",i:2,c:"#60a5fa",ic:"🏦"},
    {n:"02",t:"Types of Banks",s:"6 categories explained",i:3,c:"#c084fc",ic:"🏛️"},
    {n:"03",t:"How Banks Work",s:"The money multiplier",i:4,c:"#22d3ee",ic:"⚙️"},
    {n:"04",t:"Banking Services",s:"Deposits, loans, payments",i:5,c:"#34d399",ic:"💼"},
    {n:"05",t:"Digital Banking",s:"Neobanks & fintech",i:6,c:"#fbbf24",ic:"📱"},
    {n:"06",t:"Investments",s:"Risk-return pyramid",i:7,c:"#fb923c",ic:"📈"},
    {n:"07",t:"Central Banks",s:"Monetary policy",i:8,c:"#f472b6",ic:"🏛️"},
    {n:"08",t:"Risk & Security",s:"Protection systems",i:9,c:"#f87171",ic:"🛡️"},
    {n:"09",t:"Quiz Game!",s:"Test your knowledge",i:10,c:"#facc15",ic:"🎮"},
  ];
  return(
    <BG gradient="linear-gradient(145deg,#030712,#0c0a2e)">
      <Particles color="#a78bfa" count={20}/>
      <Blob color="rgba(167,139,250,.2)" size={450} x="65%" y="-10%"/>
      <Content>
        <div className="text-center mb-10">
          <div className="text-5xl mb-4 a-elastic" style={dl(0)}>🗺️</div>
          <h2 className="text-4xl md:text-5xl font-black text-white a-flipX text-glow-purple" style={{fontFamily:"'Playfair Display',serif",...dl(50)}}>
            Your Learning <span style={{background:"linear-gradient(135deg,#a78bfa,#f472b6)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>Roadmap</span>
          </h2>
          <p className="text-white/35 mt-2 a-up" style={dl(120)}>Click any chapter to jump there instantly</p>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {ch.map((c,i)=>(
            <Card3D key={i} delay={150+i*60} neon={""}>
              <button onClick={()=>goTo(c.i)} className="w-full text-left p-5 group">
                <div className="flex items-center gap-3 mb-3">
                  <div className="text-3xl group-hover:scale-125 transition-transform duration-300">{c.ic}</div>
                  <div className="text-xs font-black font-mono" style={{color:c.c}}>{c.n}</div>
                </div>
                <div className="text-white font-bold text-base group-hover:text-white transition-colors">{c.t}</div>
                <div className="text-white/30 text-xs mt-1">{c.s}</div>
                <div className="mt-3 h-1 rounded-full bg-white/5 overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-500 group-hover:w-full w-0" style={{background:c.c}}/>
                </div>
              </button>
            </Card3D>
          ))}
        </div>
      </Content>
    </BG>
  );
}

/* ── shared BG + Content ── */
function BG({children,gradient="linear-gradient(145deg,#030712,#0a0920,#030712)"}:{children:ReactNode;gradient?:string}){
  return <div className="absolute inset-0 overflow-hidden" style={{background:gradient}}>
    <div className="absolute inset-0 opacity-[.02]" style={{backgroundImage:"radial-gradient(circle,#fff 1px,transparent 1px)",backgroundSize:"30px 30px"}}/>
    {children}
  </div>;
}
function Content({children}:{children:ReactNode}){
  return <div className="absolute inset-0 overflow-auto z-10"><div className="max-w-[900px] mx-auto px-8 py-8">{children}</div></div>;
}
function SlideHeader({num,title,grad,sub,icon}:{num:string;title:ReactNode;grad:[string,string];sub:string;icon:string}){
  return <div className="mb-6">
    <div className="flex items-center gap-3 mb-3">
      <div className="text-4xl a-elastic">{icon}</div>
      <div className="px-3 py-1 rounded-full glass text-xs font-bold uppercase tracking-widest a-down" style={{color:grad[0],...dl(30)}}>Chapter {num}</div>
    </div>
    <h2 className="text-3xl md:text-4xl font-black text-white a-flipX" style={{fontFamily:"'Playfair Display',serif",...dl(60)}}>{title}</h2>
    <p className="text-white/35 text-sm mt-1.5 a-up" style={dl(100)}>{sub}</p>
  </div>;
}

/* ═══════════════════════════════════════════════════════════════════════════
   WHAT IS A BANK
   ═══════════════════════════════════════════════════════════════════════════ */
function WhatSlide(){
  return(
    <BG gradient="linear-gradient(145deg,#030712,#071830)">
      <Particles color="#60a5fa"/>
      <Blob color="rgba(96,165,250,.25)" size={450} x="65%" y="-10%"/>
      <Content>
        <SlideHeader num="01" title={<>What is a <span style={{background:"linear-gradient(135deg,#60a5fa,#22d3ee)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>Bank?</span></>} grad={["#60a5fa","#22d3ee"]} sub="The institution at the center of every economy." icon="🏦"/>

        <Card3D delay={130} neon="neon-blue" className="mb-5">
          <div className="p-6">
            <p className="text-white/80 text-lg leading-[1.8]">
              A <strong className="text-blue-300">bank</strong> is a licensed institution that{" "}
              <span className="text-cyan-300 font-bold underline decoration-cyan-500/30 decoration-2 underline-offset-4">accepts deposits</span>,{" "}
              <span className="text-purple-300 font-bold underline decoration-purple-500/30 decoration-2 underline-offset-4">provides loans</span>, and offers{" "}
              <span className="text-emerald-300 font-bold underline decoration-emerald-500/30 decoration-2 underline-offset-4">financial services</span> to individuals, businesses & governments.
            </p>
          </div>
        </Card3D>

        <div className="grid grid-cols-3 gap-4 mb-5">
          {[{i:"🔐",t:"Store Money",d:"Deposits are safe & insured by law.",c:"#60a5fa",n:"neon-blue"},
            {i:"💸",t:"Lend Money",d:"Banks lend deposits & charge interest.",c:"#c084fc",n:"neon-purple"},
            {i:"🔄",t:"Move Money",d:"Trillions transferred across borders daily.",c:"#22d3ee",n:"neon-cyan"},
          ].map((f,i)=>(
            <Card3D key={i} delay={250+i*80} neon={f.n}>
              <div className="p-5 text-center">
                <div className="text-4xl mb-3 float inline-block">{f.i}</div>
                <div className="text-sm font-bold mb-1" style={{color:f.c}}>{f.t}</div>
                <div className="text-white/35 text-xs">{f.d}</div>
              </div>
            </Card3D>
          ))}
        </div>

        <div className="grid grid-cols-4 gap-3 mb-5">
          {[{v:180,s:"T+",p:"$",l:"Global assets",c:"#60a5fa"},{v:25000,s:"+",p:"",l:"Banks worldwide",c:"#c084fc"},{v:69,s:"%",p:"",l:"Adults banked",c:"#22d3ee"},{v:1,s:".4B",p:"",l:"Unbanked",c:"#fb923c"}].map((s,i)=>(
            <Card3D key={i} delay={500+i*60} hover={false}>
              <div className="p-4 text-center">
                <div className="text-xl font-black" style={{color:s.c}}>{s.p}<Num to={s.v} suf={s.s}/></div>
                <div className="text-white/25 text-[10px] font-semibold mt-1 uppercase tracking-wider">{s.l}</div>
              </div>
            </Card3D>
          ))}
        </div>

        <div className="flex gap-3 overflow-x-auto pb-2 a-up" style={dl(700)}>
          {[{y:"2000 BC",i:"🏺",t:"Mesopotamia"},{y:"1397",i:"🏰",t:"Medici Bank"},{y:"1694",i:"🇬🇧",t:"Bank of England"},{y:"1967",i:"🏧",t:"First ATM"},{y:"2009",i:"₿",t:"Bitcoin"},{y:"Now",i:"📱",t:"Mobile Banking"}].map((t,i)=>(
            <Card3D key={i} delay={750+i*50} className="flex-shrink-0 w-32">
              <div className="p-3">
                <div className="text-xl mb-1">{t.i}</div>
                <div className="text-blue-400 text-[10px] font-bold font-mono">{t.y}</div>
                <div className="text-white/60 text-xs font-semibold">{t.t}</div>
              </div>
            </Card3D>
          ))}
        </div>
      </Content>
    </BG>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   TYPES
   ═══════════════════════════════════════════════════════════════════════════ */
function TypesSlide(){
  const [open,setOpen]=useState<number|null>(null);
  const banks=[
    {i:"🏛️",n:"Central Bank",d:"Controls money supply, sets interest rates, issues currency. The government's bank.",ex:"Federal Reserve, ECB",c:"#c084fc",ne:"neon-purple"},
    {i:"🏦",n:"Commercial Bank",d:"Everyday bank — savings, ATMs, cards, loans. Serves individuals & businesses.",ex:"JPMorgan, HSBC",c:"#60a5fa",ne:"neon-blue"},
    {i:"📈",n:"Investment Bank",d:"Helps corporations raise capital. IPOs, M&A, securities trading.",ex:"Goldman Sachs",c:"#34d399",ne:"neon-green"},
    {i:"🤝",n:"Cooperative Bank",d:"Member-owned. Community-focused, farmers, small business. Democratic.",ex:"Credit Unions",c:"#fbbf24",ne:"neon-gold"},
    {i:"📱",n:"Neobank",d:"100% digital. No branches. Lower fees, instant everything, smart apps.",ex:"Revolut, Chime, N26",c:"#f472b6",ne:"neon-pink"},
    {i:"🏘️",n:"Savings Bank",d:"Encourages saving. Often linked to postal/government systems.",ex:"Sparkasse, PostBank",c:"#fb923c",ne:""},
  ];
  return(
    <BG gradient="linear-gradient(145deg,#0c0520,#0a0a20)">
      <Particles color="#c084fc"/>
      <Blob color="rgba(192,132,252,.2)" size={400} x="-5%" y="50%"/>
      <Content>
        <SlideHeader num="02" title={<>Types of <span style={{background:"linear-gradient(135deg,#c084fc,#f472b6)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>Banks</span></>} grad={["#c084fc","#f472b6"]} sub="6 categories — tap any card to expand." icon="🏛️"/>
        <div className="grid grid-cols-3 gap-4">
          {banks.map((b,i)=>(
            <div key={i} className="a-slideRotate cursor-pointer" style={dl(80+i*70)} onClick={()=>setOpen(open===i?null:i)}>
              <div className={`glass rounded-2xl overflow-hidden transition-all duration-400 hover:-translate-y-2 ${open===i?b.ne:""}`}
                style={{borderColor:open===i?`${b.c}50`:undefined,background:open===i?`${b.c}10`:"rgba(255,255,255,.035)"}}>
                <div className="h-1.5" style={{background:`linear-gradient(90deg,${b.c},${b.c}60)`}}/>
                <div className="p-5">
                  <div className="text-3xl mb-2 inline-block" style={{animation:open===i?"pulse3d 2s ease-in-out infinite":"none"}}>{b.i}</div>
                  <div className="text-white font-bold text-sm">{b.n}</div>
                  <div style={{maxHeight:open===i?200:0,overflow:"hidden",transition:"max-height .4s ease",opacity:open===i?1:0}}>
                    <p className="text-white/50 text-xs leading-relaxed mt-2 pt-2 border-t border-white/5">{b.d}</p>
                    <p className="text-white/30 text-[10px] mt-2">📌 {b.ex}</p>
                  </div>
                  {open!==i&&<p className="text-white/15 text-[10px] mt-2">Tap to expand ✨</p>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Content>
    </BG>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   HOW BANKS WORK
   ═══════════════════════════════════════════════════════════════════════════ */
function HowSlide(){
  const [step,setStep]=useState(0);
  const steps=[
    {i:"👤",t:"You deposit $1,000",d:"You give $1,000 to the bank. Stored safely, insured by law.",c:"#60a5fa",n:"neon-blue"},
    {i:"🏦",t:"Bank keeps 10%",d:"Law requires 10% reserve ($100). This is the Reserve Requirement.",c:"#c084fc",n:"neon-purple"},
    {i:"💸",t:"Bank lends $900",d:"$900 goes to a borrower — business, student, homebuyer. Bank charges interest.",c:"#34d399",n:"neon-green"},
    {i:"🔁",t:"Money multiplies!",d:"That $900 enters another bank, repeats. Your $1,000 creates ~$10,000!",c:"#fbbf24",n:"neon-gold"},
  ];
  return(
    <BG gradient="linear-gradient(145deg,#020a18,#050c20)">
      <Particles color="#22d3ee"/>
      <Blob color="rgba(34,211,238,.2)" size={400} x="70%" y="-8%"/>
      <Content>
        <SlideHeader num="03" title={<>How Banks <span style={{background:"linear-gradient(135deg,#22d3ee,#60a5fa)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>Make Money</span></>} grad={["#22d3ee","#60a5fa"]} sub="Follow the journey of your $1,000." icon="⚙️"/>

        <div className="flex items-center gap-3 mb-5 a-up" style={dl(120)}>
          {steps.map((s,i)=>(
            <div key={i} className="flex items-center gap-3">
              <button onClick={()=>setStep(i)} className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl transition-all duration-400 glass ${step===i?s.n:""}`}
                style={{transform:step===i?"scale(1.15) rotateY(10deg)":"scale(1)",transformStyle:"preserve-3d"}}>
                {s.i}
              </button>
              {i<3&&<div className="w-8 h-0.5 rounded transition-all duration-300" style={{background:step>i?steps[i].c:"rgba(255,255,255,.06)",boxShadow:step>i?`0 0 8px ${steps[i].c}40`:"none"}}/>}
            </div>
          ))}
        </div>

        <Card3D delay={180} neon={steps[step].n}>
          <div className="p-6">
            <div className="flex items-start gap-5">
              <div className="text-5xl pulse-3d">{steps[step].i}</div>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest mb-1" style={{color:steps[step].c}}>Step {step+1} of 4</div>
                <h3 className="text-white text-xl font-black mb-2">{steps[step].t}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{steps[step].d}</p>
              </div>
            </div>
          </div>
        </Card3D>

        <div className="grid grid-cols-3 gap-4 mt-5">
          {[{i:"📊",t:"Interest Spread",d:"Charge 6% on loans, pay 1%. The 5% gap = profit.",c:"#34d399",n:"neon-green"},
            {i:"💳",t:"Fees",d:"ATM fees, wire charges, overdrafts, card fees.",c:"#fbbf24",n:"neon-gold"},
            {i:"📈",t:"Investments",d:"Banks invest in government bonds & safe assets.",c:"#818cf8",n:"neon-blue"},
          ].map((m,i)=>(
            <Card3D key={i} delay={350+i*80} neon={m.n}>
              <div className="p-5 text-center">
                <div className="text-3xl mb-2 float inline-block">{m.i}</div>
                <div className="text-sm font-bold text-white/80">{m.t}</div>
                <div className="text-white/30 text-xs mt-1">{m.d}</div>
              </div>
            </Card3D>
          ))}
        </div>
      </Content>
    </BG>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   SERVICES
   ═══════════════════════════════════════════════════════════════════════════ */
function SvcSlide(){
  const [tab,setTab]=useState(0);
  const tabs=[
    {l:"💰 Deposits",c:"#60a5fa",n:"neon-blue",items:[{n:"Savings Account",d:"Earn interest. Best start for students.",r:"1–3%"},{n:"Fixed Deposit",d:"Lock for 1–5 years. Higher rate.",r:"4–7%"},{n:"Current Account",d:"Unlimited transactions. For businesses.",r:"0%"}]},
    {l:"💸 Loans",c:"#c084fc",n:"neon-purple",items:[{n:"Student Loan",d:"Low rate. Pay after graduation!",r:"4–7%"},{n:"Mortgage",d:"Buy a home. 15–30 year term.",r:"6–9%"},{n:"Personal Loan",d:"Quick cash. No collateral needed.",r:"10–18%"}]},
    {l:"💳 Payments",c:"#34d399",n:"neon-green",items:[{n:"Credit Card",d:"Buy now, pay later. Be careful!",r:"18–26%"},{n:"Wire Transfer",d:"Any country. 1–3 business days.",r:"$15–50"},{n:"Instant / UPI",d:"Real-time. Phone-to-phone. 24/7.",r:"Free!"}]},
  ];
  return(
    <BG gradient="linear-gradient(145deg,#020f0a,#030a18)">
      <Particles color="#34d399"/>
      <Blob color="rgba(52,211,153,.2)" size={400} x="65%" y="55%"/>
      <Content>
        <SlideHeader num="04" title={<>Banking <span style={{background:"linear-gradient(135deg,#34d399,#22d3ee)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>Services</span></>} grad={["#34d399","#22d3ee"]} sub="What banks actually offer you." icon="💼"/>
        <div className="flex gap-3 mb-5 a-up" style={dl(120)}>
          {tabs.map((t,i)=>(
            <button key={i} onClick={()=>setTab(i)} className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 glass ${tab===i?t.n:""}`}
              style={{background:tab===i?t.c:"rgba(255,255,255,.035)",color:tab===i?"#0f172a":"rgba(255,255,255,.4)"}}>{t.l}</button>
          ))}
        </div>
        <div className="space-y-3">
          {tabs[tab].items.map((item,i)=>(
            <Card3D key={`${tab}-${i}`} delay={150+i*80} neon={tabs[tab].n}>
              <div className="p-5 flex items-start justify-between gap-4">
                <div><h4 className="text-white font-bold text-base mb-1">{item.n}</h4><p className="text-white/40 text-sm">{item.d}</p></div>
                <span className="flex-shrink-0 text-xs font-black px-3 py-1.5 rounded-xl glass" style={{color:tabs[tab].c,boxShadow:`0 0 10px ${tabs[tab].c}30`}}>{item.r}</span>
              </div>
            </Card3D>
          ))}
        </div>
      </Content>
    </BG>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   DIGITAL BANKING
   ═══════════════════════════════════════════════════════════════════════════ */
function DigSlide(){
  const [flip,setFlip]=useState<number|null>(null);
  const nbs=[{n:"Revolut",f:"🇬🇧",u:"45M+",c:"#818cf8",d:"Multi-currency, crypto, stocks all-in-one"},{n:"Nubank",f:"🇧🇷",u:"100M+",c:"#c084fc",d:"World's largest neobank by users"},{n:"Chime",f:"🇺🇸",u:"22M+",c:"#34d399",d:"Zero fees. Early paycheck. Auto savings."},{n:"N26",f:"🇩🇪",u:"8M+",c:"#22d3ee",d:"European. Instant notifications."},{n:"Wise",f:"🌍",u:"16M+",c:"#fbbf24",d:"Best intl transfers. Real FX rate."},{n:"Monzo",f:"🇬🇧",u:"9M+",c:"#f472b6",d:"Split bills, budget pots, alerts."}];
  return(
    <BG gradient="linear-gradient(145deg,#0a0a02,#0a0818)">
      <Particles color="#fbbf24"/>
      <Blob color="rgba(251,191,36,.2)" size={400} x="-5%" y="-5%"/>
      <Content>
        <SlideHeader num="05" title={<>The <span style={{background:"linear-gradient(135deg,#fbbf24,#fb923c)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>Digital</span> Revolution</>} grad={["#fbbf24","#fb923c"]} sub="No branches. No queues. Just your phone." icon="📱"/>
        <div className="grid grid-cols-6 gap-2 mb-6">
          {[{i:"⚡",t:"Instant"},{i:"🤖",t:"AI"},{i:"🔐",t:"Biometric"},{i:"💱",t:"Multi-FX"},{i:"📊",t:"Budget"},{i:"🌍",t:"Global"}].map((f,i)=>(
            <Card3D key={i} delay={100+i*40}>
              <div className="p-3 text-center"><div className="text-xl mb-1">{f.i}</div><div className="text-white/40 text-[9px] font-bold">{f.t}</div></div>
            </Card3D>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-4">
          {nbs.map((nb,i)=>(
            <div key={i} className="a-up cursor-pointer" style={{perspective:800,...dl(250+i*60)}} onClick={()=>setFlip(flip===i?null:i)}>
              <div className="relative transition-all duration-600" style={{transformStyle:"preserve-3d",transform:flip===i?"rotateY(180deg)":"rotateY(0)",height:110}}>
                <div className="absolute inset-0 glass rounded-2xl flex items-center gap-3 px-4" style={{backfaceVisibility:"hidden"}}>
                  <span className="text-2xl">{nb.f}</span>
                  <div><div className="text-white font-bold text-sm">{nb.n}</div><div className="text-xs font-bold" style={{color:nb.c}}>{nb.u}</div></div>
                  <div className="ml-auto text-white/15 text-xs">flip →</div>
                </div>
                <div className="absolute inset-0 glass rounded-2xl flex items-center px-5" style={{backfaceVisibility:"hidden",transform:"rotateY(180deg)",background:`${nb.c}15`,border:`1px solid ${nb.c}30`}}>
                  <p className="text-white/80 text-sm">{nb.d}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Content>
    </BG>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   INVESTMENTS
   ═══════════════════════════════════════════════════════════════════════════ */
function InvSlide(){
  const [hov,setHov]=useState<number|null>(null);
  const pyr=[
    {l:"Crypto & Derivatives",rk:"Very High",rt:"Variable",c:"#f472b6",w:"28%",ex:"Bitcoin, Options"},
    {l:"Stocks & ETFs",rk:"Medium-High",rt:"8–15%",c:"#fb923c",w:"44%",ex:"Apple, S&P 500"},
    {l:"Real Estate",rk:"Medium",rt:"6–12%",c:"#fbbf24",w:"58%",ex:"REITs, Land"},
    {l:"Corporate Bonds",rk:"Medium-Low",rt:"4–8%",c:"#34d399",w:"74%",ex:"Microsoft bonds"},
    {l:"Gov. Bonds",rk:"Low",rt:"2–5%",c:"#60a5fa",w:"88%",ex:"US Treasury"},
    {l:"Savings",rk:"Very Low",rt:"1–3%",c:"#818cf8",w:"100%",ex:"Bank savings"},
  ];
  return(
    <BG gradient="linear-gradient(145deg,#0f0808,#0a0818)">
      <Particles color="#fb923c"/>
      <Blob color="rgba(251,146,60,.18)" size={400} x="65%" y="55%"/>
      <Content>
        <SlideHeader num="06" title={<>Risk–Return <span style={{background:"linear-gradient(135deg,#fb923c,#fbbf24)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>Pyramid</span></>} grad={["#fb923c","#fbbf24"]} sub="Higher risk = higher potential return. Hover any level." icon="📈"/>
        <div className="flex gap-6">
          <div className="flex-1 flex flex-col items-center gap-2 a-up" style={dl(120)}>
            {pyr.map((p,i)=>(
              <div key={i} className="flex items-center justify-center rounded-xl cursor-pointer transition-all duration-400"
                onMouseEnter={()=>setHov(i)} onMouseLeave={()=>setHov(null)}
                style={{width:p.w,height:48,background:hov===i?p.c:`${p.c}25`,border:`1px solid ${p.c}50`,
                  transform:hov===i?"perspective(600px) rotateX(-5deg) scale(1.06)":"perspective(600px) rotateX(0) scale(1)",
                  boxShadow:hov===i?`0 0 30px ${p.c}40, 0 12px 30px rgba(0,0,0,.3)`:"none",
                  transformStyle:"preserve-3d"}}>
                <span className="text-white/90 font-bold text-xs text-center px-2">{p.l}</span>
              </div>
            ))}
          </div>
          <div className="w-60 flex-shrink-0 a-right" style={dl(200)}>
            {hov!==null?(
              <Card3D delay={0} neon="" hover={false}>
                <div className="p-5">
                  <div className="text-xs font-bold uppercase tracking-widest mb-2" style={{color:pyr[hov].c}}>Level {6-hov}</div>
                  <h4 className="text-white font-bold text-base mb-3">{pyr[hov].l}</h4>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between"><span className="text-white/35">Risk</span><span className="font-bold" style={{color:pyr[hov].c}}>{pyr[hov].rk}</span></div>
                    <div className="flex justify-between"><span className="text-white/35">Return</span><span className="text-white/70 font-bold">{pyr[hov].rt}</span></div>
                    <div className="pt-2 border-t border-white/5"><p className="text-white/40">Examples: {pyr[hov].ex}</p></div>
                  </div>
                </div>
              </Card3D>
            ):(
              <div className="glass rounded-2xl p-5 h-full flex flex-col items-center justify-center text-center">
                <div className="text-4xl mb-2 float">👆</div><p className="text-white/25 text-xs">Hover a level</p>
              </div>
            )}
          </div>
        </div>
      </Content>
    </BG>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   CENTRAL BANKS
   ═══════════════════════════════════════════════════════════════════════════ */
function CenSlide(){
  const [tool,setTool]=useState(0);
  const tools=[
    {i:"📉",n:"Interest Rates",c:"#60a5fa",ne:"neon-blue",ease:"Lower rates → Cheap loans → More spending → Growth",tight:"Higher rates → Expensive loans → Less spending → Inflation drops",an:"Gas pedal 🚗 — low = accelerate, high = brake."},
    {i:"🖨️",n:"Quantitative Easing",c:"#c084fc",ne:"neon-purple",ease:"Buys bonds → Injects cash → Stimulates economy",tight:"Sells bonds → Removes cash → Controls inflation",an:"Water pump 💧 — flood or drain money."},
    {i:"🏦",n:"Reserve Req.",c:"#34d399",ne:"neon-green",ease:"Lower reserve → Banks lend more → More money",tight:"Higher reserve → Banks lend less → Tighter supply",an:"Pipe width 🔧 — controls flow."},
  ];
  return(
    <BG gradient="linear-gradient(145deg,#0c0518,#080a1a)">
      <Particles color="#f472b6"/>
      <Blob color="rgba(244,114,182,.2)" size={400} x="65%" y="-5%"/>
      <Content>
        <SlideHeader num="07" title={<>Who Controls <span style={{background:"linear-gradient(135deg,#f472b6,#c084fc)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>Money?</span></>} grad={["#f472b6","#c084fc"]} sub="Central banks shape every economy on Earth." icon="🏛️"/>
        <Card3D delay={120} neon="neon-pink">
          <div className="p-6">
            <div className="flex gap-2 mb-4">
              {tools.map((to,i)=>(
                <button key={i} onClick={()=>setTool(i)} className={`flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold text-xs transition-all duration-300 glass ${tool===i?to.ne:""}`}
                  style={{background:tool===i?to.c:"rgba(255,255,255,.03)",color:tool===i?"#0f172a":"rgba(255,255,255,.4)"}}>
                  {to.i} {to.n}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div className="p-4 rounded-xl glass" style={{borderColor:"rgba(52,211,153,.15)"}}>
                <p className="text-emerald-400 text-[10px] font-bold uppercase mb-1">✅ Stimulate</p>
                <p className="text-white/55 text-sm">{tools[tool].ease}</p>
              </div>
              <div className="p-4 rounded-xl glass" style={{borderColor:"rgba(248,113,113,.15)"}}>
                <p className="text-red-400 text-[10px] font-bold uppercase mb-1">⚠️ Tighten</p>
                <p className="text-white/55 text-sm">{tools[tool].tight}</p>
              </div>
            </div>
            <p className="text-white/35 text-xs">💡 Analogy: {tools[tool].an}</p>
          </div>
        </Card3D>
        <div className="grid grid-cols-3 gap-3 mt-5">
          {[{n:"Federal Reserve",f:"🇺🇸",c:"USD"},{n:"European CB",f:"🇪🇺",c:"EUR"},{n:"Bank of England",f:"🇬🇧",c:"GBP"},{n:"Bank of Japan",f:"🇯🇵",c:"JPY"},{n:"PBoC",f:"🇨🇳",c:"CNY"},{n:"Swiss NB",f:"🇨🇭",c:"CHF"}].map((cb,i)=>(
            <Card3D key={i} delay={350+i*50}>
              <div className="p-3.5 flex items-center gap-2.5">
                <span className="text-xl">{cb.f}</span>
                <span className="text-white/65 text-xs font-semibold flex-1">{cb.n}</span>
                <span className="text-[9px] font-black px-1.5 py-0.5 rounded glass text-pink-300 font-mono">{cb.c}</span>
              </div>
            </Card3D>
          ))}
        </div>
      </Content>
    </BG>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   RISK
   ═══════════════════════════════════════════════════════════════════════════ */
function RiskSlide(){
  return(
    <BG gradient="linear-gradient(145deg,#0f0505,#0a0818)">
      <Particles color="#f87171"/>
      <Blob color="rgba(248,113,113,.18)" size={400} x="65%" y="-5%"/>
      <Content>
        <SlideHeader num="08" title={<>What Could Go <span style={{background:"linear-gradient(135deg,#f87171,#fb923c)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>Wrong?</span></>} grad={["#f87171","#fb923c"]} sub="Risks — and the systems that protect us." icon="🛡️"/>
        <div className="grid grid-cols-2 gap-3 mb-5">
          {[{i:"💸",n:"Credit Risk",p:70,c:"#f87171"},{i:"💧",n:"Liquidity Risk",p:55,c:"#fb923c"},{i:"📉",n:"Market Risk",p:65,c:"#fbbf24"},{i:"🕵️",n:"Cyber / Fraud",p:80,c:"#f87171"},{i:"⚙️",n:"Operational",p:45,c:"#fb923c"},{i:"📜",n:"Regulatory",p:40,c:"#c084fc"}].map((r,i)=>(
            <Card3D key={i} delay={100+i*50} neon={r.p>=70?"neon-red":""}>
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">{r.i}</span>
                  <span className="text-white/75 text-sm font-bold flex-1">{r.n}</span>
                  <span className="text-xs font-black" style={{color:r.c}}>{r.p}%</span>
                </div>
                <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                  <div className="h-full rounded-full" style={{width:`${r.p}%`,background:`linear-gradient(90deg,${r.c},${r.c}80)`,boxShadow:`0 0 10px ${r.c}40`,animation:"barGrow 1.5s ease both"}}/>
                </div>
              </div>
            </Card3D>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[{i:"🛡️",t:"Deposit Insurance",d:"Gov protects up to $250K.",c:"#34d399",n:"neon-green"},{i:"📋",t:"Basel III",d:"Banks hold ≥8% capital buffer.",c:"#60a5fa",n:"neon-blue"},{i:"🔐",t:"256-bit Encryption",d:"Military-grade online security.",c:"#c084fc",n:"neon-purple"},{i:"👁️",t:"KYC / AML",d:"Identity verification & anti-laundering.",c:"#fbbf24",n:"neon-gold"}].map((s,i)=>(
            <Card3D key={i} delay={400+i*60} neon={s.n}>
              <div className="p-4 flex items-center gap-3">
                <div className="text-2xl float">{s.i}</div>
                <div><div className="text-xs font-bold" style={{color:s.c}}>{s.t}</div><p className="text-white/35 text-[11px] mt-0.5">{s.d}</p></div>
              </div>
            </Card3D>
          ))}
        </div>
      </Content>
    </BG>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   QUIZ
   ═══════════════════════════════════════════════════════════════════════════ */
function QuizSlide(){
  const Qs=[
    {q:"What is the PRIMARY function of a bank?",o:["Print money","Accept deposits & provide loans","Sell insurance","Trade stocks"],a:1,e:"Banks take deposits from savers and lend them to borrowers."},
    {q:"Which bank sets interest rates for the whole country?",o:["Commercial","Investment","Central Bank","Neobank"],a:2,e:"Central banks control monetary policy."},
    {q:"Deposit $1,000, reserve 10%. How much can bank lend?",o:["$100","$500","$900","$1,000"],a:2,e:"90% of $1,000 = $900."},
    {q:"Lowest risk investment?",o:["Crypto","Corporate Bonds","Gov T-Bills","Stock Options"],a:2,e:"T-Bills are backed by the government — virtually risk-free."},
    {q:"What is a neobank?",o:["100+ branches","100% digital bank","Crypto-only","Government bank"],a:1,e:"Neobanks operate entirely via apps."},
    {q:"Central bank lowers rates. What happens?",o:["Borrowing gets cheaper","Inflation stops","People save more","Banks stop lending"],a:0,e:"Lower rates = cheaper loans = more spending."},
    {q:"FDIC insurance protects deposits up to:",o:["$10K","$100K","$250K","$1M"],a:2,e:"$250,000 per depositor per bank."},
    {q:"What is 'interest spread'?",o:["Branch distance","Loan vs deposit rate gap","Customer count","Card rewards"],a:1,e:"The gap between what banks charge and pay = profit."},
  ];
  const [qi,setQi]=useState(0);const [sel,setSel]=useState<number|null>(null);const [sc,setSc]=useState(0);const [done,setDone]=useState(false);const [str,setStr]=useState(0);const [best,setBest]=useState(0);
  const [conf,setConf]=useState<{id:number;x:number;c:string}[]>([]);const cid=useRef(0);
  const pop=()=>{const cs=["#818cf8","#c084fc","#34d399","#fbbf24","#f472b6","#22d3ee","#fb923c","#f87171"];const items=Array.from({length:30},(_,i)=>({id:cid.current++,x:Math.random()*100,c:cs[i%cs.length]}));setConf(p=>[...p,...items]);setTimeout(()=>setConf(p=>p.filter(v=>!items.find(x=>x.id===v.id))),3000)};
  const pick=(i:number)=>{if(sel!==null)return;setSel(i);if(i===Qs[qi].a){setSc(s=>s+1);const ns=str+1;setStr(ns);setBest(b=>Math.max(b,ns));pop()}else setStr(0)};
  const next=()=>{if(qi+1>=Qs.length){setDone(true);return}setQi(q=>q+1);setSel(null)};
  const restart=()=>{setQi(0);setSel(null);setSc(0);setDone(false);setStr(0);setBest(0)};
  const q=Qs[qi];const pct=Math.round((sc/Qs.length)*100);
  const grade=pct>=90?{i:"🏆",t:"OUTSTANDING!"}:pct>=70?{i:"🌟",t:"GREAT JOB!"}:pct>=50?{i:"👍",t:"GOOD EFFORT!"}:{i:"📚",t:"KEEP STUDYING!"};

  return(
    <BG gradient="linear-gradient(145deg,#0a0a02,#0a0818)">
      <Particles color="#facc15"/>
      <Blob color="rgba(250,204,21,.15)" size={400} x="-5%" y="50%"/>
      {conf.map(c=><div key={c.id} className="absolute w-2 h-2 rounded-full pointer-events-none z-50" style={{left:`${c.x}%`,top:"5%",background:c.c,animation:"confetti 2.5s ease forwards",boxShadow:`0 0 6px ${c.c}`}}/>)}
      <Content>
        <SlideHeader num="09" title={<>Test Your <span style={{background:"linear-gradient(135deg,#facc15,#fb923c)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>Knowledge!</span></>} grad={["#facc15","#fb923c"]} sub="8 questions. Let's see what you learned!" icon="🎮"/>
        {!done?(
          <div>
            <div className="flex items-center justify-between mb-3 a-down" style={dl(80)}>
              <div className="flex items-center gap-2">
                <span className="text-white/30 text-xs font-semibold">Q{qi+1}/{Qs.length}</span>
                {str>=2&&<span className="px-2 py-0.5 rounded-full text-[10px] font-black glass neon-red" style={{color:"#f87171",animation:"heartbeat 1.5s ease infinite"}}>🔥 {str}</span>}
              </div>
              <span className="text-amber-300 font-black text-base">✨ {sc}/{Qs.length}</span>
            </div>
            <div className="h-2 rounded-full glass mb-5 overflow-hidden a-in" style={dl(100)}>
              <div className="h-full rounded-full transition-all duration-500" style={{width:`${(qi/Qs.length)*100}%`,background:"linear-gradient(90deg,#facc15,#fb923c)",boxShadow:"0 0 12px rgba(250,204,21,.4)"}}/>
            </div>
            <Card3D delay={120} neon="neon-gold">
              <div className="p-6"><p className="text-white text-lg font-bold leading-relaxed">{q.q}</p></div>
            </Card3D>
            <div className="space-y-2.5 mt-4">
              {q.o.map((opt,i)=>{
                const ok=sel!==null&&i===q.a;const bad=sel===i&&i!==q.a;
                return(
                  <button key={i} onClick={()=>pick(i)} className={`w-full flex items-center gap-3 px-5 py-4 rounded-2xl text-left transition-all duration-300 glass a-right ${ok?"neon-green":bad?"neon-red":""}`}
                    style={{color:ok?"#34d399":bad?"#f87171":"rgba(255,255,255,.65)",cursor:sel!==null?"default":"pointer",transform:ok?"scale(1.02)":bad?"scale(.98)":"scale(1)",...dl(160+i*50)}}>
                    <span className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black flex-shrink-0 glass">{["A","B","C","D"][i]}</span>
                    <span className="text-sm font-semibold">{opt}</span>
                    {ok&&<span className="ml-auto text-2xl">✅</span>}
                    {bad&&<span className="ml-auto text-2xl">❌</span>}
                  </button>
                );
              })}
            </div>
            {sel!==null&&(
              <Card3D delay={0} neon={sel===q.a?"neon-green":"neon-red"} className="mt-3">
                <div className="p-4">
                  <p className="text-xs font-bold mb-1" style={{color:sel===q.a?"#34d399":"#f87171"}}>{sel===q.a?"🎉 Correct!":"❌ Not quite."}</p>
                  <p className="text-white/50 text-sm">{q.e}</p>
                </div>
              </Card3D>
            )}
            {sel!==null&&(
              <button onClick={next} className="w-full py-4 rounded-2xl font-black text-lg mt-3 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] a-up"
                style={{background:"linear-gradient(135deg,#facc15,#fb923c)",color:"#0f172a",boxShadow:"0 8px 30px rgba(250,204,21,.3), 0 0 20px rgba(250,204,21,.2)",...dl(30)}}>
                {qi+1>=Qs.length?"🏁 See Results!":"Next Question →"}
              </button>
            )}
          </div>
        ):(
          <div className="text-center a-in">
            <div className="text-8xl mb-4 a-elastic">{grade.i}</div>
            <h3 className="text-white text-3xl font-black mb-2 text-glow-gold">{grade.t}</h3>
            <p className="text-white/40 mb-6">You scored <strong className="text-amber-300 text-2xl">{sc}/{Qs.length}</strong> ({pct}%)</p>
            <div className="grid grid-cols-3 gap-4 mb-6">
              {[{l:"Correct",v:sc,c:"#34d399",i:"✅",n:"neon-green"},{l:"Wrong",v:Qs.length-sc,c:"#f87171",i:"❌",n:"neon-red"},{l:"Streak",v:best,c:"#fbbf24",i:"🔥",n:"neon-gold"}].map((s,i)=>(
                <Card3D key={i} delay={80+i*80} neon={s.n}>
                  <div className="p-5 text-center"><div className="text-3xl mb-1">{s.i}</div><div className="text-2xl font-black" style={{color:s.c}}>{s.v}</div><div className="text-white/30 text-xs">{s.l}</div></div>
                </Card3D>
              ))}
            </div>
            <button onClick={restart} className="px-10 py-4 rounded-2xl font-black text-lg transition-all duration-300 hover:-translate-y-1 hover:scale-105"
              style={{background:"linear-gradient(135deg,#facc15,#fb923c)",color:"#0f172a",boxShadow:"0 8px 30px rgba(250,204,21,.3)"}}>🔄 Play Again</button>
          </div>
        )}
      </Content>
    </BG>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   THANK YOU
   ═══════════════════════════════════════════════════════════════════════════ */
function EndSlide(){
  return(
    <BG gradient="linear-gradient(145deg,#020617,#0c0a2e)">
      <Particles color="#4ade80" count={30}/>
      <Blob color="rgba(74,222,128,.15)" size={500} x="40%" y="35%"/>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[500px] h-[500px] rounded-full opacity-[.06]" style={{background:"conic-gradient(from 0deg,#818cf8,#c084fc,#f472b6,#22d3ee,#34d399,#fbbf24,#818cf8)",animation:"spinSlow 20s linear infinite"}}/>
      </div>
      <Content>
        <div className="text-center mb-8">
          <div className="text-6xl mb-3 a-elastic">🎓</div>
          <h2 className="text-4xl md:text-5xl font-black text-white a-flipX text-glow-blue" style={{fontFamily:"'Playfair Display',serif",...dl(60)}}>
            Key <span style={{background:"linear-gradient(135deg,#4ade80,#22d3ee)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>Takeaways</span>
          </h2>
        </div>
        <div className="grid grid-cols-4 gap-3 mb-6">
          {[{i:"🏦",t:"Banks = essential"},{i:"🏛️",t:"6 bank types"},{i:"⚙️",t:"Money multiplier"},{i:"💼",t:"Diverse services"},{i:"📱",t:"Digital future"},{i:"📈",t:"Risk ↔ Return"},{i:"🛡️",t:"Safety layers"},{i:"🏛️",t:"Central banks rule"}].map((t,i)=>(
            <Card3D key={i} delay={80+i*50}>
              <div className="p-4 text-center">
                <div className="text-2xl mb-2 float inline-block">{t.i}</div>
                <div className="text-white/70 text-xs font-bold">{t.t}</div>
              </div>
            </Card3D>
          ))}
        </div>
        <Card3D delay={500} neon="neon-blue" className="mb-6">
          <div className="p-6 text-center relative overflow-hidden">
            <div className="absolute top-0 left-4 text-7xl text-indigo-400/10 font-black select-none">"</div>
            <p className="text-white/80 text-xl font-bold italic mb-2 relative z-10">"Banking is necessary, banks are not."</p>
            <p className="text-indigo-300/60 text-sm font-semibold">— Bill Gates</p>
          </div>
        </Card3D>
        <div className="text-center a-up" style={dl(650)}>
          <p className="text-white/20 text-xs mb-3">Presented by</p>
          <Card3D delay={700} neon="neon-purple">
            <div className="flex items-center gap-4 px-6 py-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-black text-white" style={{background:"linear-gradient(135deg,#6366f1,#a855f7)",boxShadow:"0 0 20px rgba(99,102,241,.5)"}}>AM</div>
              <div className="text-left"><p className="text-white font-black text-lg">Abdulloh Muhammadjonov</p><p className="text-white/30 text-sm">Banking & Finance · 2025</p></div>
              <div className="text-3xl ml-auto pulse-3d">🎓</div>
            </div>
          </Card3D>
        </div>
      </Content>
    </BG>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   MAIN APP
   ═══════════════════════════════════════════════════════════════════════════ */
export default function App(){
  const [cur,setCur]=useState(0);const [tr,setTr]=useState(false);const [dir,setDir]=useState<1|-1>(1);const [sb,setSb]=useState(false);const tx=useRef<number|null>(null);
  const go=useCallback((i:number)=>{if(tr||i===cur||i<0||i>=SL.length)return;setDir(i>cur?1:-1);setTr(true);setTimeout(()=>{setCur(i);setTr(false)},400)},[tr,cur]);
  const next=useCallback(()=>go(cur+1),[cur,go]);const prev=useCallback(()=>go(cur-1),[cur,go]);
  useEffect(()=>{const h=(e:KeyboardEvent)=>{if(e.key==="ArrowRight"||e.key===" "){e.preventDefault();next()}if(e.key==="ArrowLeft"){e.preventDefault();prev()}if(e.key==="Escape")setSb(false)};window.addEventListener("keydown",h);return()=>window.removeEventListener("keydown",h)},[next,prev]);
  const ac=SL[cur].c;const pct=((cur+1)/SL.length)*100;
  const render=(id:string)=>{switch(id){case"cover":return<CoverSlide/>;case"outline":return<OutlineSlide goTo={go}/>;case"what":return<WhatSlide/>;case"types":return<TypesSlide/>;case"how":return<HowSlide/>;case"svc":return<SvcSlide/>;case"dig":return<DigSlide/>;case"inv":return<InvSlide/>;case"cen":return<CenSlide/>;case"risk":return<RiskSlide/>;case"quiz":return<QuizSlide/>;case"end":return<EndSlide/>;default:return null}};

  return(
    <div className="fixed inset-0 flex flex-col overflow-hidden" style={{background:"#020617",fontFamily:"'Inter',sans-serif"}}
      onTouchStart={e=>{tx.current=e.touches[0].clientX}} onTouchEnd={e=>{if(tx.current===null)return;const dx=e.changedTouches[0].clientX-tx.current;if(dx<-50)next();if(dx>50)prev();tx.current=null}}>

      {/* top bar */}
      <header className="flex-shrink-0 flex items-center px-4 gap-3 z-30 glass-strong" style={{height:48,borderBottom:"1px solid rgba(255,255,255,.06)"}}>
        <button onClick={()=>setSb(s=>!s)} className="w-8 h-8 rounded-xl flex items-center justify-center transition-all glass hover:scale-110" style={{boxShadow:sb?`0 0 12px ${ac}40`:"none"}}>
          <svg className="w-4 h-4 text-white/50" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">{sb?<path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>:<path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"/>}</svg>
        </button>
        <div className="hidden sm:flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-black" style={{background:ac,boxShadow:`0 0 10px ${ac}50`}}>🏦</div>
          <span className="text-white/60 text-xs font-semibold">Banking & Finance</span>
          <span className="text-white/15">·</span>
          <span className="text-white/25 text-[10px]">A. Muhammadjonov</span>
        </div>
        <div className="flex-1 flex items-center justify-center gap-1.5">
          {SL.map((_,i)=>(<button key={i} onClick={()=>go(i)} className="flex-shrink-0 rounded-full transition-all duration-500" style={{width:i===cur?20:5,height:5,background:i===cur?ac:i<cur?`${ac}40`:"rgba(255,255,255,.08)",boxShadow:i===cur?`0 0 8px ${ac}60`:"none"}}/>))}
        </div>
        <span className="text-white/20 text-[10px] font-mono">{String(cur+1).padStart(2,"0")}/{String(SL.length).padStart(2,"0")}</span>
      </header>

      {/* progress */}
      <div className="flex-shrink-0 h-[2px] z-30" style={{background:"rgba(255,255,255,.03)"}}>
        <div className="h-full transition-all duration-700" style={{width:`${pct}%`,background:`linear-gradient(90deg,${ac},${ac}80)`,boxShadow:`0 0 12px ${ac}50, 0 0 30px ${ac}20`}}/>
      </div>

      {/* body */}
      <div className="flex flex-1 overflow-hidden relative">
        <aside className="absolute top-0 left-0 h-full z-20 overflow-hidden transition-all duration-400 glass-strong" style={{width:sb?230:0,borderRight:"1px solid rgba(255,255,255,.05)"}}>
          <div className="w-[230px] h-full flex flex-col">
            <div className="px-4 py-3 flex-shrink-0" style={{borderBottom:"1px solid rgba(255,255,255,.05)"}}><p className="text-white/20 text-[9px] font-bold uppercase tracking-[.15em]">Slides</p></div>
            <div className="flex-1 overflow-y-auto py-1">
              {SL.map((s,i)=>(<button key={i} onClick={()=>{go(i);setSb(false)}} className="w-full flex items-center gap-2.5 px-4 py-3 text-left transition-all duration-200" style={{background:i===cur?`${s.c}12`:"transparent",borderLeft:`3px solid ${i===cur?s.c:"transparent"}`}}>
                <span className="text-base">{s.e}</span><span className="text-xs font-semibold truncate" style={{color:i===cur?s.c:"rgba(255,255,255,.35)"}}>{s.l}</span><span className="ml-auto text-[9px] font-mono text-white/15">{String(i+1).padStart(2,"0")}</span>
              </button>))}
            </div>
          </div>
        </aside>
        {sb&&<div className="absolute inset-0 z-10 bg-black/30" onClick={()=>setSb(false)}/>}

        <main className="flex-1 relative overflow-hidden">
          <div className="absolute inset-0" style={{
            opacity:tr?0:1,
            transform:tr?`perspective(1200px) translateX(${dir*-40}px) rotateY(${dir*-8}deg) scale(.92)`:"perspective(1200px) translateX(0) rotateY(0) scale(1)",
            transition:"all .45s cubic-bezier(.2,1,.3,1)",
          }}>{render(SL[cur].id)}</div>
          {cur>0&&<button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full flex items-center justify-center glass hover:scale-115 transition-all duration-300 opacity-50 hover:opacity-90 hover:neon-blue" style={{marginLeft:sb?230:0,transition:"all .3s ease"}}><svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/></svg></button>}
          {cur<SL.length-1&&<button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full flex items-center justify-center glass hover:scale-115 transition-all duration-300 opacity-50 hover:opacity-90 hover:neon-blue"><svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/></svg></button>}
        </main>
      </div>

      <footer className="flex-shrink-0 flex items-center justify-between px-4 z-30 glass-strong" style={{height:40,borderTop:"1px solid rgba(255,255,255,.05)"}}>
        <span className="text-white/15 text-[10px] hidden sm:block">← → keys · swipe on mobile</span>
        <div className="flex items-center gap-1.5 mx-auto sm:mx-0">
          <button onClick={prev} disabled={cur===0} className="px-3 py-1 rounded-lg text-[10px] font-semibold glass transition-all hover:scale-105" style={{color:cur===0?"rgba(255,255,255,.1)":"rgba(255,255,255,.4)"}}>← Prev</button>
          <div className="px-3 py-1 rounded-lg text-[10px] font-mono glass" style={{color:ac}}>{cur+1}<span className="text-white/15"> / {SL.length}</span></div>
          <button onClick={next} disabled={cur===SL.length-1} className="px-3 py-1 rounded-lg text-[10px] font-semibold glass transition-all hover:scale-105" style={{color:cur===SL.length-1?"rgba(255,255,255,.1)":"rgba(255,255,255,.4)"}}>Next →</button>
        </div>
        <span className="text-white/15 text-[10px] hidden sm:block">{SL[cur].e} <span style={{color:ac}}>{SL[cur].l}</span></span>
      </footer>
    </div>
  );
}
