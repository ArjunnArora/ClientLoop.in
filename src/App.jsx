import { useState, useEffect, useRef } from "react";

const WA = "919355513151";
const WA_URL = `https://wa.me/${WA}?text=Hi%2C%20I%27d%20like%20to%20book%20a%20free%20call%20with%20ClientLoop`;
const ADMIN_PW = "clientloop2024";

const C = {
  blue:"#1a56d6", teal:"#0891b2", green:"#059669", greenDark:"#047857",
  gradMain:"linear-gradient(120deg,#1a56d6 0%,#0891b2 50%,#059669 100%)",
  gradBlue:"linear-gradient(135deg,#1a56d6,#0891b2)",
  gradGreen:"linear-gradient(135deg,#059669,#0891b2)",
  bg:"#f8faff", surface:"#ffffff", border:"#e2eaf6",
  text:"#0a1628", textMid:"#2d4263", textMuted:"#5d7399", textLight:"#94a8c4",
  red:"#dc2626",
  shadow:"0 1px 8px rgba(26,86,214,0.08)",
  shadowMd:"0 4px 24px rgba(26,86,214,0.12)",
  shadowLg:"0 12px 48px rgba(26,86,214,0.16)",
};

const GS = `
@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Outfit:wght@300;400;500;600;700&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
html{scroll-behavior:smooth;}
body{background:#f8faff;color:#0a1628;font-family:'Outfit',sans-serif;-webkit-font-smoothing:antialiased;}
::-webkit-scrollbar{width:4px;}
::-webkit-scrollbar-thumb{background:#e2eaf6;border-radius:10px;}
@keyframes fadeUp{from{opacity:0;transform:translateY(20px);}to{opacity:1;transform:translateY(0);}}
@keyframes pulseDot{0%,100%{box-shadow:0 0 0 0 rgba(5,150,105,.4);}70%{box-shadow:0 0 0 7px rgba(5,150,105,0);}}
.reveal{opacity:0;transform:translateY(20px);transition:opacity .7s cubic-bezier(.4,0,.2,1),transform .7s cubic-bezier(.4,0,.2,1);}
.reveal.visible{opacity:1;transform:translateY(0);}
.fu{animation:fadeUp .6s ease both;}
.fu2{animation:fadeUp .6s .12s ease both;}
.fu3{animation:fadeUp .6s .22s ease both;}
.fu4{animation:fadeUp .6s .32s ease both;}
.ldot{width:8px;height:8px;background:#059669;border-radius:50%;display:inline-block;animation:pulseDot 2s infinite;}
.btn-wa{display:inline-flex;align-items:center;gap:10px;background:#075e54;color:#fff;border:none;padding:14px 28px;border-radius:4px;font-family:'Outfit',sans-serif;font-weight:600;font-size:14px;cursor:pointer;transition:all .2s;text-decoration:none;}
.btn-wa:hover{background:#064e45;transform:translateY(-1px);}
.btn-primary{display:inline-flex;align-items:center;gap:8px;background:linear-gradient(120deg,#1a56d6 0%,#0891b2 50%,#059669 100%);color:#fff;border:none;padding:14px 28px;border-radius:4px;font-family:'Outfit',sans-serif;font-weight:600;font-size:14px;cursor:pointer;transition:all .2s;text-decoration:none;box-shadow:0 4px 24px rgba(26,86,214,0.12);}
.btn-primary:hover{transform:translateY(-1px);filter:brightness(1.05);}
.btn-ghost{display:inline-flex;align-items:center;gap:8px;background:transparent;color:#1a56d6;border:1.5px solid #e2eaf6;padding:13px 26px;border-radius:4px;font-family:'Outfit',sans-serif;font-weight:500;font-size:14px;cursor:pointer;transition:all .2s;}
.btn-ghost:hover{border-color:#1a56d6;background:#f0f5ff;}
.btn-sm{display:inline-flex;align-items:center;gap:6px;background:linear-gradient(120deg,#1a56d6,#0891b2);color:#fff;border:none;padding:9px 18px;border-radius:4px;font-family:'Outfit',sans-serif;font-weight:600;font-size:13px;cursor:pointer;transition:all .2s;}
input,textarea,select{background:#fff;border:1.5px solid #e2eaf6;color:#0a1628;padding:12px 16px;border-radius:4px;font-family:'Outfit',sans-serif;font-size:14px;width:100%;outline:none;transition:border-color .2s;}
input:focus,textarea:focus,select:focus{border-color:#1a56d6;box-shadow:0 0 0 3px rgba(26,86,214,.08);}
input::placeholder{color:#94a8c4;}
select option{background:#fff;}
.fl{display:block;font-size:11px;font-weight:600;color:#5d7399;letter-spacing:.1em;margin-bottom:6px;text-transform:uppercase;}
.nav-bar{background:rgba(248,250,255,.96);backdrop-filter:blur(20px);border-bottom:1px solid #e2eaf6;position:sticky;top:0;z-index:100;}
.card{background:#fff;border:1px solid #e2eaf6;border-radius:8px;padding:28px;box-shadow:0 1px 8px rgba(26,86,214,0.08);}
.wa-float{position:fixed;bottom:24px;right:24px;z-index:999;display:inline-flex;align-items:center;gap:8px;background:#075e54;color:#fff;border:none;padding:12px 20px;border-radius:4px;font-family:'Outfit',sans-serif;font-weight:600;font-size:13px;cursor:pointer;box-shadow:0 8px 28px rgba(7,94,84,.4);transition:all .2s;text-decoration:none;}
.sl{font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#5d7399;}

/* MOBILE */
@media(max-width:700px){
  .hide-mobile{display:none !important;}
  .nav-inner{padding:0 16px !important;height:56px !important;}
  .hero-section{padding:56px 20px 48px !important;}
  .hero-grid{grid-template-columns:1fr !important;gap:0 !important;}
  .section-pad{padding:56px 20px !important;}
  .two-col{grid-template-columns:1fr !important;}
  .three-col{grid-template-columns:1fr !important;}
  .four-col{grid-template-columns:1fr 1fr !important;}
  .stat-row{grid-template-columns:1fr !important;}
  .stat-item{border-right:none !important;border-bottom:1px solid #e2eaf6;padding:24px 20px !important;}
  .stat-item:last-child{border-bottom:none !important;}
  .process-grid{grid-template-columns:1fr !important;}
  .process-item{border-right:none !important;border-bottom:1px solid #e2eaf6 !important;}
  .process-item:last-child{border-bottom:none !important;}
  .hero-btns{flex-direction:column !important;gap:10px !important;}
  .hero-btns a,.hero-btns button{width:100% !important;justify-content:center !important;}
  .hero-stats{gap:20px !important;}
  .footer-inner{flex-direction:column !important;gap:12px !important;text-align:center !important;}
  .wa-float{bottom:16px;right:16px;padding:11px 16px;font-size:12px;}
  .stat-num{font-size:40px !important;}
  .service-grid{grid-template-columns:1fr !important;}
  .testimonials-grid{grid-template-columns:1fr !important;}
  h1{font-size:clamp(36px,9vw,52px) !important;}
  h2{font-size:clamp(26px,7vw,38px) !important;}
}
`;

function InfinityLogo({ size = 34 }) {
  return (
    <svg width={size} height={Math.round(size*0.56)} viewBox="0 0 110 62" fill="none">
      <defs>
        <linearGradient id="ig" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1a56d6"/>
          <stop offset="40%" stopColor="#0891b2"/>
          <stop offset="100%" stopColor="#059669"/>
        </linearGradient>
      </defs>
      <path d="M55 31 C55 31 47 13 30 13 C13 13 4 22 4 31 C4 40 13 49 30 49 C47 49 55 31 55 31 C55 31 63 13 80 13 C97 13 106 22 106 31 C106 40 97 49 80 49 C63 49 55 31 55 31Z"
        stroke="url(#ig)" strokeWidth="8" strokeLinecap="round" fill="none"/>
    </svg>
  );
}

function WAIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add("visible"); obs.unobserve(el); }
    }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function Reveal({ children, delay = 0, style = {} }) {
  const ref = useReveal();
  return <div ref={ref} className="reveal" style={{ transitionDelay:`${delay}s`, ...style }}>{children}</div>;
}

function Nav({ onAdmin }) {
  const go = (id) => { const el = document.getElementById(id); if(el) el.scrollIntoView({behavior:"smooth"}); };
  return (
    <div className="nav-bar">
      <div className="nav-inner" style={{ maxWidth:1120, width:"100%", margin:"0 auto", padding:"0 28px", display:"flex", alignItems:"center", justifyContent:"space-between", height:66 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <InfinityLogo size={32}/>
          <div style={{ fontFamily:"'Outfit',sans-serif", fontWeight:700, fontSize:18 }}>
            <span style={{ background:C.gradBlue, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Client</span>
            <span style={{ background:C.gradGreen, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Loop</span>
          </div>
        </div>
        <div className="hide-mobile" style={{ display:"flex", gap:28 }}>
          {["services","process","contact"].map(t=>(
            <button key={t} onClick={()=>go(t)} style={{ background:"none", border:"none", color:C.textMuted, fontSize:14, fontWeight:500, cursor:"pointer", fontFamily:"'Outfit',sans-serif", textTransform:"capitalize" }}>{t.charAt(0).toUpperCase()+t.slice(1)}</button>
          ))}
        </div>
        <div style={{ display:"flex", gap:10, alignItems:"center" }}>
          <button onClick={onAdmin} style={{ background:"none", border:"none", color:C.textLight, fontSize:12, cursor:"pointer", fontFamily:"'Outfit',sans-serif" }}>Admin</button>
          <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="btn-wa" style={{ padding:"9px 16px", fontSize:13 }}>
            <WAIcon size={14}/> Book Free Call
          </a>
        </div>
      </div>
    </div>
  );
}

function Website() {
  const [form, setForm] = useState({ name:"", business:"", type:"", phone:"" });
  const [done, setDone] = useState(false);

  const services = [
    { n:"01", title:"WhatsApp Setup", sub:"Professional profile, configured in 48 hours",
      pts:["Business profile & service catalogue","Greeting & away message setup","Quick reply templates","Basic automation installed"],
      price:"₹2,999", tag:"one-time", acc:C.blue },
    { n:"02", title:"Appointment Reminders", sub:"Eliminate no-shows completely",
      pts:["Automated reminders — same day & day before","Personalised with client name & time","Reschedule option built in","Monthly support"],
      price:"₹4,999", tag:"setup + ₹1,999/mo", badge:"Most Popular", acc:C.teal },
    { n:"03", title:"Full Follow-up System", sub:"The complete client retention engine",
      pts:["Post-visit follow-up & review requests","Revisit reminders at 30, 60 and 90 days","Festival & promotional broadcasts","End-to-end retention strategy"],
      price:"₹7,999", tag:"setup + ₹2,999/mo", badge:"Best Value", acc:C.green },
    { n:"04", title:"WhatsApp Marketing", sub:"Re-engage your existing client base",
      pts:["Broadcast message design & copywriting","Offer and festival campaign setup","Database organisation","Monthly campaign management"],
      price:"₹3,999", tag:"per month", acc:C.blue },
  ];

  const testimonials = [
    { name:"Dr. Anita Sharma", biz:"Skin Glow Clinic, Delhi", text:"Within two weeks, 40% of lapsed patients returned. The reminder system recovered over ₹30,000 in missed appointments." },
    { name:"Meena Kapoor", biz:"Bliss Salon, Gurgaon", text:"Our Google reviews went from 12 to 47 in a single month. Clients genuinely appreciate the follow-through." },
    { name:"Arjun Singh", biz:"FitLife Gym, Noida", text:"Member retention improved significantly. The re-engagement messages for inactive members are remarkably effective." },
  ];

  return (
    <div>
      {/* HERO */}
      <section style={{ background:"linear-gradient(160deg,#f0f5ff 0%,#f0fdf8 100%)", borderBottom:`1px solid ${C.border}`, overflow:"hidden", position:"relative" }}>
        <div style={{ position:"absolute", top:0, right:0, width:500, height:500, background:"radial-gradient(ellipse,rgba(26,86,214,.05) 0%,transparent 60%)", pointerEvents:"none" }}/>
        <div className="hero-section hero-grid" style={{ maxWidth:1120, margin:"0 auto", padding:"100px 28px 80px", display:"grid", gridTemplateColumns:"1fr 1fr", gap:72, alignItems:"center" }}>
          <div>
            <div className="fu" style={{ display:"inline-flex", alignItems:"center", gap:8, marginBottom:24, padding:"5px 14px", border:"1px solid rgba(26,86,214,.2)", borderRadius:3, background:"rgba(26,86,214,.04)" }}>
              <span className="ldot"/>
              <span style={{ fontSize:12, fontWeight:600, color:C.blue, letterSpacing:".08em" }}>CLIENT RETENTION & RELATIONSHIP SYSTEMS</span>
            </div>
            <h1 className="fu" style={{ fontFamily:"'Instrument Serif',serif", fontSize:"clamp(38px,4.5vw,60px)", fontWeight:400, lineHeight:1.06, letterSpacing:"-.02em", marginBottom:20 }}>
              Stop losing clients<br/>
              <span style={{ fontStyle:"italic", background:C.gradMain, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>after they leave.</span>
            </h1>
            <p className="fu2" style={{ color:C.textMid, fontSize:17, lineHeight:1.8, marginBottom:36, maxWidth:460, fontWeight:300 }}>
              We build WhatsApp follow-up systems for clinics, salons and gyms — so every client returns, leaves a review, and refers their network.
            </p>
            <div className="fu3 hero-btns" style={{ display:"flex", gap:12, flexWrap:"wrap", marginBottom:44 }}>
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="btn-wa"><WAIcon/> Book a Free Call</a>
              <button className="btn-ghost" onClick={()=>document.getElementById("services").scrollIntoView({behavior:"smooth"})}>View Packages</button>
            </div>
            <div className="fu4 hero-stats" style={{ display:"flex", gap:36, paddingTop:28, borderTop:`1px solid ${C.border}` }}>
              {[["7 days","Free trial"],["48 hrs","Setup time"],["₹2,999","Starting price"]].map(([n,l])=>(
                <div key={l}>
                  <div style={{ fontFamily:"'Instrument Serif',serif", fontSize:24, color:C.blue }}>{n}</div>
                  <div style={{ fontSize:12, color:C.textMuted, marginTop:2 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Founder card — hidden on mobile via hide-mobile */}
          <div className="fu2 hide-mobile" style={{ display:"flex", justifyContent:"center" }}>
            <div style={{ background:C.surface, borderRadius:8, padding:32, boxShadow:C.shadowLg, border:`1px solid ${C.border}`, maxWidth:360, width:"100%", position:"relative" }}>
              <div style={{ position:"absolute", top:-1, left:32, right:32, height:3, background:C.gradMain, borderRadius:"0 0 3px 3px" }}/>
              <div style={{ display:"inline-flex", alignItems:"center", gap:6, background:"rgba(5,150,105,.08)", border:"1px solid rgba(5,150,105,.2)", borderRadius:3, padding:"4px 12px", marginBottom:20, fontSize:11, fontWeight:700, color:C.green, letterSpacing:".08em" }}>
                7-DAY FREE TRIAL — NO COMMITMENT
              </div>
              <div style={{ display:"flex", gap:14, alignItems:"center", marginBottom:20, paddingBottom:20, borderBottom:`1px solid ${C.border}` }}>
                <div style={{ width:60, height:60, borderRadius:"50%", overflow:"hidden", border:`2px solid ${C.border}`, flexShrink:0 }}>
                  <img src="/IMG_1655.png" alt="Founder" style={{ width:"100%", height:"100%", objectFit:"cover" }} onError={e=>e.target.style.display="none"}/>
                </div>
                <div>
                  <div style={{ fontWeight:600, fontSize:16 }}>ClientLoop Founder</div>
                  <div style={{ color:C.textMuted, fontSize:13, marginTop:2 }}>Client Retention Specialist</div>
                </div>
              </div>
              <p style={{ color:C.textMid, fontSize:14, lineHeight:1.8, marginBottom:20, fontStyle:"italic", borderLeft:`3px solid ${C.border}`, paddingLeft:14 }}>
                "Most businesses are excellent at acquiring clients. The revenue is in retaining them."
              </p>
              {[["Zero technical setup","All configuration handled end-to-end"],["Results within 7 days","Or the trial is completely free"],["No long-term contract","Month-to-month, cancel anytime"]].map(([t,s],i)=>(
                <div key={i} style={{ display:"flex", gap:10, marginBottom:12 }}>
                  <div style={{ width:18, height:18, borderRadius:"50%", background:"rgba(5,150,105,.1)", border:"1px solid rgba(5,150,105,.25)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, marginTop:2 }}>
                    <svg width="10" height="10" viewBox="0 0 10 10"><path d="M2 5l2 2 4-4" stroke={C.green} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg>
                  </div>
                  <div>
                    <div style={{ fontSize:14, fontWeight:500 }}>{t}</div>
                    <div style={{ fontSize:12, color:C.textMuted }}>{s}</div>
                  </div>
                </div>
              ))}
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="btn-wa" style={{ width:"100%", justifyContent:"center", marginTop:20 }}>
                <WAIcon size={15}/> Start Free Trial
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section style={{ background:C.surface, borderBottom:`1px solid ${C.border}` }}>
        <div className="stat-row" style={{ maxWidth:1120, margin:"0 auto", padding:"0 28px", display:"grid", gridTemplateColumns:"repeat(3,1fr)" }}>
          {[{n:"70%",l:"of leads go cold from\nno follow-up",c:C.blue},{n:"5 min",l:"window clients expect\na response within",c:C.teal},{n:"3×",l:"more revenue from\nreturning clients",c:C.green}].map((s,i)=>(
            <Reveal key={s.n} delay={i*0.1}>
              <div className="stat-item" style={{ textAlign:"center", padding:"56px 32px", borderRight:i<2?`1px solid ${C.border}`:"none" }}>
                <div className="stat-num" style={{ fontFamily:"'Instrument Serif',serif", fontSize:52, lineHeight:1, background:`linear-gradient(135deg,${s.c},${s.c}99)`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", marginBottom:10 }}>{s.n}</div>
                <div style={{ color:C.textMid, fontSize:14, lineHeight:1.65, whiteSpace:"pre-line" }}>{s.l}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* BEFORE / AFTER */}
      <section className="section-pad" style={{ padding:"80px 28px", background:C.bg, borderBottom:`1px solid ${C.border}` }}>
        <div style={{ maxWidth:1120, margin:"0 auto" }}>
          <Reveal>
            <div style={{ textAlign:"center", marginBottom:48 }}>
              <div className="sl" style={{ marginBottom:12 }}>The Problem</div>
              <h2 style={{ fontFamily:"'Instrument Serif',serif", fontSize:"clamp(28px,3.5vw,44px)", fontWeight:400, letterSpacing:"-.02em", lineHeight:1.15 }}>
                Most businesses run on chaos.<br/><span style={{ fontStyle:"italic", color:C.red }}>You bring the system.</span>
              </h2>
            </div>
          </Reveal>
          <div className="two-col" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:2 }}>
            <Reveal>
              <div style={{ background:"#fff5f5", border:"1px solid rgba(220,38,38,.15)", borderRadius:"8px 0 0 8px", padding:"32px 28px" }}>
                <div style={{ fontSize:11, fontWeight:700, color:C.red, letterSpacing:".12em", marginBottom:20 }}>WITHOUT CLIENTLOOP</div>
                {["WhatsApp, notebook, zero system","No follow-up after client visits","Appointments missed, no reminders","Former clients never re-engaged","Revenue leaking at every stage"].map((p,i)=>(
                  <div key={i} style={{ display:"flex", gap:12, marginBottom:14, color:C.textMid, fontSize:15 }}>
                    <span style={{ color:C.red, fontWeight:700, flexShrink:0 }}>✗</span>{p}
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div style={{ background:"#f0fdf4", border:"1px solid rgba(5,150,105,.15)", borderRadius:"0 8px 8px 0", padding:"32px 28px" }}>
                <div style={{ fontSize:11, fontWeight:700, color:C.green, letterSpacing:".12em", marginBottom:20 }}>WITH CLIENTLOOP</div>
                {["Structured system tracking every client","Automated follow-up after every visit","Reminders before every appointment","30, 60 and 90-day re-engagement campaigns","Compounding revenue from repeat clients"].map((s,i)=>(
                  <div key={i} style={{ display:"flex", gap:12, marginBottom:14, fontSize:15 }}>
                    <span style={{ color:C.green, fontWeight:700, flexShrink:0 }}>✓</span>{s}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="section-pad" style={{ padding:"80px 28px", background:C.surface, borderBottom:`1px solid ${C.border}` }}>
        <div style={{ maxWidth:1120, margin:"0 auto" }}>
          <Reveal>
            <div style={{ marginBottom:52 }}>
              <div className="sl" style={{ marginBottom:12 }}>Packages</div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", flexWrap:"wrap", gap:16 }}>
                <h2 style={{ fontFamily:"'Instrument Serif',serif", fontSize:"clamp(28px,3.5vw,44px)", fontWeight:400, letterSpacing:"-.02em" }}>Transparent pricing.<br/>No surprises.</h2>
                <p style={{ color:C.textMuted, fontSize:14, maxWidth:260, lineHeight:1.6 }}>All packages include a 7-day free trial. Setup handled entirely by us.</p>
              </div>
            </div>
          </Reveal>
          <div className="service-grid" style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:1, border:`1px solid ${C.border}`, borderRadius:8, overflow:"hidden" }}>
            {services.map((s,i)=>(
              <Reveal key={i} delay={i*0.06}>
                <div style={{ background:C.surface, padding:"32px 28px", borderRight:i%2===0?`1px solid ${C.border}`:"none", borderBottom:i<2?`1px solid ${C.border}`:"none", position:"relative", transition:"background .2s" }}
                  onMouseEnter={e=>e.currentTarget.style.background="#f8faff"}
                  onMouseLeave={e=>e.currentTarget.style.background=C.surface}>
                  {s.badge && <div style={{ position:"absolute", top:16, right:16, background:s.badge==="Most Popular"?C.gradBlue:"linear-gradient(135deg,#059669,#0891b2)", color:"#fff", fontSize:10, fontWeight:700, padding:"3px 10px", borderRadius:3, letterSpacing:".05em" }}>{s.badge.toUpperCase()}</div>}
                  <div style={{ fontSize:11, color:C.textLight, fontWeight:600, letterSpacing:".1em", marginBottom:8 }}>{s.n}</div>
                  <div style={{ fontFamily:"'Instrument Serif',serif", fontSize:21, marginBottom:4 }}>{s.title}</div>
                  <div style={{ color:C.textMuted, fontSize:13, marginBottom:20, lineHeight:1.5 }}>{s.sub}</div>
                  <div style={{ height:1, background:C.border, marginBottom:20 }}/>
                  {s.pts.map((p,j)=>(
                    <div key={j} style={{ display:"flex", gap:9, marginBottom:9, fontSize:14, color:C.textMid }}>
                      <svg width="16" height="16" viewBox="0 0 16 16" style={{ flexShrink:0, marginTop:3 }}><path d="M3 8l3 3 7-7" stroke={s.acc} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg>
                      {p}
                    </div>
                  ))}
                  <div style={{ marginTop:24, display:"flex", alignItems:"baseline", gap:8 }}>
                    <span style={{ fontFamily:"'Instrument Serif',serif", fontSize:30, color:s.acc }}>{s.price}</span>
                    <span style={{ color:C.textMuted, fontSize:13 }}>{s.tag}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="section-pad" style={{ padding:"80px 28px", background:C.bg, borderBottom:`1px solid ${C.border}` }}>
        <div style={{ maxWidth:1120, margin:"0 auto" }}>
          <Reveal>
            <div style={{ textAlign:"center", marginBottom:56 }}>
              <div className="sl" style={{ marginBottom:12 }}>Process</div>
              <h2 style={{ fontFamily:"'Instrument Serif',serif", fontSize:"clamp(28px,3.5vw,44px)", fontWeight:400, letterSpacing:"-.02em" }}>Up and running in 48 hours.</h2>
            </div>
          </Reveal>
          <div className="process-grid" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:1, border:`1px solid ${C.border}`, borderRadius:8, overflow:"hidden" }}>
            {[
              {n:"01",t:"Discovery call",d:"A 15-minute conversation to understand your business, your clients, and where revenue is being lost."},
              {n:"02",t:"System setup",d:"We configure everything — reminders, follow-ups, and re-engagement sequences. Zero involvement from you."},
              {n:"03",t:"Clients return",d:"Your system runs automatically. Clients receive timely, personalised messages and return consistently."},
            ].map((s,i)=>(
              <Reveal key={i} delay={i*0.1}>
                <div className="process-item" style={{ background:C.surface, padding:"36px 28px", borderRight:i<2?`1px solid ${C.border}`:"none" }}>
                  <div style={{ fontFamily:"'Instrument Serif',serif", fontSize:44, color:C.border, marginBottom:18 }}>{s.n}</div>
                  <div style={{ fontFamily:"'Instrument Serif',serif", fontSize:19, marginBottom:10 }}>{s.t}</div>
                  <div style={{ color:C.textMid, fontSize:14, lineHeight:1.75 }}>{s.d}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-pad" style={{ padding:"80px 28px", background:C.surface, borderBottom:`1px solid ${C.border}` }}>
        <div style={{ maxWidth:1120, margin:"0 auto" }}>
          <Reveal>
            <div style={{ marginBottom:48 }}>
              <div className="sl" style={{ marginBottom:12 }}>Results</div>
              <h2 style={{ fontFamily:"'Instrument Serif',serif", fontSize:"clamp(28px,3.5vw,44px)", fontWeight:400, letterSpacing:"-.02em" }}>Client outcomes.</h2>
            </div>
          </Reveal>
          <div className="testimonials-grid" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:20 }}>
            {testimonials.map((t,i)=>(
              <Reveal key={i} delay={i*0.1}>
                <div className="card">
                  <div style={{ display:"flex", gap:2, marginBottom:14 }}>
                    {[...Array(5)].map((_,j)=>(
                      <svg key={j} width="13" height="13" viewBox="0 0 14 14"><path d="M7 1l1.5 4h4l-3.3 2.4 1.3 4L7 9 3.5 11.4l1.3-4L1.5 5h4z" fill={C.blue}/></svg>
                    ))}
                  </div>
                  <p style={{ color:C.textMid, fontSize:14, lineHeight:1.8, marginBottom:20, fontStyle:"italic" }}>"{t.text}"</p>
                  <div style={{ borderTop:`1px solid ${C.border}`, paddingTop:14 }}>
                    <div style={{ fontWeight:600, fontSize:14 }}>{t.name}</div>
                    <div style={{ color:C.textMuted, fontSize:12, marginTop:2 }}>{t.biz}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section-pad" style={{ padding:"80px 28px", background:C.bg }}>
        <div style={{ maxWidth:520, margin:"0 auto" }}>
          <Reveal>
            <div style={{ textAlign:"center", marginBottom:40 }}>
              <div className="sl" style={{ marginBottom:12 }}>Get Started</div>
              <h2 style={{ fontFamily:"'Instrument Serif',serif", fontSize:"clamp(28px,3.5vw,40px)", fontWeight:400, letterSpacing:"-.02em", marginBottom:12 }}>Book a free call.</h2>
              <p style={{ color:C.textMid, fontSize:15, lineHeight:1.7 }}>15 minutes. We will identify exactly where your business is losing clients.</p>
            </div>
            <div className="card">
              {done ? (
                <div style={{ textAlign:"center", padding:"40px 0" }}>
                  <div style={{ width:52, height:52, borderRadius:"50%", background:"rgba(5,150,105,.1)", border:"1px solid rgba(5,150,105,.2)", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 16px" }}>
                    <svg width="22" height="22" viewBox="0 0 24 24"><path d="M5 12l4 4 10-10" stroke={C.green} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg>
                  </div>
                  <div style={{ fontFamily:"'Instrument Serif',serif", fontSize:22, marginBottom:8 }}>Request received.</div>
                  <div style={{ color:C.textMid, fontSize:14 }}>We will reach out on WhatsApp within a few hours.</div>
                </div>
              ) : (
                <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
                  <div><span className="fl">Full Name</span><input placeholder="Your name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></div>
                  <div><span className="fl">Business Name</span><input placeholder="Your business" value={form.business} onChange={e=>setForm({...form,business:e.target.value})}/></div>
                  <div><span className="fl">Business Type</span>
                    <select value={form.type} onChange={e=>setForm({...form,type:e.target.value})}>
                      <option value="">Select type</option>
                      <option>Clinic / Hospital</option><option>Salon / Spa</option><option>Gym / Fitness</option><option>Other service business</option>
                    </select>
                  </div>
                  <div><span className="fl">WhatsApp Number</span><input placeholder="+91 98765 43210" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/></div>
                  <button className="btn-primary" style={{ justifyContent:"center", padding:15, marginTop:4 }}
                    onClick={()=>{
                      if(form.name&&form.phone){
                        const msg="New enquiry via ClientLoop website%0A%0AName: "+encodeURIComponent(form.name)+"%0ABusiness: "+encodeURIComponent(form.business||"Not provided")+"%0AType: "+encodeURIComponent(form.type||"Not specified")+"%0APhone: "+encodeURIComponent(form.phone)+"%0A%0AThey have requested a free call.";
                        window.open("https://wa.me/"+WA+"?text="+msg,"_blank");
                        setDone(true);
                      }
                    }}>
                    Request Free Call
                  </button>
                  <p style={{ color:C.textLight, fontSize:12, textAlign:"center" }}>No commitment. Straightforward conversation about your business.</p>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background:C.text, padding:"36px 28px" }}>
        <div className="footer-inner" style={{ maxWidth:1120, margin:"0 auto", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div style={{ display:"flex", alignItems:"center", gap:9 }}>
            <InfinityLogo size={26}/>
            <span style={{ color:"rgba(255,255,255,.8)", fontWeight:600, fontSize:15 }}>ClientLoop</span>
          </div>
          <div style={{ color:"rgba(255,255,255,.4)", fontSize:13 }}>Client Retention & Relationship Systems</div>
          <a href={WA_URL} target="_blank" rel="noopener noreferrer" style={{ color:"rgba(255,255,255,.6)", fontSize:13, textDecoration:"none", display:"flex", alignItems:"center", gap:6 }}>
            <WAIcon size={13}/> Contact on WhatsApp
          </a>
        </div>
      </footer>
    </div>
  );
}

function AdminLogin({ onLogin }) {
  const [pw, setPw] = useState("");
  const [err, setErr] = useState(false);
  const attempt = () => {
    if(pw===ADMIN_PW){ onLogin(); }
    else{ setErr(true); setTimeout(()=>setErr(false),2000); }
  };
  return (
    <div style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", background:C.bg }}>
      <div style={{ width:360 }}>
        <div style={{ textAlign:"center", marginBottom:36 }}>
          <InfinityLogo size={38}/>
          <div style={{ fontFamily:"'Instrument Serif',serif", fontSize:24, marginTop:14, marginBottom:6 }}>Admin Access</div>
          <div style={{ color:C.textMuted, fontSize:14 }}>Enter your password to continue</div>
        </div>
        <div className="card">
          <div style={{ marginBottom:14 }}>
            <span className="fl">Password</span>
            <input type="password" placeholder="Enter password" value={pw} onChange={e=>{setPw(e.target.value);setErr(false);}} onKeyDown={e=>e.key==="Enter"&&attempt()} style={{ borderColor:err?"rgba(220,38,38,.5)":"" }}/>
            {err && <div style={{ color:C.red, fontSize:12, marginTop:6 }}>Incorrect password.</div>}
          </div>
          <button className="btn-primary" style={{ width:"100%", justifyContent:"center" }} onClick={attempt}>Access Dashboard</button>
        </div>
      </div>
    </div>
  );
}

const INIT = [
  {id:1,name:"Skin Glow Clinic",type:"Clinic",contact:"Dr. Priya",phone:"9876543210",plan:"Appointment Reminders",status:"Active",since:"Apr 1",reminders:34,followups:12,reviews:5,nextAction:"Send monthly report",nextDate:"Apr 18",notes:"Sends daily list at 8pm. Very happy."},
  {id:2,name:"Bliss Salon",type:"Salon",contact:"Meena",phone:"9123456789",plan:"Full Follow-up System",status:"Trial",since:"Apr 10",reminders:8,followups:4,reviews:2,nextAction:"Trial check-in",nextDate:"Apr 17",notes:"7-day trial. Responsive."},
  {id:3,name:"FitLife Gym",type:"Gym",contact:"Arjun",phone:"9000011111",plan:"WhatsApp Setup",status:"Onboarding",since:"Apr 13",reminders:0,followups:0,reviews:0,nextAction:"Collect client list",nextDate:"Apr 15",notes:"New client."},
];

function ss(s){ if(s==="Active") return{bg:"rgba(5,150,105,.06)",color:"#047857",border:"rgba(5,150,105,.2)"}; if(s==="Trial") return{bg:"rgba(245,158,11,.06)",color:"#b45309",border:"rgba(245,158,11,.2)"}; return{bg:"rgba(8,145,178,.06)",color:C.teal,border:"rgba(8,145,178,.2)"}; }

function CRMDashboard() {
  const [clients,setClients]=useState(INIT);
  const [selId,setSelId]=useState(null);
  const [addOpen,setAddOpen]=useState(false);
  const [nc,setNc]=useState({name:"",type:"Clinic",contact:"",phone:"",plan:"Appointment Reminders"});
  const [logT,setLogT]=useState("");
  const sel=selId!==null?clients.find(c=>c.id===selId)||null:null;

  const addClient=()=>{
    if(!nc.name)return;
    setClients([...clients,{...nc,id:Date.now(),status:"Onboarding",since:"Today",reminders:0,followups:0,reviews:0,nextAction:"Collect info",nextDate:"ASAP",notes:""}]);
    setAddOpen(false);setNc({name:"",type:"Clinic",contact:"",phone:"",plan:"Appointment Reminders"});
  };
  const doLog=()=>{
    if(!logT||!sel)return;
    setClients(clients.map(c=>c.id===sel.id?{...c,notes:(c.notes?c.notes+"\n":"")+"— "+logT}:c));
    setLogT("");
  };

  return(
    <div style={{padding:"32px 24px",maxWidth:1060,margin:"0 auto"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:32,paddingBottom:24,borderBottom:`1px solid ${C.border}`}}>
        <div><div className="sl" style={{marginBottom:8}}>Operations</div><h2 style={{fontFamily:"'Instrument Serif',serif",fontWeight:400,fontSize:28}}>Client Dashboard</h2></div>
        <button className="btn-sm" onClick={()=>setAddOpen(true)}>Add Client</button>
      </div>
      <div className="four-col" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:1,border:`1px solid ${C.border}`,borderRadius:8,overflow:"hidden",marginBottom:28}}>
        {[{l:"Active Clients",v:clients.filter(c=>c.status==="Active").length,c:C.blue},{l:"Reminders Sent",v:clients.reduce((a,c)=>a+c.reminders,0),c:C.teal},{l:"Follow-ups Done",v:clients.reduce((a,c)=>a+c.followups,0),c:C.blue},{l:"Reviews Earned",v:clients.reduce((a,c)=>a+c.reviews,0),c:C.green}].map((s,i)=>(
          <div key={i} style={{background:C.surface,padding:"22px 20px",borderRight:i<3?`1px solid ${C.border}`:"none"}}>
            <div style={{fontFamily:"'Instrument Serif',serif",fontSize:36,color:s.c,letterSpacing:"-.02em",marginBottom:4}}>{s.v}</div>
            <div style={{fontSize:11,color:C.textMuted,fontWeight:600,letterSpacing:".05em"}}>{s.l.toUpperCase()}</div>
          </div>
        ))}
      </div>
      <div style={{display:"grid",gridTemplateColumns:sel?"1fr 1.3fr":"1fr",gap:16}}>
        <div style={{display:"flex",flexDirection:"column",gap:12}}>
          {clients.map(c=>{
            const st=ss(c.status);const act=sel&&sel.id===c.id;
            return(<div key={c.id} onClick={()=>setSelId(act?null:c.id)} style={{background:act?"#f0f5ff":C.surface,border:`1px solid ${act?C.blue:C.border}`,borderRadius:8,padding:22,cursor:"pointer",transition:"all .15s"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
                <div><div style={{fontWeight:600,fontSize:16}}>{c.name}</div><div style={{color:C.textMuted,fontSize:13,marginTop:2}}>{c.contact} · {c.type}</div></div>
                <span style={{background:st.bg,color:st.color,border:`1px solid ${st.border}`,padding:"3px 10px",borderRadius:3,fontSize:11,fontWeight:700}}>{c.status}</span>
              </div>
              <div style={{display:"flex",gap:20,fontSize:12,color:C.textMuted,marginBottom:12}}><span>{c.reminders} reminders</span><span>{c.followups} follow-ups</span><span>{c.reviews} reviews</span></div>
              <div style={{background:"#fffbeb",border:"1px solid rgba(245,158,11,.2)",borderRadius:4,padding:"8px 12px",fontSize:13,color:"#92400e"}}>Next: <strong>{c.nextAction}</strong> <span style={{color:C.textMuted}}>— {c.nextDate}</span></div>
            </div>);
          })}
        </div>
        {sel&&(
          <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:8,padding:24,height:"fit-content"}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:20,paddingBottom:16,borderBottom:`1px solid ${C.border}`}}>
              <div><div style={{fontWeight:600,fontSize:18}}>{sel.name}</div><div style={{color:C.textMuted,fontSize:13,marginTop:2}}>Since {sel.since} · {sel.plan}</div></div>
              <button onClick={()=>setSelId(null)} style={{background:C.bg,border:`1px solid ${C.border}`,color:C.textMuted,cursor:"pointer",fontSize:16,width:30,height:30,borderRadius:4,display:"flex",alignItems:"center",justifyContent:"center"}}>×</button>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:16}}>
              {[{l:"Contact",v:sel.contact},{l:"Phone",v:sel.phone},{l:"Plan",v:sel.plan},{l:"Status",v:sel.status}].map(f=>(
                <div key={f.l} style={{background:C.bg,borderRadius:4,padding:"10px 12px"}}>
                  <div style={{color:C.textMuted,fontSize:10,fontWeight:600,letterSpacing:".08em",marginBottom:2}}>{f.l.toUpperCase()}</div>
                  <div style={{fontSize:13,fontWeight:500}}>{f.v}</div>
                </div>
              ))}
            </div>
            <div style={{marginBottom:14}}>
              <span className="fl">Activity Log</span>
              <div style={{background:C.bg,border:`1px solid ${C.border}`,borderRadius:4,padding:"12px 14px",minHeight:80,fontSize:13,lineHeight:1.8,color:C.textMid,whiteSpace:"pre-wrap"}}>{sel.notes||<span style={{color:C.textLight}}>No activity logged yet.</span>}</div>
            </div>
            <div style={{display:"flex",gap:8,marginBottom:12}}>
              <input placeholder="Log an action..." value={logT} onChange={e=>setLogT(e.target.value)} onKeyDown={e=>e.key==="Enter"&&doLog()}/>
              <button className="btn-sm" style={{flexShrink:0}} onClick={doLog}>Log</button>
            </div>
            <a href={"https://wa.me/"+sel.phone} target="_blank" rel="noopener noreferrer" className="btn-wa" style={{width:"100%",justifyContent:"center",fontSize:13}}><WAIcon size={14}/> Message on WhatsApp</a>
          </div>
        )}
      </div>
      {addOpen&&(
        <div style={{position:"fixed",inset:0,background:"rgba(10,22,40,.5)",zIndex:200,display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(4px)"}} onClick={()=>setAddOpen(false)}>
          <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:8,padding:28,width:"90%",maxWidth:460,boxShadow:C.shadowLg}} onClick={e=>e.stopPropagation()}>
            <div style={{fontFamily:"'Instrument Serif',serif",fontSize:20,marginBottom:20}}>Add New Client</div>
            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              <div><span className="fl">Business Name</span><input placeholder="e.g. Bliss Salon" value={nc.name} onChange={e=>setNc({...nc,name:e.target.value})}/></div>
              <div><span className="fl">Contact Person</span><input value={nc.contact} onChange={e=>setNc({...nc,contact:e.target.value})}/></div>
              <div><span className="fl">WhatsApp Number</span><input value={nc.phone} onChange={e=>setNc({...nc,phone:e.target.value})}/></div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
                <div><span className="fl">Type</span><select value={nc.type} onChange={e=>setNc({...nc,type:e.target.value})}>{["Clinic","Salon","Gym","Other"].map(o=><option key={o}>{o}</option>)}</select></div>
                <div><span className="fl">Package</span><select value={nc.plan} onChange={e=>setNc({...nc,plan:e.target.value})}>{["WhatsApp Setup","Appointment Reminders","Full Follow-up System","WhatsApp Marketing"].map(o=><option key={o}>{o}</option>)}</select></div>
              </div>
              <div style={{display:"flex",gap:10,marginTop:4}}>
                <button className="btn-primary" style={{flex:1,justifyContent:"center"}} onClick={addClient}>Add Client</button>
                <button className="btn-ghost" onClick={()=>setAddOpen(false)}>Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Templates() {
  const [copied,setCopied]=useState(null);
  const [biz,setBiz]=useState("XYZ Clinic");
  const [cl,setCl]=useState("Priya");
  const [time,setTime]=useState("5:00 PM");
  const [review,setReview]=useState("g.page/yourreview");
  const [days,setDays]=useState("30");
  const copy=(text,id)=>{navigator.clipboard.writeText(text);setCopied(id);setTimeout(()=>setCopied(null),2200);};
  const groups=[
    {cat:"Appointment Reminders",acc:C.blue,items:[
      {id:"r1",label:"Same-day",text:`Hi ${cl}, this is a reminder for your appointment at ${biz} today at ${time}. We look forward to seeing you.`},
      {id:"r2",label:"Day before",text:`Hi ${cl}, a reminder that your appointment at ${biz} is tomorrow at ${time}. Let us know if you need to reschedule.`},
      {id:"r3",label:"Morning of",text:`Good morning ${cl}. Your appointment at ${biz} is today at ${time}. We look forward to welcoming you.`},
    ]},
    {cat:"Post-Visit Follow-up",acc:C.teal,items:[
      {id:"f1",label:"Thank you + review",text:`Hi ${cl}, thank you for visiting ${biz} today. We hope you had an excellent experience. A Google review would mean a great deal: ${review}`},
      {id:"f2",label:"Review nudge",text:`Hi ${cl}, we hope your recent visit to ${biz} went well. A brief Google review when you have a moment: ${review}`},
      {id:"f3",label:"Feedback",text:`Hi ${cl}, we hope you are well following your visit to ${biz}. Please let us know if there is anything we can improve.`},
    ]},
    {cat:"Re-engagement",acc:C.green,items:[
      {id:"c1",label:`${days}-day return`,text:`Hi ${cl}, it has been ${days} days since your last visit to ${biz}. We would love to welcome you back — book this week to secure your preferred slot.`},
      {id:"c2",label:"Gentle reminder",text:`Hi ${cl}, it may be time for your next visit to ${biz}. Shall we schedule an appointment?`},
      {id:"c3",label:"Special offer",text:`Hi ${cl}, we have a returning client offer available at ${biz} this week. Reply to book your slot.`},
    ]},
    {cat:"Broadcast & Campaigns",acc:C.blue,items:[
      {id:"b1",label:"Festival offer",text:`Greetings from ${biz}. To celebrate [Festival], we are offering [X]% off all services this week. Limited slots — reply to book.`},
      {id:"b2",label:"New service",text:`Hi ${cl}, we are pleased to announce that ${biz} has launched [NEW SERVICE]. Book this week to be among the first.`},
      {id:"b3",label:"Trial pitch",text:`Hi, we are offering a complimentary 7-day trial of our client retention system for businesses like ${biz} — automated reminders, follow-ups, and re-engagement on WhatsApp. Interested?`},
    ]},
  ];
  const fields=[{l:"Business name",v:biz,s:setBiz},{l:"Client name",v:cl,s:setCl},{l:"Appointment time",v:time,s:setTime},{l:"Review link",v:review,s:setReview},{l:"Days since visit",v:days,s:setDays}];
  return(
    <div style={{padding:"32px 24px",maxWidth:860,margin:"0 auto"}}>
      <div style={{marginBottom:32,paddingBottom:24,borderBottom:`1px solid ${C.border}`}}>
        <div className="sl" style={{marginBottom:8}}>Operations</div>
        <h2 style={{fontFamily:"'Instrument Serif',serif",fontWeight:400,fontSize:28,letterSpacing:"-.02em"}}>Message Templates</h2>
        <p style={{color:C.textMuted,fontSize:14,marginTop:6}}>Personalise and copy. All messages update in real time.</p>
      </div>
      <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:8,padding:24,marginBottom:32}}>
        <div className="sl" style={{marginBottom:14}}>Personalise</div>
        <div className="three-col" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>
          {fields.map(f=><div key={f.l}><span className="fl">{f.l}</span><input value={f.v} onChange={e=>f.s(e.target.value)}/></div>)}
        </div>
      </div>
      {groups.map((g,gi)=>(
        <div key={gi} style={{marginBottom:32}}>
          <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:14}}>
            <div style={{width:3,height:18,background:g.acc,borderRadius:2}}/>
            <div style={{fontFamily:"'Instrument Serif',serif",fontSize:19}}>{g.cat}</div>
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {g.items.map(t=>(
              <div key={t.id} style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:8,padding:22,transition:"border-color .15s"}}
                onMouseEnter={e=>e.currentTarget.style.borderColor=g.acc+"55"}
                onMouseLeave={e=>e.currentTarget.style.borderColor=C.border}>
                <div style={{fontSize:10,fontWeight:700,color:C.textMuted,letterSpacing:".1em",marginBottom:8}}>{t.label.toUpperCase()}</div>
                <p style={{fontSize:14.5,lineHeight:1.8,color:C.text,marginBottom:14}}>{t.text}</p>
                <div style={{display:"flex",gap:8}}>
                  <button onClick={()=>copy(t.text,t.id)} style={{background:copied===t.id?"rgba(26,86,214,.06)":C.bg,border:`1px solid ${copied===t.id?C.blue:C.border}`,color:copied===t.id?C.blue:C.textMuted,padding:"7px 14px",borderRadius:4,fontSize:12.5,cursor:"pointer",transition:"all .15s",fontFamily:"'Outfit',sans-serif",fontWeight:600}}>
                    {copied===t.id?"Copied":"Copy message"}
                  </button>
                  <a href={"https://wa.me/"+WA+"?text="+encodeURIComponent(t.text)} target="_blank" rel="noopener noreferrer" className="btn-wa" style={{fontSize:12,padding:"7px 12px"}}>
                    <WAIcon size={12}/> Send
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function AdminShell({ onExit }) {
  const [tab,setTab]=useState("CRM");
  return(
    <div>
      <div style={{background:C.text,borderBottom:"1px solid rgba(255,255,255,.08)"}}>
        <div style={{maxWidth:1120,margin:"0 auto",padding:"0 24px",display:"flex",alignItems:"center",justifyContent:"space-between",height:52}}>
          <div style={{display:"flex",alignItems:"center",gap:20}}>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <InfinityLogo size={24}/>
              <span style={{color:"rgba(255,255,255,.8)",fontWeight:600,fontSize:14}}>ClientLoop</span>
              <span style={{color:"rgba(255,255,255,.3)",fontSize:11,marginLeft:4}}>Admin</span>
            </div>
            <div style={{display:"flex",gap:2}}>
              {["CRM","Templates"].map(t=>(
                <button key={t} onClick={()=>setTab(t)} style={{background:tab===t?"rgba(255,255,255,.1)":"transparent",border:"none",color:tab===t?"rgba(255,255,255,.9)":"rgba(255,255,255,.4)",padding:"5px 12px",borderRadius:4,fontSize:13,cursor:"pointer",fontFamily:"'Outfit',sans-serif"}}>{t==="CRM"?"CRM Dashboard":"WA Templates"}</button>
              ))}
            </div>
          </div>
          <button onClick={onExit} style={{background:"rgba(255,255,255,.08)",border:"1px solid rgba(255,255,255,.1)",color:"rgba(255,255,255,.5)",padding:"5px 12px",borderRadius:4,fontSize:12,cursor:"pointer",fontFamily:"'Outfit',sans-serif"}}>Exit Admin</button>
        </div>
      </div>
      {tab==="CRM"&&<CRMDashboard/>}
      {tab==="Templates"&&<Templates/>}
    </div>
  );
}

export default function App() {
  const [view,setView]=useState("website");
  const [auth,setAuth]=useState(false);
  return(
    <>
      <style>{GS}</style>
      {view==="website"&&<><Nav onAdmin={()=>setView("admin")}/><Website/><a href={WA_URL} target="_blank" rel="noopener noreferrer" className="wa-float"><WAIcon/> Book Free Call</a></>}
      {view==="admin"&&!auth&&<AdminLogin onLogin={()=>{setAuth(true);setView("admin");}}/>}
      {view==="admin"&&auth&&<AdminShell onExit={()=>{setView("website");setAuth(false);}}/>}
    </>
  );
}
