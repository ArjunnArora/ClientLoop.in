import { useState, useEffect, useRef } from "react";

const WHATSAPP_NUMBER = "919355513151";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hi%2C%20I%27d%20like%20to%20book%20a%20free%20call%20with%20ClientLoop`;
const ADMIN_PASSWORD = "clientloop2024";

const C = {
  blue:"#1a56d6", blueDark:"#1240a8", blueMid:"#2563eb",
  teal:"#0891b2", green:"#059669", greenDark:"#047857",
  gradMain:"linear-gradient(120deg,#1a56d6 0%,#0891b2 50%,#059669 100%)",
  gradBlue:"linear-gradient(135deg,#1a56d6,#0891b2)",
  gradGreen:"linear-gradient(135deg,#059669,#0891b2)",
  bg:"#f8faff", surface:"#ffffff", border:"#e2eaf6",
  text:"#0a1628", textMid:"#2d4263", textMuted:"#5d7399", textLight:"#94a8c4",
  red:"#dc2626", shadow:"0 1px 8px rgba(26,86,214,0.08)",
  shadowMd:"0 4px 24px rgba(26,86,214,0.12)",
  shadowLg:"0 12px 48px rgba(26,86,214,0.16)",
};

const GS = `
@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Outfit:wght@300;400;500;600;700&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
html{scroll-behavior:smooth;}
body{background:${C.bg};color:${C.text};font-family:'Outfit',sans-serif;font-size:16px;line-height:1.6;-webkit-font-smoothing:antialiased;}
::-webkit-scrollbar{width:4px;}
::-webkit-scrollbar-track{background:${C.bg};}
::-webkit-scrollbar-thumb{background:${C.border};border-radius:10px;}
@keyframes fadeUp{from{opacity:0;transform:translateY(24px);}to{opacity:1;transform:translateY(0);}}
@keyframes pulseDot{0%,100%{box-shadow:0 0 0 0 rgba(5,150,105,.4);}70%{box-shadow:0 0 0 7px rgba(5,150,105,0);}}
@keyframes lineGrow{from{width:0;}to{width:100%;}}
.reveal{opacity:0;transform:translateY(20px);transition:opacity .7s cubic-bezier(.4,0,.2,1),transform .7s cubic-bezier(.4,0,.2,1);}
.reveal.visible{opacity:1;transform:translateY(0);}
.fu{animation:fadeUp .6s ease both;}
.fu2{animation:fadeUp .6s .12s ease both;}
.fu3{animation:fadeUp .6s .22s ease both;}
.fu4{animation:fadeUp .6s .32s ease both;}
.ldot{width:8px;height:8px;background:${C.green};border-radius:50%;display:inline-block;animation:pulseDot 2s infinite;}

.btn-wa{display:inline-flex;align-items:center;gap:10px;background:#075e54;color:#fff;border:none;padding:14px 30px;border-radius:4px;font-family:'Outfit',sans-serif;font-weight:600;font-size:14px;cursor:pointer;transition:all .2s;text-decoration:none;letter-spacing:.02em;}
.btn-wa:hover{background:#064e45;transform:translateY(-1px);box-shadow:0 8px 24px rgba(7,94,84,.3);}
.btn-primary{display:inline-flex;align-items:center;gap:8px;background:${C.gradMain};color:#fff;border:none;padding:14px 30px;border-radius:4px;font-family:'Outfit',sans-serif;font-weight:600;font-size:14px;cursor:pointer;transition:all .2s;text-decoration:none;letter-spacing:.02em;box-shadow:${C.shadowMd};}
.btn-primary:hover{transform:translateY(-1px);box-shadow:${C.shadowLg};filter:brightness(1.05);}
.btn-ghost{display:inline-flex;align-items:center;gap:8px;background:transparent;color:${C.blue};border:1.5px solid ${C.border};padding:13px 28px;border-radius:4px;font-family:'Outfit',sans-serif;font-weight:500;font-size:14px;cursor:pointer;transition:all .2s;}
.btn-ghost:hover{border-color:${C.blue};background:#f0f5ff;}
.btn-sm{display:inline-flex;align-items:center;gap:6px;background:${C.gradMain};color:#fff;border:none;padding:10px 20px;border-radius:4px;font-family:'Outfit',sans-serif;font-weight:600;font-size:13px;cursor:pointer;transition:all .2s;}
.btn-sm:hover{filter:brightness(1.07);transform:translateY(-1px);}

input,textarea,select{background:${C.surface};border:1.5px solid ${C.border};color:${C.text};padding:12px 16px;border-radius:4px;font-family:'Outfit',sans-serif;font-size:14px;width:100%;outline:none;transition:border-color .2s,box-shadow .2s;}
input:focus,textarea:focus,select:focus{border-color:${C.blue};box-shadow:0 0 0 3px rgba(26,86,214,.08);}
input::placeholder,textarea::placeholder{color:${C.textLight};}
select option{background:#fff;}
.field-label{display:block;font-size:11px;font-weight:600;color:${C.textMuted};letter-spacing:.1em;margin-bottom:6px;text-transform:uppercase;}

.nav-bar{background:rgba(248,250,255,.95);backdrop-filter:blur(20px);border-bottom:1px solid ${C.border};position:sticky;top:0;z-index:100;}
.card{background:${C.surface};border:1px solid ${C.border};border-radius:8px;padding:28px;box-shadow:${C.shadow};}

.wa-float{position:fixed;bottom:32px;right:32px;z-index:999;display:inline-flex;align-items:center;gap:10px;background:#075e54;color:#fff;border:none;padding:14px 24px;border-radius:4px;font-family:'Outfit',sans-serif;font-weight:600;font-size:13px;cursor:pointer;box-shadow:0 8px 32px rgba(7,94,84,.35);transition:all .2s;text-decoration:none;}
.wa-float:hover{background:#064e45;transform:translateY(-2px);box-shadow:0 14px 44px rgba(7,94,84,.45);}

.stat-number{font-family:'Instrument Serif',serif;font-size:56px;line-height:1;letter-spacing:-.02em;}
.section-label{font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:${C.textMuted};}
.divider{height:1px;background:${C.border};margin:0;}


/* ── MOBILE RESPONSIVE ────────────────────────────── */
@media(max-width:768px){
  .nav-bar .nav-inner{padding:0 16px;height:58px;}
  .nav-links{display:none;}
  .hero-grid{grid-template-columns:1fr !important;gap:32px !important;padding:60px 20px 48px !important;}
  .hero-card{display:none !important;}
  .stats-grid{grid-template-columns:1fr !important;}
  .stats-grid > div{border-right:none !important;border-bottom:1px solid #e2eaf6;padding:28px 20px !important;}
  .stats-grid > div:last-child{border-bottom:none;}
  .ba-grid{grid-template-columns:1fr !important;}
  .services-grid{grid-template-columns:1fr !important;}
  .process-grid{grid-template-columns:1fr !important;}
  .process-grid > div{border-right:none !important;border-bottom:1px solid #e2eaf6;}
  .process-grid > div:last-child{border-bottom:none;}
  .testimonials-grid{grid-template-columns:1fr !important;}
  .section-inner{padding:60px 20px !important;}
  .stat-number{font-size:42px !important;}
  .wa-float{bottom:16px;right:16px;padding:12px 16px;font-size:12px;}
  .btn-wa,.btn-primary,.btn-ghost{font-size:13px;padding:12px 20px;}
  .hero-buttons{flex-direction:column;gap:10px !important;}
  .hero-buttons a,.hero-buttons button{width:100%;justify-content:center;}
  .footer-inner{flex-direction:column;gap:12px;text-align:center;}
  .nav-cta{display:none;}
}

/* Admin panel styles */
.admin-card{background:${C.surface};border:1px solid ${C.border};border-radius:8px;padding:24px;box-shadow:${C.shadow};}
.status-badge{display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:3px;font-size:11px;font-weight:600;letter-spacing:.04em;}
`;

function InfinityLogo({ size = 36 }) {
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

function Nav({ onAdminClick }) {
  const scrollTo = (id) => { const el = document.getElementById(id); if(el) el.scrollIntoView({behavior:"smooth"}); };
  return (
    <div className="nav-bar">
      <div style={{ maxWidth:1120, margin:"0 auto", padding:"0 32px", display:"flex", alignItems:"center", justifyContent:"space-between", height:68 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <InfinityLogo size={34}/>
          <div style={{ fontFamily:"'Outfit',sans-serif", fontWeight:700, fontSize:18, letterSpacing:"-.01em" }}>
            <span style={{ background:C.gradBlue, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Client</span>
            <span style={{ background:C.gradGreen, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Loop</span>
          </div>
        </div>
        <div className="nav-links" style={{ display:"flex", gap:32 }}>
          {["Services","Process","Contact"].map(t=>(
            <button key={t} onClick={()=>scrollTo(t.toLowerCase())} style={{ background:"none", border:"none", color:C.textMuted, fontSize:14, fontWeight:500, cursor:"pointer", fontFamily:"'Outfit',sans-serif", transition:"color .2s" }}
              onMouseEnter={e=>e.target.style.color=C.text} onMouseLeave={e=>e.target.style.color=C.textMuted}>
              {t}
            </button>
          ))}
        </div>
        <div className="nav-cta" style={{ display:"flex", gap:10, alignItems:"center" }}>
          <button onClick={onAdminClick} style={{ background:"none", border:"none", color:C.textLight, fontSize:12, cursor:"pointer", fontFamily:"'Outfit',sans-serif", letterSpacing:".06em" }}>Admin</button>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-wa" style={{ padding:"9px 18px", fontSize:13 }}>
            <WAIcon size={14}/> Book Free Call
          </a>
        </div>
      </div>
    </div>
  );
}

function Website({ onAdminClick }) {
  const [formData, setFormData] = useState({ name:"", business:"", type:"", phone:"" });
  const [submitted, setSubmitted] = useState(false);

  const services = [
    { num:"01", title:"WhatsApp Setup", sub:"Professional profile, configured in 48 hours", pts:["Business profile & service catalogue","Greeting & away message configuration","Quick reply templates","Basic automation installed"], price:"₹2,999", tag:"one-time", accent:C.blue },
    { num:"02", title:"Appointment Reminders", sub:"Eliminate no-shows and missed appointments", pts:["Automated reminders — same day & day before","Personalised with client name and timing","Reschedule option built in","Monthly monitoring & support"], price:"₹4,999", tag:"setup + ₹1,999/mo", badge:"Most Popular", accent:C.teal },
    { num:"03", title:"Full Follow-up System", sub:"The complete client retention engine", pts:["Post-visit follow-up & review requests","Revisit reminders at 30, 60 and 90 days","Festival & promotional broadcasts","End-to-end retention strategy"], price:"₹7,999", tag:"setup + ₹2,999/mo", badge:"Best Value", accent:C.green },
    { num:"04", title:"WhatsApp Marketing", sub:"Re-engage your existing client base", pts:["Broadcast message design & copywriting","Offer and festival campaign setup","Database organisation","Monthly campaign management"], price:"₹3,999", tag:"per month", accent:C.blue },
  ];

  const testimonials = [
    { name:"Dr. Anita Sharma", biz:"Skin Glow Clinic, Delhi", text:"Within two weeks, 40% of lapsed patients returned. The reminder system alone recovered over ₹30,000 in appointments that would have been missed." },
    { name:"Meena Kapoor", biz:"Bliss Salon, Gurgaon", text:"Our Google reviews went from 12 to 47 in a single month. Clients genuinely appreciate the follow-through — it sets us apart from every competitor." },
    { name:"Arjun Singh", biz:"FitLife Gym, Noida", text:"Member retention improved significantly. The re-engagement messages for inactive members are remarkably effective. Simple system, measurable results." },
  ];

  return (
    <div>
      {/* HERO */}
      <section style={{ background:"linear-gradient(160deg,#f0f5ff 0%,#f0fdf8 100%)", overflow:"hidden", position:"relative", borderBottom:`1px solid ${C.border}` }}>
        <div style={{ position:"absolute", top:0, right:0, width:600, height:600, background:"radial-gradient(ellipse at top right,rgba(26,86,214,.05) 0%,transparent 60%)", pointerEvents:"none" }}/>
        <div style={{ maxWidth:1120, margin:"0 auto", padding:"120px 32px 100px", display:"grid", gridTemplateColumns:"1fr 1fr", gap:80, alignItems:"center" }}>
          <div>
            <div className="fu" style={{ display:"inline-flex", alignItems:"center", gap:8, marginBottom:28, padding:"5px 14px", border:`1px solid rgba(26,86,214,.2)`, borderRadius:3, background:"rgba(26,86,214,.04)" }}>
              <span className="ldot"/>
              <span style={{ fontSize:12, fontWeight:600, color:C.blue, letterSpacing:".08em" }}>CLIENT RETENTION & RELATIONSHIP SYSTEMS</span>
            </div>
            <h1 className="fu" style={{ fontFamily:"'Instrument Serif',serif", fontSize:"clamp(42px,4.5vw,62px)", fontWeight:400, lineHeight:1.06, letterSpacing:"-.02em", marginBottom:24, color:C.text }}>
              Stop losing clients<br/>
              <span style={{ fontStyle:"italic", background:C.gradMain, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>after they leave.</span>
            </h1>
            <p className="fu2" style={{ color:C.textMid, fontSize:17, lineHeight:1.8, marginBottom:40, maxWidth:460, fontWeight:300 }}>
              We build WhatsApp follow-up systems for clinics, salons and gyms — so every client returns, leaves a review, and refers their network.
            </p>
            <div className="fu3" style={{ display:"flex", gap:12, flexWrap:"wrap", marginBottom:48 }}>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-wa">
                <WAIcon/> Book a Free Call
              </a>
              <button className="btn-ghost" onClick={()=>document.getElementById("services").scrollIntoView({behavior:"smooth"})}>
                View Packages
              </button>
            </div>
            <div className="fu4" style={{ display:"flex", gap:40, paddingTop:32, borderTop:`1px solid ${C.border}` }}>
              {[["7 days","Free trial period"],["48 hrs","Setup time"],["₹2,999","Starting price"]].map(([n,l])=>(
                <div key={l}>
                  <div style={{ fontFamily:"'Instrument Serif',serif", fontSize:26, fontWeight:400, color:C.blue, letterSpacing:"-.01em" }}>{n}</div>
                  <div style={{ fontSize:12, color:C.textMuted, fontWeight:500, marginTop:2 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="fu2">
            <div style={{ background:C.surface, borderRadius:8, padding:36, boxShadow:C.shadowLg, border:`1px solid ${C.border}`, position:"relative" }}>
              <div style={{ position:"absolute", top:-1, left:36, right:36, height:3, background:C.gradMain, borderRadius:"0 0 3px 3px" }}/>
              <div style={{ display:"inline-flex", alignItems:"center", gap:6, background:"rgba(5,150,105,.08)", border:"1px solid rgba(5,150,105,.2)", borderRadius:3, padding:"4px 12px", marginBottom:24, fontSize:11, fontWeight:700, color:C.green, letterSpacing:".08em" }}>
                7-DAY FREE TRIAL — NO COMMITMENT
              </div>
              <div style={{ display:"flex", gap:16, alignItems:"center", marginBottom:24, paddingBottom:24, borderBottom:`1px solid ${C.border}` }}>
                <div style={{ width:64, height:64, borderRadius:"50%", overflow:"hidden", border:`2px solid ${C.border}`, flexShrink:0, background:C.bg }}>
                  <img src="/IMG_1655.png" alt="Founder" style={{ width:"100%", height:"100%", objectFit:"cover" }} onError={e=>e.target.style.display="none"}/>
                </div>
                <div>
                  <div style={{ fontWeight:600, fontSize:16 }}>ClientLoop Founder</div>
                  <div style={{ color:C.textMuted, fontSize:13, marginTop:2 }}>Client Retention Specialist</div>
                </div>
              </div>
              <p style={{ color:C.textMid, fontSize:14, lineHeight:1.8, marginBottom:24, fontStyle:"italic", borderLeft:`3px solid ${C.border}`, paddingLeft:16 }}>
                "Most businesses are excellent at acquiring clients. The revenue is in retaining them. ClientLoop makes that systematic and effortless."
              </p>
              {[["Zero technical setup required","All configuration handled end-to-end"],["Results within 7 days","Or the trial is completely free"],["No long-term contract","Month-to-month, cancel anytime"]].map(([t,s],i)=>(
                <div key={i} style={{ display:"flex", gap:12, marginBottom:14 }}>
                  <div style={{ width:20, height:20, borderRadius:"50%", background:"rgba(5,150,105,.1)", border:"1px solid rgba(5,150,105,.25)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, marginTop:2 }}>
                    <svg width="10" height="10" viewBox="0 0 10 10"><path d="M2 5l2 2 4-4" stroke={C.green} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg>
                  </div>
                  <div>
                    <div style={{ fontSize:14, fontWeight:500 }}>{t}</div>
                    <div style={{ fontSize:12, color:C.textMuted, marginTop:1 }}>{s}</div>
                  </div>
                </div>
              ))}
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-wa" style={{ width:"100%", justifyContent:"center", marginTop:24 }}>
                <WAIcon/> Start Free Trial
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section style={{ background:C.surface, borderBottom:`1px solid ${C.border}` }}>
        <div style={{ maxWidth:1120, margin:"0 auto", padding:"72px 32px", display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:0 }}>
          {[{n:"70%",l:"of leads go cold due to\ndelayed follow-up",c:C.blue},{n:"5 min",l:"the window clients expect\na response within",c:C.teal},{n:"3×",l:"more lifetime revenue from\nreturning clients vs new",c:C.green}].map((s,i)=>(
            <Reveal key={s.n} delay={i*0.1}>
              <div style={{ textAlign:"center", padding:"0 40px", borderRight:i<2?`1px solid ${C.border}`:"none" }}>
                <div className="stat-number" style={{ background:`linear-gradient(135deg,${s.c},${s.c}99)`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", marginBottom:12 }}>{s.n}</div>
                <div style={{ color:C.textMid, fontSize:14, lineHeight:1.65, whiteSpace:"pre-line" }}>{s.l}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* BEFORE / AFTER */}
      <section style={{ padding:"100px 32px", background:C.bg }}>
        <div style={{ maxWidth:1120, margin:"0 auto" }}>
          <Reveal>
            <div style={{ textAlign:"center", marginBottom:64 }}>
              <div className="section-label" style={{ marginBottom:16 }}>The Problem</div>
              <h2 style={{ fontFamily:"'Instrument Serif',serif", fontSize:"clamp(32px,3.5vw,48px)", fontWeight:400, letterSpacing:"-.02em", lineHeight:1.1 }}>
                Most businesses run on<br/>
                <span style={{ fontStyle:"italic", color:C.red }}>chaos and guesswork.</span>
              </h2>
            </div>
          </Reveal>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:2 }}>
            <Reveal>
              <div style={{ background:"#fff5f5", border:`1px solid rgba(220,38,38,.15)`, borderRadius:"8px 0 0 8px", padding:40 }}>
                <div style={{ fontSize:11, fontWeight:700, color:C.red, letterSpacing:".12em", marginBottom:24 }}>WITHOUT CLIENTLOOP</div>
                {["WhatsApp, notebook, and no system","No follow-up after client visits","Appointments missed with no reminders","Former clients never re-engaged","Revenue leaking at every stage"].map((p,i)=>(
                  <div key={i} style={{ display:"flex", gap:14, marginBottom:16, color:C.textMid, fontSize:15, lineHeight:1.5 }}>
                    <div style={{ width:18, height:18, borderRadius:"50%", background:"rgba(220,38,38,.1)", border:"1px solid rgba(220,38,38,.2)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, marginTop:2 }}>
                      <svg width="8" height="8" viewBox="0 0 8 8"><path d="M2 2l4 4M6 2L2 6" stroke={C.red} strokeWidth="1.5" strokeLinecap="round" fill="none"/></svg>
                    </div>
                    {p}
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div style={{ background:"#f0fdf8", border:`1px solid rgba(5,150,105,.15)`, borderRadius:"0 8px 8px 0", padding:40 }}>
                <div style={{ fontSize:11, fontWeight:700, color:C.green, letterSpacing:".12em", marginBottom:24 }}>WITH CLIENTLOOP</div>
                {["Structured system tracking every client","Automated follow-up within hours of visit","Reminders sent before every appointment","30, 60 and 90-day re-engagement campaigns","Compounding revenue from repeat clients"].map((s,i)=>(
                  <div key={i} style={{ display:"flex", gap:14, marginBottom:16, fontSize:15, lineHeight:1.5 }}>
                    <div style={{ width:18, height:18, borderRadius:"50%", background:"rgba(5,150,105,.1)", border:"1px solid rgba(5,150,105,.2)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, marginTop:2 }}>
                      <svg width="10" height="10" viewBox="0 0 10 10"><path d="M2 5l2 2 4-4" stroke={C.green} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg>
                    </div>
                    {s}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" style={{ padding:"100px 32px", background:C.surface, borderTop:`1px solid ${C.border}` }}>
        <div style={{ maxWidth:1120, margin:"0 auto" }}>
          <Reveal>
            <div style={{ marginBottom:64 }}>
              <div className="section-label" style={{ marginBottom:16 }}>Packages</div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end" }}>
                <h2 style={{ fontFamily:"'Instrument Serif',serif", fontSize:"clamp(32px,3.5vw,48px)", fontWeight:400, letterSpacing:"-.02em" }}>
                  Transparent pricing.<br/>No surprises.
                </h2>
                <p style={{ color:C.textMuted, fontSize:14, maxWidth:280, textAlign:"right", lineHeight:1.6 }}>All packages include a 7-day free trial. Setup handled entirely by us.</p>
              </div>
            </div>
          </Reveal>
          <div className="services-grid" style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:1, border:`1px solid ${C.border}`, borderRadius:8, overflow:"hidden" }}>
            {services.map((s,i)=>(
              <Reveal key={i} delay={i*0.06}>
                <div style={{ background:C.surface, padding:36, borderRight:i%2===0?`1px solid ${C.border}`:"none", borderBottom:i<2?`1px solid ${C.border}`:"none", position:"relative", transition:"background .2s" }}
                  onMouseEnter={e=>e.currentTarget.style.background="#f8faff"}
                  onMouseLeave={e=>e.currentTarget.style.background=C.surface}>
                  {s.badge && <div style={{ position:"absolute", top:20, right:20, background:s.badge==="Most Popular"?C.gradBlue:C.gradGreen, color:"#fff", fontSize:10, fontWeight:700, padding:"3px 10px", borderRadius:3, letterSpacing:".06em" }}>{s.badge.toUpperCase()}</div>}
                  <div style={{ fontSize:11, color:C.textLight, fontWeight:600, letterSpacing:".1em", marginBottom:8 }}>{s.num}</div>
                  <div style={{ fontFamily:"'Instrument Serif',serif", fontWeight:400, fontSize:22, marginBottom:4, letterSpacing:"-.01em" }}>{s.title}</div>
                  <div style={{ color:C.textMuted, fontSize:13, marginBottom:24, lineHeight:1.5 }}>{s.sub}</div>
                  <div style={{ height:1, background:C.border, marginBottom:24 }}/>
                  {s.pts.map((p,j)=>(
                    <div key={j} style={{ display:"flex", gap:10, marginBottom:10, fontSize:14, color:C.textMid }}>
                      <svg width="16" height="16" viewBox="0 0 16 16" style={{ flexShrink:0, marginTop:3 }}><path d="M3 8l3 3 7-7" stroke={s.accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg>
                      {p}
                    </div>
                  ))}
                  <div style={{ marginTop:28, display:"flex", alignItems:"baseline", gap:8 }}>
                    <span style={{ fontFamily:"'Instrument Serif',serif", fontWeight:400, fontSize:32, color:s.accent, letterSpacing:"-.01em" }}>{s.price}</span>
                    <span style={{ color:C.textMuted, fontSize:13 }}>{s.tag}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" style={{ padding:"100px 32px", background:C.bg, borderTop:`1px solid ${C.border}` }}>
        <div style={{ maxWidth:1120, margin:"0 auto" }}>
          <Reveal>
            <div style={{ textAlign:"center", marginBottom:72 }}>
              <div className="section-label" style={{ marginBottom:16 }}>Process</div>
              <h2 style={{ fontFamily:"'Instrument Serif',serif", fontSize:"clamp(32px,3.5vw,48px)", fontWeight:400, letterSpacing:"-.02em" }}>Up and running in 48 hours.</h2>
            </div>
          </Reveal>
          <div className="process-grid" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:1, border:`1px solid ${C.border}`, borderRadius:8, overflow:"hidden" }}>
            {[
              { n:"01", title:"Discovery call", desc:"A 15-minute conversation to understand your business, your clients, and where revenue is being lost." },
              { n:"02", title:"System setup", desc:"We configure everything — reminders, follow-ups, and re-engagement sequences. Zero involvement required from you." },
              { n:"03", title:"Clients return", desc:"Your system runs automatically. Clients receive timely, personalised messages and return consistently." },
            ].map((s,i)=>(
              <Reveal key={i} delay={i*0.1}>
                <div style={{ background:C.surface, padding:40, borderRight:i<2?`1px solid ${C.border}`:"none" }}>
                  <div style={{ fontFamily:"'Instrument Serif',serif", fontSize:48, color:C.border, fontWeight:400, marginBottom:20, letterSpacing:"-.02em" }}>{s.n}</div>
                  <div style={{ fontFamily:"'Instrument Serif',serif", fontSize:20, fontWeight:400, marginBottom:12, letterSpacing:"-.01em" }}>{s.title}</div>
                  <div style={{ color:C.textMid, fontSize:14, lineHeight:1.75 }}>{s.desc}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding:"100px 32px", background:C.surface, borderTop:`1px solid ${C.border}` }}>
        <div style={{ maxWidth:1120, margin:"0 auto" }}>
          <Reveal>
            <div style={{ marginBottom:64 }}>
              <div className="section-label" style={{ marginBottom:16 }}>Results</div>
              <h2 style={{ fontFamily:"'Instrument Serif',serif", fontSize:"clamp(32px,3.5vw,48px)", fontWeight:400, letterSpacing:"-.02em" }}>Client outcomes.</h2>
            </div>
          </Reveal>
          <div className="testimonials-grid" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:20 }}>
            {testimonials.map((t,i)=>(
              <Reveal key={i} delay={i*0.1}>
                <div className="card" style={{ borderRadius:8 }}>
                  <div style={{ display:"flex", gap:2, marginBottom:16 }}>
                    {[...Array(5)].map((_,j)=>(
                      <svg key={j} width="14" height="14" viewBox="0 0 14 14"><path d="M7 1l1.5 4h4l-3.3 2.4 1.3 4L7 9 3.5 11.4l1.3-4L1.5 5h4z" fill={C.blue}/></svg>
                    ))}
                  </div>
                  <p style={{ color:C.textMid, fontSize:14, lineHeight:1.8, marginBottom:24, fontStyle:"italic" }}>"{t.text}"</p>
                  <div style={{ borderTop:`1px solid ${C.border}`, paddingTop:16 }}>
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
      <section id="contact" style={{ padding:"100px 32px", background:C.bg, borderTop:`1px solid ${C.border}` }}>
        <div style={{ maxWidth:560, margin:"0 auto" }}>
          <Reveal>
            <div style={{ textAlign:"center", marginBottom:48 }}>
              <div className="section-label" style={{ marginBottom:16 }}>Get Started</div>
              <h2 style={{ fontFamily:"'Instrument Serif',serif", fontSize:"clamp(32px,3.5vw,44px)", fontWeight:400, letterSpacing:"-.02em", marginBottom:16 }}>Book a free call.</h2>
              <p style={{ color:C.textMid, fontSize:15, lineHeight:1.7 }}>15 minutes. We will identify exactly where your business is losing clients and how to fix it.</p>
            </div>
            <div className="card" style={{ borderRadius:8, border:`1px solid ${C.border}` }}>
              {submitted ? (
                <div style={{ textAlign:"center", padding:"48px 0" }}>
                  <div style={{ width:56, height:56, borderRadius:"50%", background:"rgba(5,150,105,.1)", border:"1px solid rgba(5,150,105,.2)", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 20px" }}>
                    <svg width="24" height="24" viewBox="0 0 24 24"><path d="M5 12l4 4 10-10" stroke={C.green} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg>
                  </div>
                  <div style={{ fontFamily:"'Instrument Serif',serif", fontWeight:400, fontSize:22, marginBottom:8 }}>Request received.</div>
                  <div style={{ color:C.textMid, fontSize:14 }}>We will reach out on WhatsApp within a few hours.</div>
                </div>
              ) : (
                <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
                  <div><span className="field-label">Full Name</span><input placeholder="Your name" value={formData.name} onChange={e=>setFormData({...formData,name:e.target.value})}/></div>
                  <div><span className="field-label">Business Name</span><input placeholder="Your business" value={formData.business} onChange={e=>setFormData({...formData,business:e.target.value})}/></div>
                  <div><span className="field-label">Business Type</span>
                    <select value={formData.type} onChange={e=>setFormData({...formData,type:e.target.value})}>
                      <option value="">Select type</option>
                      <option>Clinic / Hospital</option><option>Salon / Spa</option><option>Gym / Fitness</option><option>Other service business</option>
                    </select>
                  </div>
                  <div><span className="field-label">WhatsApp Number</span><input placeholder="+91 98765 43210" value={formData.phone} onChange={e=>setFormData({...formData,phone:e.target.value})}/></div>
                  <button className="btn-primary" style={{ justifyContent:"center", padding:"15px", marginTop:4, fontSize:15 }}
                    onClick={()=>{
                      if(formData.name&&formData.phone){
                        const msg = "New enquiry via ClientLoop website%0A%0AName: "+encodeURIComponent(formData.name)+"%0ABusiness: "+encodeURIComponent(formData.business||"Not provided")+"%0AType: "+encodeURIComponent(formData.type||"Not specified")+"%0APhone: "+encodeURIComponent(formData.phone)+"%0A%0AThey have requested a free call.";
                        window.open("https://wa.me/919355513151?text="+msg,"_blank");
                        setSubmitted(true);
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
      <footer style={{ background:C.text, color:"rgba(255,255,255,.5)", padding:"40px 32px", borderTop:`1px solid rgba(255,255,255,.05)` }}>
        <div className="footer-inner" style={{ maxWidth:1120, margin:"0 auto", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <InfinityLogo size={28}/>
            <span style={{ color:"rgba(255,255,255,.8)", fontWeight:600, fontSize:15 }}>ClientLoop</span>
          </div>
          <div style={{ fontSize:13 }}>Client Retention & Relationship Systems</div>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={{ color:"rgba(255,255,255,.7)", fontSize:13, textDecoration:"none", display:"flex", alignItems:"center", gap:6 }}>
            <WAIcon size={14}/> Contact on WhatsApp
          </a>
        </div>
      </footer>
    </div>
  );
}

// ADMIN LOGIN
function AdminLogin({ onLogin }) {
  const [pw, setPw] = useState("");
  const [error, setError] = useState(false);
  const attempt = () => {
    if(pw === ADMIN_PASSWORD) { onLogin(); }
    else { setError(true); setTimeout(()=>setError(false), 2000); }
  };
  return (
    <div style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", background:C.bg }}>
      <div style={{ width:380 }}>
        <div style={{ textAlign:"center", marginBottom:40 }}>
          <InfinityLogo size={40}/>
          <div style={{ fontFamily:"'Instrument Serif',serif", fontSize:24, marginTop:16, marginBottom:8 }}>Admin Access</div>
          <div style={{ color:C.textMuted, fontSize:14 }}>Enter your password to continue</div>
        </div>
        <div className="card">
          <div style={{ marginBottom:16 }}>
            <span className="field-label">Password</span>
            <input type="password" placeholder="Enter password" value={pw} onChange={e=>{setPw(e.target.value);setError(false);}} onKeyDown={e=>e.key==="Enter"&&attempt()}
              style={{ borderColor:error?"rgba(220,38,38,.5)":"" }}/>
            {error && <div style={{ color:C.red, fontSize:12, marginTop:6 }}>Incorrect password. Please try again.</div>}
          </div>
          <button className="btn-primary" style={{ width:"100%", justifyContent:"center" }} onClick={attempt}>Access Dashboard</button>
        </div>
      </div>
    </div>
  );
}

// CRM DASHBOARD
const INIT_CLIENTS = [
  { id:1, name:"Skin Glow Clinic", type:"Clinic", contact:"Dr. Priya", phone:"9876543210", plan:"Appointment Reminders", status:"Active", since:"Apr 1", reminders:34, followups:12, reviews:5, nextAction:"Send monthly report", nextDate:"Apr 18", notes:"Sends daily appointment list at 8pm. Very satisfied with results." },
  { id:2, name:"Bliss Salon", type:"Salon", contact:"Meena", phone:"9123456789", plan:"Full Follow-up System", status:"Trial", since:"Apr 10", reminders:8, followups:4, reviews:2, nextAction:"Trial check-in call", nextDate:"Apr 17", notes:"7-day trial. Owner is responsive and engaged." },
  { id:3, name:"FitLife Gym", type:"Gym", contact:"Arjun", phone:"9000011111", plan:"WhatsApp Setup", status:"Onboarding", since:"Apr 13", reminders:0, followups:0, reviews:0, nextAction:"Collect client database", nextDate:"Apr 15", notes:"New client. Profile setup in progress." },
];

function statusStyle(s) {
  if(s==="Active") return { bg:"rgba(5,150,105,.06)", color:"#047857", border:"rgba(5,150,105,.2)" };
  if(s==="Trial") return { bg:"rgba(245,158,11,.06)", color:"#b45309", border:"rgba(245,158,11,.2)" };
  return { bg:"rgba(8,145,178,.06)", color:C.teal, border:"rgba(8,145,178,.2)" };
}

function CRMDashboard() {
  const [clients, setClients] = useState(INIT_CLIENTS);
  const [selId, setSelId] = useState(null);
  const [addOpen, setAddOpen] = useState(false);
  const [nc, setNc] = useState({ name:"", type:"Clinic", contact:"", phone:"", plan:"Appointment Reminders" });
  const [logT, setLogT] = useState("");
  const selected = selId !== null ? clients.find(c=>c.id===selId)||null : null;

  const addClient = () => {
    if(!nc.name) return;
    setClients([...clients,{...nc,id:Date.now(),status:"Onboarding",since:"Today",reminders:0,followups:0,reviews:0,nextAction:"Collect info",nextDate:"ASAP",notes:""}]);
    setAddOpen(false);
    setNc({name:"",type:"Clinic",contact:"",phone:"",plan:"Appointment Reminders"});
  };
  const doLog = () => {
    if(!logT||!selected) return;
    setClients(clients.map(c=>c.id===selected.id?{...c,notes:(c.notes?c.notes+"\n":"")+"— "+logT}:c));
    setLogT("");
  };

  return (
    <div style={{ padding:"40px 32px", maxWidth:1120, margin:"0 auto" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:40, paddingBottom:32, borderBottom:`1px solid ${C.border}` }}>
        <div>
          <div className="section-label" style={{ marginBottom:8 }}>Operations</div>
          <h2 style={{ fontFamily:"'Instrument Serif',serif", fontWeight:400, fontSize:32, letterSpacing:"-.02em" }}>Client Dashboard</h2>
        </div>
        <button className="btn-sm" onClick={()=>setAddOpen(true)}>Add Client</button>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:1, border:`1px solid ${C.border}`, borderRadius:8, overflow:"hidden", marginBottom:32 }}>
        {[
          {label:"Active Clients",value:clients.filter(c=>c.status==="Active").length,c:C.blue},
          {label:"Reminders Sent",value:clients.reduce((a,c)=>a+c.reminders,0),c:C.teal},
          {label:"Follow-ups Done",value:clients.reduce((a,c)=>a+c.followups,0),c:C.blue},
          {label:"Reviews Earned",value:clients.reduce((a,c)=>a+c.reviews,0),c:C.green},
        ].map((s,i)=>(
          <div key={i} style={{ background:C.surface, padding:"28px 24px", borderRight:i<3?`1px solid ${C.border}`:"none" }}>
            <div style={{ fontFamily:"'Instrument Serif',serif", fontSize:42, fontWeight:400, color:s.c, letterSpacing:"-.02em", marginBottom:6 }}>{s.value}</div>
            <div style={{ fontSize:12, color:C.textMuted, fontWeight:500, letterSpacing:".04em" }}>{s.label.toUpperCase()}</div>
          </div>
        ))}
      </div>
      <div style={{ display:"grid", gridTemplateColumns:selected?"1fr 1.3fr":"1fr", gap:20 }}>
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {clients.map(c=>{
            const ss=statusStyle(c.status); const active=selected&&selected.id===c.id;
            return (
              <div key={c.id} onClick={()=>setSelId(active?null:c.id)}
                style={{ background:active?"#f0f5ff":C.surface, border:`1px solid ${active?C.blue:C.border}`, borderRadius:8, padding:24, cursor:"pointer", transition:"all .15s" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:12 }}>
                  <div>
                    <div style={{ fontWeight:600, fontSize:16, letterSpacing:"-.01em" }}>{c.name}</div>
                    <div style={{ color:C.textMuted, fontSize:13, marginTop:3 }}>{c.contact} · {c.type}</div>
                  </div>
                  <span className="status-badge" style={{ background:ss.bg, color:ss.color, border:`1px solid ${ss.border}` }}>{c.status}</span>
                </div>
                <div style={{ display:"flex", gap:24, fontSize:12, color:C.textMuted, marginBottom:14, letterSpacing:".02em" }}>
                  <span>{c.reminders} reminders</span>
                  <span>{c.followups} follow-ups</span>
                  <span>{c.reviews} reviews</span>
                </div>
                <div style={{ background:"rgba(245,158,11,.06)", border:"1px solid rgba(245,158,11,.15)", borderRadius:4, padding:"8px 12px", fontSize:13, color:"#92400e" }}>
                  Next: <strong>{c.nextAction}</strong> <span style={{ color:C.textMuted }}>— {c.nextDate}</span>
                </div>
              </div>
            );
          })}
        </div>
        {selected && (
          <div style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:8, padding:28, height:"fit-content" }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:24, paddingBottom:20, borderBottom:`1px solid ${C.border}` }}>
              <div>
                <div style={{ fontWeight:600, fontSize:18, letterSpacing:"-.01em" }}>{selected.name}</div>
                <div style={{ color:C.textMuted, fontSize:13, marginTop:3 }}>Client since {selected.since} · {selected.plan}</div>
              </div>
              <button onClick={()=>setSelId(null)} style={{ background:C.bg, border:`1px solid ${C.border}`, color:C.textMuted, cursor:"pointer", fontSize:16, width:32, height:32, borderRadius:4, display:"flex", alignItems:"center", justifyContent:"center" }}>×</button>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:20 }}>
              {[{l:"Contact",v:selected.contact},{l:"Phone",v:selected.phone},{l:"Plan",v:selected.plan},{l:"Status",v:selected.status}].map(f=>(
                <div key={f.l} style={{ background:C.bg, border:`1px solid ${C.border}`, borderRadius:4, padding:"10px 14px" }}>
                  <div style={{ color:C.textMuted, fontSize:10, fontWeight:600, letterSpacing:".08em", marginBottom:3 }}>{f.l.toUpperCase()}</div>
                  <div style={{ fontSize:14, fontWeight:500 }}>{f.v}</div>
                </div>
              ))}
            </div>
            <div style={{ marginBottom:16 }}>
              <span className="field-label">Activity Log</span>
              <div style={{ background:C.bg, border:`1px solid ${C.border}`, borderRadius:4, padding:"12px 14px", minHeight:80, fontSize:13.5, lineHeight:1.8, color:C.textMid, whiteSpace:"pre-wrap" }}>
                {selected.notes || <span style={{ color:C.textLight }}>No activity logged yet.</span>}
              </div>
            </div>
            <div style={{ display:"flex", gap:10, marginBottom:14 }}>
              <input placeholder="Log an action or note..." value={logT} onChange={e=>setLogT(e.target.value)} onKeyDown={e=>e.key==="Enter"&&doLog()}/>
              <button className="btn-sm" style={{ flexShrink:0 }} onClick={doLog}>Log</button>
            </div>
            <a href={`https://wa.me/${selected.phone}`} target="_blank" rel="noopener noreferrer" className="btn-wa" style={{ width:"100%", justifyContent:"center", fontSize:13 }}>
              <WAIcon size={14}/> Message on WhatsApp
            </a>
          </div>
        )}
      </div>
      {addOpen && (
        <div style={{ position:"fixed", inset:0, background:"rgba(10,22,40,.5)", zIndex:200, display:"flex", alignItems:"center", justifyContent:"center", backdropFilter:"blur(4px)" }} onClick={()=>setAddOpen(false)}>
          <div style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:8, padding:32, width:480, boxShadow:C.shadowLg }} onClick={e=>e.stopPropagation()}>
            <div style={{ fontFamily:"'Instrument Serif',serif", fontSize:22, marginBottom:24 }}>Add New Client</div>
            <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
              <div><span className="field-label">Business Name</span><input placeholder="e.g. Bliss Salon" value={nc.name} onChange={e=>setNc({...nc,name:e.target.value})}/></div>
              <div><span className="field-label">Contact Person</span><input value={nc.contact} onChange={e=>setNc({...nc,contact:e.target.value})}/></div>
              <div><span className="field-label">WhatsApp Number</span><input value={nc.phone} onChange={e=>setNc({...nc,phone:e.target.value})}/></div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                <div><span className="field-label">Type</span><select value={nc.type} onChange={e=>setNc({...nc,type:e.target.value})}>{["Clinic","Salon","Gym","Other"].map(o=><option key={o}>{o}</option>)}</select></div>
                <div><span className="field-label">Package</span><select value={nc.plan} onChange={e=>setNc({...nc,plan:e.target.value})}>{["WhatsApp Setup","Appointment Reminders","Full Follow-up System","WhatsApp Marketing"].map(o=><option key={o}>{o}</option>)}</select></div>
              </div>
              <div style={{ display:"flex", gap:10, marginTop:4 }}>
                <button className="btn-primary" style={{ flex:1, justifyContent:"center" }} onClick={addClient}>Add Client</button>
                <button className="btn-ghost" onClick={()=>setAddOpen(false)}>Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// TEMPLATES
function Templates() {
  const [copied, setCopied] = useState(null);
  const [biz, setBiz] = useState("XYZ Clinic");
  const [cl, setCl] = useState("Priya");
  const [time, setTime] = useState("5:00 PM");
  const [review, setReview] = useState("g.page/yourreview");
  const [days, setDays] = useState("30");

  const copy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(()=>setCopied(null),2200);
  };

  const groups = [
    { cat:"Appointment Reminders", acc:C.blue, items:[
      {id:"r1",label:"Same-day",text:`Hi ${cl}, this is a reminder for your appointment at ${biz} today at ${time}. We look forward to seeing you.`},
      {id:"r2",label:"Day before",text:`Hi ${cl}, a reminder that your appointment at ${biz} is tomorrow at ${time}. Please let us know if you need to reschedule.`},
      {id:"r3",label:"Morning of",text:`Good morning ${cl}. Your appointment at ${biz} is today at ${time}. We look forward to welcoming you.`},
    ]},
    { cat:"Post-Visit Follow-up", acc:C.teal, items:[
      {id:"f1",label:"Thank you + review",text:`Hi ${cl}, thank you for visiting ${biz} today. We hope you had an excellent experience. If you have a moment, a Google review would mean a great deal to us: ${review}`},
      {id:"f2",label:"Review nudge",text:`Hi ${cl}, we hope your recent visit to ${biz} went well. We would truly appreciate a brief Google review when you have a moment: ${review}`},
      {id:"f3",label:"Feedback",text:`Hi ${cl}, we hope you are well following your visit to ${biz}. We value your feedback — please let us know if there is anything we can improve.`},
    ]},
    { cat:"Re-engagement", acc:C.green, items:[
      {id:"c1",label:`${days}-day return`,text:`Hi ${cl}, it has been ${days} days since your last visit to ${biz}. We would love to welcome you back — book this week to secure your preferred slot.`},
      {id:"c2",label:"Gentle reminder",text:`Hi ${cl}, we hope you are well. It may be time for your next visit to ${biz}. Shall we schedule an appointment?`},
      {id:"c3",label:"Special offer",text:`Hi ${cl}, we would love to welcome you back to ${biz}. We have a returning client offer available this week — reply to book your slot.`},
    ]},
    { cat:"Broadcast & Campaigns", acc:C.blue, items:[
      {id:"b1",label:"Festival offer",text:`Greetings from ${biz}. To celebrate [Festival], we are offering [X]% off all services this week. Limited slots available — reply to book.`},
      {id:"b2",label:"New service",text:`Hi ${cl}, we are pleased to announce that ${biz} has launched [NEW SERVICE]. Book your session this week to be among the first to experience it.`},
      {id:"b3",label:"Trial pitch",text:`Hi, we are offering a complimentary 7-day trial of our client retention system for businesses like ${biz} — automated reminders, follow-ups, and re-engagement on WhatsApp. Would you like to learn more?`},
    ]},
  ];

  return (
    <div style={{ padding:"40px 32px", maxWidth:900, margin:"0 auto" }}>
      <div style={{ marginBottom:40, paddingBottom:32, borderBottom:`1px solid ${C.border}` }}>
        <div className="section-label" style={{ marginBottom:8 }}>Operations</div>
        <h2 style={{ fontFamily:"'Instrument Serif',serif", fontWeight:400, fontSize:32, letterSpacing:"-.02em" }}>Message Templates</h2>
        <p style={{ color:C.textMuted, fontSize:14, marginTop:8 }}>Personalise and copy. All templates update in real time.</p>
      </div>
      <div style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:8, padding:28, marginBottom:40 }}>
        <div className="section-label" style={{ marginBottom:18 }}>Personalise</div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14 }}>
          {[{l:"Business name",v:biz,s:setBiz},{l:"Client name",v:cl,s:setCl},{l:"Appointment time",v:time,s:setTime},{l:"Review link",v:review,s:setReview},{l:"Days since visit",v:days,s:setDays}].map(f=>(
            <div key={f.l}><span className="field-label">{f.l}</span><input value={f.v} onChange={e=>f.s(e.target.value)}/></div>
          ))}
        </div>
      </div>
      {groups.map((g,gi)=>(
        <div key={gi} style={{ marginBottom:40 }}>
          <div style={{ fontFamily:"'Instrument Serif',serif", fontSize:20, marginBottom:16, letterSpacing:"-.01em", display:"flex", alignItems:"center", gap:12 }}>
            <div style={{ width:3, height:20, background:g.acc, borderRadius:2 }}/>
            {g.cat}
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {g.items.map(t=>(
              <div key={t.id} style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:8, padding:24, transition:"border-color .15s" }}
                onMouseEnter={e=>e.currentTarget.style.borderColor=g.acc+"55"}
                onMouseLeave={e=>e.currentTarget.style.borderColor=C.border}>
                <div style={{ fontSize:10, fontWeight:700, color:C.textMuted, letterSpacing:".1em", marginBottom:10 }}>{t.label.toUpperCase()}</div>
                <p style={{ fontSize:14.5, lineHeight:1.8, color:C.text, marginBottom:16 }}>{t.text}</p>
                <div style={{ display:"flex", gap:10 }}>
                  <button onClick={()=>copy(t.text,t.id)} style={{
                    background:copied===t.id?"rgba(26,86,214,.06)":C.bg,
                    border:`1px solid ${copied===t.id?C.blue:C.border}`,
                    color:copied===t.id?C.blue:C.textMuted,
                    padding:"7px 16px", borderRadius:4, fontSize:12.5,
                    cursor:"pointer", transition:"all .15s",
                    fontFamily:"'Outfit',sans-serif", fontWeight:600, letterSpacing:".02em",
                  }}>
                    {copied===t.id?"Copied":"Copy message"}
                  </button>
                  <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t.text)}`} target="_blank" rel="noopener noreferrer" className="btn-wa" style={{ fontSize:12, padding:"7px 14px" }}>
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

// ADMIN SHELL
function AdminShell({ onExit }) {
  const [tab, setTab] = useState("CRM");
  return (
    <div>
      <div style={{ background:C.text, borderBottom:`1px solid rgba(255,255,255,.08)` }}>
        <div style={{ maxWidth:1120, margin:"0 auto", padding:"0 32px", display:"flex", alignItems:"center", justifyContent:"space-between", height:56 }}>
          <div style={{ display:"flex", alignItems:"center", gap:24 }}>
            <div style={{ display:"flex", alignItems:"center", gap:8 }}>
              <InfinityLogo size={26}/>
              <span style={{ color:"rgba(255,255,255,.8)", fontWeight:600, fontSize:14 }}>ClientLoop</span>
              <span style={{ color:"rgba(255,255,255,.3)", fontSize:12, marginLeft:4 }}>Admin</span>
            </div>
            <div style={{ display:"flex", gap:2 }}>
              {["CRM","Templates"].map(t=>(
                <button key={t} onClick={()=>setTab(t)} style={{
                  background:tab===t?"rgba(255,255,255,.1)":"transparent",
                  border:"none", color:tab===t?"rgba(255,255,255,.9)":"rgba(255,255,255,.4)",
                  padding:"6px 14px", borderRadius:4, fontSize:13, fontWeight:500,
                  cursor:"pointer", fontFamily:"'Outfit',sans-serif", transition:"all .15s",
                }}>{t==="CRM"?"CRM Dashboard":"WA Templates"}</button>
              ))}
            </div>
          </div>
          <button onClick={onExit} style={{ background:"rgba(255,255,255,.08)", border:"1px solid rgba(255,255,255,.1)", color:"rgba(255,255,255,.5)", padding:"5px 14px", borderRadius:4, fontSize:12, cursor:"pointer", fontFamily:"'Outfit',sans-serif" }}>
            Exit Admin
          </button>
        </div>
      </div>
      {tab==="CRM" && <CRMDashboard/>}
      {tab==="Templates" && <Templates/>}
    </div>
  );
}

// ROOT APP
export default function App() {
  const [view, setView] = useState("website");
  const [adminAuth, setAdminAuth] = useState(false);

  const handleAdminClick = () => setView("admin");
  const handleLogin = () => { setAdminAuth(true); setView("admin"); };
  const handleExit = () => { setView("website"); setAdminAuth(false); };

  return (
    <>
      <style>{GS}</style>
      {view === "website" && (
        <>
          <Nav onAdminClick={handleAdminClick}/>
          <Website onAdminClick={handleAdminClick}/>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="wa-float">
            <WAIcon/> Book Free Call
          </a>
        </>
      )}
      {view === "admin" && !adminAuth && <AdminLogin onLogin={handleLogin}/>}
      {view === "admin" && adminAuth && <AdminShell onExit={handleExit}/>}
    </>
  );
}
