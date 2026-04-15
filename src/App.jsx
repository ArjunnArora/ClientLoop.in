import { useState, useEffect, useRef } from "react";

const WHATSAPP_NUMBER = "919355513151";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hi%2C%20I%27d%20like%20to%20book%20a%20free%20call%20with%20ClientLoop%20%F0%9F%99%8F`;

const C = {
  blue:"#2471c8", blueDark:"#1a56a0", teal:"#28a8bc", green:"#3dbf52", greenDark:"#2da040",
  gradMain:"linear-gradient(120deg,#2471c8 0%,#28a8bc 50%,#3dbf52 100%)",
  gradBlue:"linear-gradient(135deg,#2471c8,#28a8bc)",
  gradGreen:"linear-gradient(135deg,#3dbf52,#28bc8a)",
  gradHero:"linear-gradient(160deg,#eaf3ff 0%,#e6f9f0 100%)",
  bg:"#f4f8ff", surface:"#ffffff", border:"#dceaf8",
  text:"#0f1f2e", textMid:"#3a5570", textMuted:"#6e90ad", textLight:"#a0bdd0",
  red:"#e8424a", warn:"#f59e0b",
  shadow:"0 4px 24px rgba(36,113,200,0.10)",
  shadowMd:"0 8px 40px rgba(36,113,200,0.15)",
  shadowLg:"0 16px 64px rgba(36,113,200,0.20)",
  shadowGn:"0 8px 32px rgba(61,191,82,0.25)",
};

const GS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,700;9..144,900&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,600&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
html{scroll-behavior:smooth;}
body{background:${C.bg};color:${C.text};font-family:'DM Sans',sans-serif;font-size:16px;line-height:1.6;-webkit-font-smoothing:antialiased;}
::-webkit-scrollbar{width:5px;}
::-webkit-scrollbar-track{background:${C.bg};}
::-webkit-scrollbar-thumb{background:${C.border};border-radius:10px;}
@keyframes fadeUp{from{opacity:0;transform:translateY(28px);}to{opacity:1;transform:translateY(0);}}
@keyframes pulseDot{0%,100%{transform:scale(1);opacity:1;box-shadow:0 0 0 0 rgba(61,191,82,.5);}50%{transform:scale(1.1);opacity:.85;box-shadow:0 0 0 8px rgba(61,191,82,0);}}
@keyframes waBounce{0%,100%{transform:scale(1) rotate(0deg);}25%{transform:scale(1.08) rotate(-4deg);}75%{transform:scale(1.08) rotate(4deg);}}
.reveal{opacity:0;transform:translateY(28px);transition:opacity .65s cubic-bezier(.4,0,.2,1),transform .65s cubic-bezier(.4,0,.2,1);}
.reveal.visible{opacity:1;transform:translateY(0);}
.fu{animation:fadeUp .55s ease both;}
.fu2{animation:fadeUp .55s .1s ease both;}
.fu3{animation:fadeUp .55s .2s ease both;}
.fu4{animation:fadeUp .55s .3s ease both;}
.ldot{width:9px;height:9px;background:${C.green};border-radius:50%;display:inline-block;animation:pulseDot 2.2s ease-in-out infinite;}
.btn-wa{display:inline-flex;align-items:center;gap:10px;background:linear-gradient(135deg,#25d366,#128c52);color:#fff;border:none;padding:15px 32px;border-radius:50px;font-family:'DM Sans',sans-serif;font-weight:600;font-size:15px;cursor:pointer;transition:all .25s;box-shadow:0 6px 24px rgba(37,211,102,.35);text-decoration:none;white-space:nowrap;}
.btn-wa:hover{transform:translateY(-3px) scale(1.02);box-shadow:0 12px 36px rgba(37,211,102,.45);}
.btn-wa .wa-icon{animation:waBounce 2s ease-in-out infinite;}
.btn-primary{display:inline-flex;align-items:center;gap:8px;background:${C.gradMain};background-size:200% auto;color:#fff;border:none;padding:14px 30px;border-radius:50px;font-family:'DM Sans',sans-serif;font-weight:600;font-size:15px;cursor:pointer;transition:all .25s;box-shadow:${C.shadowMd};text-decoration:none;white-space:nowrap;}
.btn-primary:hover{transform:translateY(-2px);box-shadow:${C.shadowLg};}
.btn-ghost{display:inline-flex;align-items:center;gap:8px;background:${C.surface};color:${C.blue};border:2px solid ${C.border};padding:13px 28px;border-radius:50px;font-family:'DM Sans',sans-serif;font-weight:600;font-size:15px;cursor:pointer;transition:all .22s;}
.btn-ghost:hover{border-color:${C.blue};background:#eff6ff;transform:translateY(-2px);}
.card{background:${C.surface};border:1.5px solid ${C.border};border-radius:20px;padding:28px;box-shadow:${C.shadow};transition:box-shadow .25s,transform .25s,border-color .25s;}
.card:hover{box-shadow:${C.shadowMd};transform:translateY(-3px);border-color:rgba(36,113,200,.25);}
.pill{display:inline-flex;align-items:center;gap:7px;background:linear-gradient(135deg,rgba(36,113,200,.09),rgba(40,168,188,.09));border:1px solid rgba(36,113,200,.2);color:${C.blue};padding:6px 16px;border-radius:50px;font-size:13px;font-weight:600;}
input,textarea,select{background:${C.surface};border:1.5px solid ${C.border};color:${C.text};padding:13px 16px;border-radius:12px;font-family:'DM Sans',sans-serif;font-size:14px;width:100%;outline:none;transition:border-color .2s,box-shadow .2s;}
input:focus,textarea:focus,select:focus{border-color:${C.blue};box-shadow:0 0 0 4px rgba(36,113,200,.1);}
input::placeholder,textarea::placeholder{color:${C.textLight};}
select option{background:#fff;}
.field-label{display:block;font-size:11px;font-weight:700;color:${C.textMuted};letter-spacing:.08em;margin-bottom:6px;text-transform:uppercase;}
.wa-float{position:fixed;bottom:28px;right:28px;z-index:999;display:flex;align-items:center;gap:10px;background:linear-gradient(135deg,#25d366,#128c52);color:#fff;border:none;padding:14px 22px;border-radius:50px;font-family:'DM Sans',sans-serif;font-weight:600;font-size:14px;cursor:pointer;box-shadow:0 8px 32px rgba(37,211,102,.45);transition:all .25s;text-decoration:none;}
.wa-float:hover{transform:translateY(-3px) scale(1.04);}
.tab-bar{display:flex;background:rgba(255,255,255,.92);backdrop-filter:blur(16px);border-bottom:1.5px solid ${C.border};position:sticky;top:0;z-index:100;box-shadow:0 2px 24px rgba(36,113,200,.07);}
`;

function InfinityLogo({ size = 38 }) {
  return (
    <svg width={size} height={Math.round(size * 0.56)} viewBox="0 0 110 62" fill="none">
      <defs>
        <linearGradient id="ig" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#2471c8"/>
          <stop offset="35%" stopColor="#28a8bc"/>
          <stop offset="65%" stopColor="#3dbf52"/>
          <stop offset="100%" stopColor="#2da040"/>
        </linearGradient>
      </defs>
      <path d="M55 31 C55 31 47 13 30 13 C13 13 4 22 4 31 C4 40 13 49 30 49 C47 49 55 31 55 31 C55 31 63 13 80 13 C97 13 106 22 106 31 C106 40 97 49 80 49 C63 49 55 31 55 31Z"
        stroke="url(#ig)" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  );
}

function WAIcon({ size = 20 }) {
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
    }, { threshold: 0.12 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function Reveal({ children, delay = 0, style = {} }) {
  const ref = useReveal();
  return <div ref={ref} className="reveal" style={{ transitionDelay: `${delay}s`, ...style }}>{children}</div>;
}

function Nav({ tab, setTab }) {
  const tabs = ["Website", "CRM", "Templates"];
  const labels = { Website: "Website", CRM: "CRM Dashboard", Templates: "WA Templates" };
  return (
    <div className="tab-bar">
      <div style={{ maxWidth:1100, width:"100%", margin:"0 auto", padding:"0 28px", display:"flex", alignItems:"center", justifyContent:"space-between", height:66 }}>
        <div style={{ display:"flex", alignItems:"center", gap:11 }}>
          <InfinityLogo size={40}/>
          <div style={{ fontFamily:"'Fraunces',serif", fontWeight:700, fontSize:20, letterSpacing:"-.02em" }}>
            <span style={{ background:C.gradBlue, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Client</span>
            <span style={{ background:C.gradGreen, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Loop</span>
          </div>
        </div>
        <div style={{ display:"flex", gap:4 }}>
          {tabs.map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              background: tab===t ? "linear-gradient(135deg,rgba(36,113,200,.1),rgba(40,168,188,.07))" : "transparent",
              border: tab===t ? "1.5px solid rgba(36,113,200,.22)" : "1.5px solid transparent",
              color: tab===t ? C.blue : C.textMuted,
              padding:"7px 18px", borderRadius:50,
              fontFamily:"'DM Sans',sans-serif", fontSize:13, fontWeight: tab===t ? 700 : 500,
              cursor:"pointer", transition:"all .2s",
            }}>{labels[t]}</button>
          ))}
        </div>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-wa" style={{ padding:"9px 20px", fontSize:13 }}>
          <span className="wa-icon"><WAIcon size={16}/></span> Book Free Call
        </a>
      </div>
    </div>
  );
}

function Website() {
  const [formData, setFormData] = useState({ name:"", business:"", type:"", phone:"" });
  const [submitted, setSubmitted] = useState(false);

  const services = [
    { num:"01", icon:"💬", title:"WhatsApp Setup", sub:"Professional profile in 2 days",
      pts:["Business profile & catalogue","Greeting & away messages","Quick reply buttons","Basic automation"],
      price:"₹2,999", tag:"one-time", acc:C.blue, border:"rgba(36,113,200,.2)", bg:"linear-gradient(135deg,#eff6ff,#e8f4fd)" },
    { num:"02", icon:"🔔", title:"Appointment Reminders", sub:"Never let a client miss again",
      pts:["Auto reminders (same day / day before)","Personalised with client name","Reschedule option included","Monthly support"],
      price:"₹4,999", tag:"+ ₹1,999/mo", badge:"Most Popular", acc:C.teal, border:"rgba(40,168,188,.25)", bg:"linear-gradient(135deg,#f0fdfe,#e6f8fb)" },
    { num:"03", icon:"🔁", title:"Full Follow-up System", sub:"Turn every visit into a return visit",
      pts:["Post-visit follow-up & review requests","Revisit reminders at 30/60/90 days","Festival & offer broadcasts","Full retention strategy"],
      price:"₹7,999", tag:"+ ₹2,999/mo", badge:"Best Value", acc:C.green, border:"rgba(61,191,82,.25)", bg:"linear-gradient(135deg,#f0fdf4,#e6f9ec)" },
    { num:"04", icon:"📢", title:"WhatsApp Marketing", sub:"Bring back old customers",
      pts:["Broadcast message design","Festival & offer campaigns","Database organisation","Monthly campaign support"],
      price:"₹3,999", tag:"/month", acc:C.blue, border:"rgba(36,113,200,.2)", bg:"linear-gradient(135deg,#eff6ff,#e8f4fd)" },
  ];

  const testimonials = [
    { name:"Dr. Anita Sharma", biz:"Skin Glow Clinic, Delhi", avatar:"👩‍⚕️", text:"Within 2 weeks, 40% of our old patients came back. The reminders alone saved us from losing ₹30,000 in missed appointments." },
    { name:"Meena Kapoor", biz:"Bliss Salon, Gurgaon", avatar:"💇‍♀️", text:"Our Google reviews went from 12 to 47 in one month. Clients actually thank us for remembering them." },
    { name:"Arjun Singh", biz:"FitLife Gym, Noida", avatar:"🏋️", text:"Member retention improved massively. The comeback messages for members who stopped coming in are genius." },
  ];

  return (
    <div>
      <section style={{ background:C.gradHero, overflow:"hidden", position:"relative" }}>
        <div style={{ position:"absolute", top:-80, right:-80, width:400, height:400, borderRadius:"50%", background:"radial-gradient(circle,rgba(36,113,200,.08) 0%,transparent 70%)", pointerEvents:"none" }}/>
        <div style={{ position:"absolute", bottom:-60, left:-60, width:300, height:300, borderRadius:"50%", background:"radial-gradient(circle,rgba(61,191,82,.08) 0%,transparent 70%)", pointerEvents:"none" }}/>
        <div style={{ maxWidth:1100, margin:"0 auto", padding:"100px 28px 80px", display:"grid", gridTemplateColumns:"1fr 1fr", gap:60, alignItems:"center" }}>
          <div>
            <div className="pill fu" style={{ marginBottom:24 }}><span className="ldot"/> Client Retention & Relationship Systems</div>
            <h1 className="fu" style={{ fontFamily:"'Fraunces',serif", fontSize:"clamp(38px,4.5vw,58px)", fontWeight:900, lineHeight:1.07, letterSpacing:"-.03em", marginBottom:22 }}>
              Stop losing clients<br/>
              <span style={{ background:C.gradMain, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>after they leave.</span>
            </h1>
            <p className="fu2" style={{ color:C.textMid, fontSize:17, lineHeight:1.8, marginBottom:36, maxWidth:480, fontWeight:300 }}>
              We build WhatsApp follow-up systems for clinics, salons & gyms — so every client comes back, leaves a review, and refers their friends.
            </p>
            <div className="fu3" style={{ display:"flex", gap:14, flexWrap:"wrap" }}>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-wa">
                <span className="wa-icon"><WAIcon/></span> Book Free Call on WhatsApp
              </a>
              <button className="btn-ghost" onClick={() => { const el = document.getElementById("services"); if(el) el.scrollIntoView({behavior:"smooth"}); }}>
                See Packages ↓
              </button>
            </div>
            <div className="fu4" style={{ display:"flex", gap:28, marginTop:36 }}>
              {[["7-day","Free trial"],["2 days","Setup time"],["₹2,999","Starts from"]].map(([n,l]) => (
                <div key={l}>
                  <div style={{ fontFamily:"'Fraunces',serif", fontWeight:700, fontSize:22, color:C.blue }}>{n}</div>
                  <div style={{ fontSize:12, color:C.textMuted, fontWeight:500 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="fu2" style={{ display:"flex", justifyContent:"center" }}>
            <div style={{ background:C.surface, borderRadius:28, padding:32, boxShadow:C.shadowLg, border:`1.5px solid ${C.border}`, maxWidth:360, width:"100%", position:"relative" }}>
              <div style={{ position:"absolute", top:-14, right:24, background:C.gradGreen, color:"#fff", fontSize:11, fontWeight:700, padding:"5px 14px", borderRadius:50, fontFamily:"'DM Sans',sans-serif" }}>✓ 7-DAY FREE TRIAL</div>
              <div style={{ display:"flex", gap:16, alignItems:"center", marginBottom:20 }}>
                <div style={{ width:72, height:72, borderRadius:"50%", overflow:"hidden", border:"3px solid transparent", background:`linear-gradient(white,white) padding-box,${C.gradMain} border-box`, flexShrink:0 }}>
                  <img src="/IMG_1655.png" alt="Founder" style={{ width:"100%", height:"100%", objectFit:"cover" }} onError={(e) => { e.target.style.display="none"; }}/>
                </div>
                <div>
                  <div style={{ fontFamily:"'Fraunces',serif", fontWeight:700, fontSize:17 }}>ClientLoop Founder</div>
                  <div style={{ color:C.textMuted, fontSize:13 }}>Client Retention Specialist</div>
                </div>
              </div>
              <p style={{ color:C.textMid, fontSize:14, lineHeight:1.75, marginBottom:18, fontStyle:"italic" }}>
                "Most businesses are great at getting clients. The money is in keeping them. I built ClientLoop to make that effortless."
              </p>
              {["7-day free trial — zero risk","Setup in 2 days, no tech needed","Results from day one"].map((f,i) => (
                <div key={i} style={{ display:"flex", gap:9, fontSize:14, marginBottom:8 }}>
                  <span style={{ color:C.green, fontWeight:700 }}>✓</span>{f}
                </div>
              ))}
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-wa" style={{ width:"100%", justifyContent:"center", marginTop:20, fontSize:14 }}>
                <WAIcon size={16}/> Start Free Trial
              </a>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background:C.surface, padding:"60px 28px" }}>
        <div style={{ maxWidth:1100, margin:"0 auto", display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:24 }}>
          {[{n:"70%",l:"of leads go cold\nfrom no follow-up",c:C.blue},{n:"5 min",l:"how fast clients\nexpect a reply",c:C.teal},{n:"3×",l:"more revenue from\nreturning clients",c:C.green}].map(s=>(
            <Reveal key={s.n}>
              <div className="card" style={{ textAlign:"center", padding:"32px 24px" }}>
                <div style={{ fontFamily:"'Fraunces',serif", fontSize:42, fontWeight:900, background:`linear-gradient(135deg,${s.c},${s.c}bb)`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", marginBottom:10 }}>{s.n}</div>
                <div style={{ color:C.textMid, fontSize:14, lineHeight:1.65, whiteSpace:"pre-line" }}>{s.l}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section style={{ padding:"80px 28px", background:C.gradHero }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <Reveal>
            <h2 style={{ fontFamily:"'Fraunces',serif", fontSize:"clamp(28px,3.5vw,42px)", fontWeight:900, textAlign:"center", marginBottom:48, letterSpacing:"-.025em" }}>
              Most businesses run on <span style={{ color:C.red }}>chaos.</span><br/>You bring the <span style={{ background:C.gradMain, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>system.</span>
            </h2>
          </Reveal>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24 }}>
            <Reveal>
              <div style={{ background:"#fff5f5", border:"1.5px solid rgba(232,66,74,.2)", borderRadius:20, padding:32 }}>
                <div style={{ color:C.red, fontSize:11, fontWeight:800, letterSpacing:".1em", marginBottom:20 }}>BEFORE CLIENTLOOP</div>
                {["WhatsApp + notebook + zero system","Nobody following up after visits","Missed appointments, no reminders","Old clients never heard from again","Owner stressed, revenue leaking"].map((p,i)=>(
                  <div key={i} style={{ display:"flex", gap:12, marginBottom:14, color:C.textMid, fontSize:15 }}>
                    <span style={{ color:C.red, fontWeight:700, flexShrink:0 }}>✗</span>{p}
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div style={{ background:"#f0fdf4", border:"1.5px solid rgba(61,191,82,.25)", borderRadius:20, padding:32 }}>
                <div style={{ color:C.greenDark, fontSize:11, fontWeight:800, letterSpacing:".1em", marginBottom:20 }}>AFTER CLIENTLOOP</div>
                {["Organised follow-up system, every client tracked","Automatic reminders before appointments","Post-visit review requests (5★ results)","30/60/90-day comeback messages that work","Peace of mind + growing repeat revenue"].map((s,i)=>(
                  <div key={i} style={{ display:"flex", gap:12, marginBottom:14, fontSize:15 }}>
                    <span style={{ color:C.green, fontWeight:700, flexShrink:0 }}>✓</span>{s}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="services" style={{ padding:"80px 28px", background:C.surface }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <Reveal>
            <div style={{ textAlign:"center", marginBottom:52 }}>
              <h2 style={{ fontFamily:"'Fraunces',serif", fontSize:"clamp(28px,3.5vw,42px)", fontWeight:900, letterSpacing:"-.025em", marginBottom:12 }}>Packages & Pricing</h2>
              <p style={{ color:C.textMid, fontSize:16 }}>Simple, transparent pricing. No hidden fees.</p>
            </div>
          </Reveal>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:20 }}>
            {services.map((s,i)=>(
              <Reveal key={i} delay={i*0.08}>
                <div style={{ background:s.bg, border:`1.5px solid ${s.border}`, borderRadius:24, padding:32, position:"relative" }}>
                  {s.badge && <div style={{ position:"absolute", top:18, right:18, background:s.badge==="Most Popular"?C.gradBlue:C.gradGreen, color:"#fff", fontSize:10, fontWeight:800, padding:"4px 12px", borderRadius:50 }}>{s.badge.toUpperCase()}</div>}
                  <div style={{ fontSize:28, marginBottom:12 }}>{s.icon}</div>
                  <div style={{ color:s.acc, fontSize:11, fontWeight:700, letterSpacing:".08em", marginBottom:6 }}>{s.num}</div>
                  <div style={{ fontFamily:"'Fraunces',serif", fontWeight:700, fontSize:20, marginBottom:4 }}>{s.title}</div>
                  <div style={{ color:C.textMid, fontSize:13, marginBottom:18 }}>{s.sub}</div>
                  {s.pts.map((p,j)=>(
                    <div key={j} style={{ display:"flex", gap:9, marginBottom:9, fontSize:14, color:C.textMid }}>
                      <span style={{ color:s.acc, fontWeight:700, flexShrink:0 }}>✔</span>{p}
                    </div>
                  ))}
                  <div style={{ marginTop:22, display:"flex", alignItems:"baseline", gap:8 }}>
                    <span style={{ fontFamily:"'Fraunces',serif", fontWeight:900, fontSize:30, background:`linear-gradient(135deg,${s.acc},${s.acc}bb)`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>{s.price}</span>
                    <span style={{ color:C.textMuted, fontSize:14 }}>{s.tag}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding:"80px 28px", background:C.gradHero }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <Reveal>
            <h2 style={{ fontFamily:"'Fraunces',serif", fontSize:"clamp(28px,3.5vw,42px)", fontWeight:900, textAlign:"center", marginBottom:48, letterSpacing:"-.025em" }}>What clients say</h2>
          </Reveal>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:20 }}>
            {testimonials.map((t,i)=>(
              <Reveal key={i} delay={i*0.1}>
                <div className="card">
                  <div style={{ fontSize:32, marginBottom:14 }}>{t.avatar}</div>
                  <p style={{ color:C.textMid, fontSize:14, lineHeight:1.8, marginBottom:18, fontStyle:"italic" }}>"{t.text}"</p>
                  <div style={{ fontWeight:600, fontSize:14 }}>{t.name}</div>
                  <div style={{ color:C.textMuted, fontSize:13 }}>{t.biz}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding:"80px 28px", background:C.surface }}>
        <div style={{ maxWidth:560, margin:"0 auto" }}>
          <Reveal>
            <div className="card" style={{ borderColor:"rgba(36,113,200,.2)", borderRadius:28 }}>
              <div className="pill" style={{ marginBottom:16 }}><span className="ldot"/> Free · No obligation</div>
              <h2 style={{ fontFamily:"'Fraunces',serif", fontSize:28, fontWeight:900, marginBottom:8, letterSpacing:"-.02em" }}>Book a Free Call</h2>
              <p style={{ color:C.textMid, fontSize:15, marginBottom:28, lineHeight:1.65 }}>15 minutes. We'll tell you exactly what your business needs.</p>
              {submitted ? (
                <div style={{ textAlign:"center", padding:"36px 0" }}>
                  <div style={{ fontSize:52, marginBottom:14 }}>✅</div>
                  <div style={{ fontFamily:"'Fraunces',serif", fontWeight:700, fontSize:20, marginBottom:8 }}>Request received!</div>
                  <div style={{ color:C.textMid, fontSize:15 }}>I'll reach out on WhatsApp within a few hours.</div>
                </div>
              ) : (
                <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
                  <div><span className="field-label">Your Name</span><input placeholder="e.g. Rahul Sharma" value={formData.name} onChange={e=>setFormData({...formData,name:e.target.value})}/></div>
                  <div><span className="field-label">Business Name</span><input placeholder="e.g. Glow Skin Clinic" value={formData.business} onChange={e=>setFormData({...formData,business:e.target.value})}/></div>
                  <div><span className="field-label">Business Type</span>
                    <select value={formData.type} onChange={e=>setFormData({...formData,type:e.target.value})}>
                      <option value="">Select type</option>
                      <option>Clinic / Hospital</option><option>Salon / Spa</option><option>Gym / Fitness</option><option>Other</option>
                    </select>
                  </div>
                  <div><span className="field-label">WhatsApp Number</span><input placeholder="+91 98765 43210" value={formData.phone} onChange={e=>setFormData({...formData,phone:e.target.value})}/></div>
                  <button className="btn-primary" style={{ justifyContent:"center", fontSize:16, padding:16, marginTop:4 }}
                    onClick={()=>{ if(formData.name&&formData.phone) setSubmitted(true); }}>
                    Book My Free Call →
                  </button>
                  <p style={{ color:C.textLight, fontSize:12, textAlign:"center" }}>No sales pressure. Just a quick chat.</p>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

const INIT_CLIENTS = [
  { id:1, name:"Skin Glow Clinic", type:"Clinic", contact:"Dr. Priya", phone:"9876543210", plan:"Appointment Reminders", status:"Active", since:"Apr 1", reminders:34, followups:12, reviews:5, nextAction:"Send monthly report", nextDate:"Apr 18", notes:"Sends daily list at 8pm. Very happy with results." },
  { id:2, name:"Bliss Salon", type:"Salon", contact:"Meena", phone:"9123456789", plan:"Full Follow-up System", status:"Trial", since:"Apr 10", reminders:8, followups:4, reviews:2, nextAction:"Check-in after trial", nextDate:"Apr 17", notes:"7-day trial. Responsive owner." },
  { id:3, name:"FitLife Gym", type:"Gym", contact:"Arjun", phone:"9000011111", plan:"WhatsApp Setup", status:"Onboarding", since:"Apr 13", reminders:0, followups:0, reviews:0, nextAction:"Collect client list", nextDate:"Apr 15", notes:"New client. Needs profile setup first." },
];

function statusStyle(s) {
  if(s==="Active") return { bg:"#f0fdf4", color:"#16a34a", border:"rgba(77,201,90,.3)" };
  if(s==="Trial") return { bg:"#fffbeb", color:"#d97706", border:"rgba(245,158,11,.3)" };
  return { bg:"#f0f9ff", color:C.teal, border:"rgba(58,181,198,.3)" };
}

function CRMDashboard() {
  const [clients, setClients] = useState(INIT_CLIENTS);
  const [selId, setSelId] = useState(null);
  const [addOpen, setAddOpen] = useState(false);
  const [nc, setNc] = useState({ name:"", type:"Clinic", contact:"", phone:"", plan:"Appointment Reminders" });
  const [logT, setLogT] = useState("");
  const selected = selId !== null ? clients.find(c => c.id === selId) || null : null;

  const addClient = () => {
    if(!nc.name) return;
    setClients([...clients, { ...nc, id:Date.now(), status:"Onboarding", since:"Today", reminders:0, followups:0, reviews:0, nextAction:"Collect info", nextDate:"ASAP", notes:"" }]);
    setAddOpen(false);
    setNc({ name:"", type:"Clinic", contact:"", phone:"", plan:"Appointment Reminders" });
  };

  const doLog = () => {
    if(!logT || !selected) return;
    setClients(clients.map(c => c.id===selected.id ? {...c, notes:(c.notes?c.notes+"\n":"")+"• "+logT} : c));
    setLogT("");
  };

  return (
    <div style={{ padding:"32px 28px", maxWidth:1060, margin:"0 auto" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:28 }}>
        <div>
          <h2 style={{ fontFamily:"'Fraunces',serif", fontWeight:800, fontSize:26, letterSpacing:"-.02em" }}>Client Dashboard</h2>
          <p style={{ color:C.textMuted, fontSize:14, marginTop:3 }}>Track every client, every message, every action</p>
        </div>
        <button className="btn-primary" onClick={()=>setAddOpen(true)}>+ Add Client</button>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, marginBottom:28 }}>
        {[
          { label:"Active Clients", value:clients.filter(c=>c.status==="Active").length, icon:"👥", c:C.blue, bg:"#eff6ff" },
          { label:"Reminders Sent", value:clients.reduce((a,c)=>a+c.reminders,0), icon:"🔔", c:C.teal, bg:"#f0fdfe" },
          { label:"Follow-ups Done", value:clients.reduce((a,c)=>a+c.followups,0), icon:"✉️", c:C.blue, bg:"#eff6ff" },
          { label:"Reviews Earned", value:clients.reduce((a,c)=>a+c.reviews,0), icon:"⭐", c:C.green, bg:"#f0fdf4" },
        ].map((s,i)=>(
          <div key={i} style={{ background:s.bg, border:`1.5px solid ${s.c}33`, borderRadius:16, padding:"20px 22px", boxShadow:C.shadow }}>
            <div style={{ fontSize:24, marginBottom:8 }}>{s.icon}</div>
            <div style={{ fontFamily:"'Fraunces',serif", fontWeight:800, fontSize:32, background:`linear-gradient(135deg,${s.c},${s.c}99)`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>{s.value}</div>
            <div style={{ color:C.textMuted, fontSize:12, marginTop:3 }}>{s.label}</div>
          </div>
        ))}
      </div>
      <div style={{ display:"grid", gridTemplateColumns:selected?"1fr 1.35fr":"1fr", gap:20 }}>
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          {clients.map(c=>{
            const ss = statusStyle(c.status);
            const active = selected && selected.id===c.id;
            return (
              <div key={c.id} className="card" onClick={()=>setSelId(active?null:c.id)} style={{ cursor:"pointer", borderColor:active?C.blue:C.border, background:active?"#eff6ff":C.surface }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:12 }}>
                  <div>
                    <div style={{ fontFamily:"'Fraunces',serif", fontWeight:700, fontSize:17 }}>{c.name}</div>
                    <div style={{ color:C.textMuted, fontSize:13, marginTop:3 }}>{c.contact} · {c.type}</div>
                  </div>
                  <span style={{ background:ss.bg, color:ss.color, border:`1px solid ${ss.border}`, padding:"4px 12px", borderRadius:50, fontSize:11, fontWeight:700 }}>{c.status}</span>
                </div>
                <div style={{ display:"flex", gap:20, fontSize:13, color:C.textMuted, marginBottom:12 }}>
                  <span>🔔 {c.reminders} reminders</span>
                  <span>✉️ {c.followups} follow-ups</span>
                  <span>⭐ {c.reviews} reviews</span>
                </div>
                <div style={{ background:"#fffbeb", border:"1px solid rgba(245,158,11,.2)", borderRadius:10, padding:"9px 14px", fontSize:13, color:C.warn }}>
                  ⏰ <strong>{c.nextAction}</strong> <span style={{ color:C.textMuted }}>— {c.nextDate}</span>
                </div>
              </div>
            );
          })}
        </div>
        {selected && (
          <div className="card" style={{ borderColor:"rgba(36,113,200,.2)", height:"fit-content" }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:20 }}>
              <div>
                <div style={{ fontFamily:"'Fraunces',serif", fontWeight:800, fontSize:20 }}>{selected.name}</div>
                <div style={{ color:C.textMuted, fontSize:13, marginTop:3 }}>Since {selected.since} · {selected.plan}</div>
              </div>
              <button onClick={()=>setSelId(null)} style={{ background:C.bg, border:"none", color:C.textMuted, cursor:"pointer", fontSize:20, width:34, height:34, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center" }}>×</button>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:20 }}>
              {[{l:"Contact",v:selected.contact},{l:"Phone",v:selected.phone},{l:"Plan",v:selected.plan},{l:"Status",v:selected.status}].map(f=>(
                <div key={f.l} style={{ background:C.bg, borderRadius:10, padding:"12px 14px" }}>
                  <div style={{ color:C.textMuted, fontSize:10, fontWeight:700, letterSpacing:".08em", marginBottom:3 }}>{f.l.toUpperCase()}</div>
                  <div style={{ fontSize:14, fontWeight:500 }}>{f.v}</div>
                </div>
              ))}
            </div>
            <div style={{ marginBottom:16 }}>
              <span className="field-label">Notes & Log</span>
              <div style={{ background:C.bg, border:`1.5px solid ${C.border}`, borderRadius:12, padding:"14px 16px", minHeight:90, fontSize:14, lineHeight:1.8, color:C.textMid, whiteSpace:"pre-wrap" }}>
                {selected.notes || <span style={{ color:C.textLight }}>No notes yet.</span>}
              </div>
            </div>
            <div style={{ display:"flex", gap:10, marginBottom:14 }}>
              <input placeholder="Log an action or note..." value={logT} onChange={e=>setLogT(e.target.value)} onKeyDown={e=>e.key==="Enter"&&doLog()}/>
              <button className="btn-primary" style={{ flexShrink:0, padding:"13px 18px" }} onClick={doLog}>Log</button>
            </div>
            <a href={`https://wa.me/${selected.phone}`} target="_blank" rel="noopener noreferrer" className="btn-wa" style={{ width:"100%", justifyContent:"center", fontSize:13 }}>
              <WAIcon size={15}/> Message on WhatsApp
            </a>
          </div>
        )}
      </div>
      {addOpen && (
        <div style={{ position:"fixed", inset:0, background:"rgba(10,22,40,.55)", zIndex:200, display:"flex", alignItems:"center", justifyContent:"center", backdropFilter:"blur(6px)" }} onClick={()=>setAddOpen(false)}>
          <div className="card" style={{ width:480, borderRadius:24, boxShadow:C.shadowLg }} onClick={e=>e.stopPropagation()}>
            <div style={{ fontFamily:"'Fraunces',serif", fontWeight:800, fontSize:22, marginBottom:22 }}>Add New Client</div>
            <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
              <div><span className="field-label">Business Name</span><input placeholder="e.g. Bliss Salon" value={nc.name} onChange={e=>setNc({...nc,name:e.target.value})}/></div>
              <div><span className="field-label">Contact Person</span><input value={nc.contact} onChange={e=>setNc({...nc,contact:e.target.value})}/></div>
              <div><span className="field-label">WhatsApp Number</span><input value={nc.phone} onChange={e=>setNc({...nc,phone:e.target.value})}/></div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                <div><span className="field-label">Type</span>
                  <select value={nc.type} onChange={e=>setNc({...nc,type:e.target.value})}>
                    {["Clinic","Salon","Gym","Other"].map(o=><option key={o}>{o}</option>)}
                  </select>
                </div>
                <div><span className="field-label">Package</span>
                  <select value={nc.plan} onChange={e=>setNc({...nc,plan:e.target.value})}>
                    {["WhatsApp Setup","Appointment Reminders","Full Follow-up System","WhatsApp Marketing"].map(o=><option key={o}>{o}</option>)}
                  </select>
                </div>
              </div>
              <div style={{ display:"flex", gap:12, marginTop:4 }}>
                <button className="btn-primary" style={{ flex:1 }} onClick={addClient}>Add Client</button>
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
  const [copied, setCopied] = useState(null);
  const [biz, setBiz] = useState("XYZ Clinic");
  const [cl, setCl] = useState("Priya");
  const [time, setTime] = useState("5:00 PM");
  const [review, setReview] = useState("g.page/yourreview");
  const [days, setDays] = useState("30");

  const copy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(()=>setCopied(null), 2200);
  };

  const groups = [
    { cat:"🔔 Appointment Reminders", acc:C.blue, bg:"linear-gradient(135deg,#eff6ff,#e8f4fd)", border:"rgba(36,113,200,.2)", items:[
      { id:"r1", label:"Same-day reminder", text:`Hi ${cl}! Just a reminder — your appointment at ${biz} is today at ${time}. See you soon 🙂` },
      { id:"r2", label:"Day-before reminder", text:`Hi ${cl}! Your appointment at ${biz} is tomorrow at ${time}. Let us know if you need to reschedule 😊` },
      { id:"r3", label:"Morning-of reminder", text:`Good morning ${cl}! Quick reminder — your appointment at ${biz} is today at ${time}. Looking forward to seeing you ✅` },
    ]},
    { cat:"✉️ After-Visit Follow-ups", acc:C.teal, bg:"linear-gradient(135deg,#f0fdfe,#e6f8fb)", border:"rgba(40,168,188,.2)", items:[
      { id:"f1", label:"Thank you + review", text:`Hi ${cl}, thank you for visiting ${biz} today! Hope you had a great experience 🙂 A quick Google review would mean the world: ${review}` },
      { id:"f2", label:"Gentle review nudge", text:`Hi ${cl}! Hope everything went well after your visit to ${biz}. A Google review means a lot: ${review} 🙏` },
      { id:"f3", label:"Feedback check-in", text:`Hi ${cl}, just checking in — how are you feeling after your visit to ${biz}? Any feedback? We're always here 😊` },
    ]},
    { cat:"💫 Comeback Messages", acc:C.green, bg:"linear-gradient(135deg,#f0fdf4,#e8f9ee)", border:"rgba(61,191,82,.2)", items:[
      { id:"c1", label:`${days}-day comeback`, text:`Hi ${cl}! It's been ${days} days since your last visit to ${biz}. We'd love to see you again — book this week and get a priority slot 🙂` },
      { id:"c2", label:"Gentle nudge", text:`Hi ${cl}, hope you're doing well! It might be time for your next visit to ${biz}. Shall we schedule one? 📅` },
      { id:"c3", label:"Special offer comeback", text:`Hi ${cl}! We miss you at ${biz} 😊 Come back this week and enjoy a special returning-client offer. Reply YES to book!` },
    ]},
    { cat:"📢 Broadcast & Marketing", acc:C.blue, bg:"linear-gradient(135deg,#eff6ff,#e8f4fd)", border:"rgba(36,113,200,.2)", items:[
      { id:"b1", label:"Festival offer", text:`🎉 Happy [Festival]! Celebrate with us at ${biz} — enjoy [X]% off all services this week. Limited slots! Reply to book 🙏` },
      { id:"b2", label:"New service launch", text:`Hi ${cl}! Exciting news from ${biz} — we've just launched [NEW SERVICE]. Book today and be one of the first! 🌟` },
      { id:"b3", label:"Free trial pitch", text:`Hi! We're offering a FREE 7-day trial of our client retention system for businesses like ${biz} — reminders, follow-ups, comeback messages on WhatsApp. Interested?` },
    ]},
  ];

  const fields = [
    { l:"Business name", v:biz, s:setBiz },
    { l:"Client name", v:cl, s:setCl },
    { l:"Appointment time", v:time, s:setTime },
    { l:"Google review link", v:review, s:setReview },
    { l:"Days since last visit", v:days, s:setDays },
  ];

  return (
    <div style={{ padding:"32px 28px", maxWidth:860, margin:"0 auto" }}>
      <div style={{ marginBottom:32 }}>
        <h2 style={{ fontFamily:"'Fraunces',serif", fontWeight:800, fontSize:26, letterSpacing:"-.02em", marginBottom:6 }}>WhatsApp Templates</h2>
        <p style={{ color:C.textMuted, fontSize:14 }}>Personalise below — all messages update live. One click to copy.</p>
      </div>
      <div style={{ background:"linear-gradient(135deg,#eff6ff,#e8f4fd)", border:"1.5px solid rgba(36,113,200,.2)", borderRadius:20, padding:28, marginBottom:36 }}>
        <div style={{ fontSize:11, fontWeight:800, color:C.blue, letterSpacing:".1em", marginBottom:18 }}>PERSONALISE YOUR MESSAGES</div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14 }}>
          {fields.map(f=>(
            <div key={f.l}>
              <span className="field-label">{f.l}</span>
              <input value={f.v} onChange={e=>f.s(e.target.value)}/>
            </div>
          ))}
        </div>
      </div>
      {groups.map((g,gi)=>(
        <div key={gi} style={{ marginBottom:36 }}>
          <div style={{ fontFamily:"'Fraunces',serif", fontWeight:700, fontSize:18, marginBottom:14 }}>{g.cat}</div>
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            {g.items.map(t=>(
              <div key={t.id} style={{ background:g.bg, border:`1.5px solid ${g.border}`, borderRadius:16, padding:24 }}>
                <div style={{ fontSize:10, fontWeight:800, color:g.acc, letterSpacing:".1em", marginBottom:10 }}>{t.label.toUpperCase()}</div>
                <p style={{ fontSize:15, lineHeight:1.8, color:C.text, marginBottom:16 }}>{t.text}</p>
                <div style={{ display:"flex", gap:10 }}>
                  <button onClick={()=>copy(t.text,t.id)} style={{
                    background:copied===t.id?`${g.acc}18`:C.surface,
                    border:`1.5px solid ${copied===t.id?g.acc:C.border}`,
                    color:copied===t.id?g.acc:C.textMuted,
                    padding:"8px 18px", borderRadius:50, fontSize:13,
                    cursor:"pointer", transition:"all .2s",
                    fontFamily:"'DM Sans',sans-serif", fontWeight:600,
                  }}>
                    {copied===t.id?"✓ Copied!":"Copy message"}
                  </button>
                  <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t.text)}`} target="_blank" rel="noopener noreferrer" className="btn-wa" style={{ fontSize:12, padding:"8px 16px" }}>
                    <WAIcon size={13}/> Send via WA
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

export default function App() {
  const [tab, setTab] = useState("Website");
  return (
    <>
      <style>{GS}</style>
      <Nav tab={tab} setTab={setTab}/>
      {tab==="Website"   && <Website/>}
      {tab==="CRM"       && <CRMDashboard/>}
      {tab==="Templates" && <Templates/>}
      {tab==="Website" && (
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="wa-float">
          <WAIcon size={18}/> Book Free Call
        </a>
      )}
    </>
  );
}