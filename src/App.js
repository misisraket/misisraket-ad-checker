import { useState, useEffect, useRef } from "react";

const TEAL = "#2A9D8F";
const TEAL_GLOW = "#2A9D8F44";
const GOLD = "#F4A535";

const sections = [
  {
    id: "creative", title: "Creative Quality", icon: "✦", color: "#2A9D8F",
    questions: [
      { id: "hook", label: "Hook Strength", description: "Paano ka nagsisimula sa unang 1-3 seconds?", weight: 12,
        options: [
          { label: "Nagsisimula sa pain point o desire ng specific buyer", score: 12 },
          { label: "May surprising stat o hard truth na relevant", score: 10 },
          { label: "May compelling question na nakakapit sa problem", score: 9 },
          { label: "Product o brand name agad ang opening", score: 4 },
          { label: "Generic opener — 'Check this out!' / 'Introducing...'", score: 1 },
        ]},
      { id: "visual", label: "Visual Thumb-Stop", description: "Gaano ka-scroll-stopping ang visual mo?", weight: 10,
        options: [
          { label: "Raw, authentic — hindi mukhang ad", score: 10 },
          { label: "Clean at professional, may clear subject", score: 8 },
          { label: "Stock photo o generic na image", score: 4 },
          { label: "Too polished — parang corporate brochure", score: 2 },
          { label: "Matao ang design, maraming text overlay", score: 1 },
        ]},
      { id: "format", label: "Creative Format", description: "Anong format ng ad mo?", weight: 8,
        options: [
          { label: "9x16 vertical video — Reels / Stories", score: 8 },
          { label: "Carousel na may strong visuals per card", score: 7 },
          { label: "Static image na may bold, clear messaging", score: 6 },
          { label: "Square video 1:1", score: 5 },
          { label: "Landscape video 16:9", score: 3 },
        ]},
      { id: "diversity", label: "Creative Diversity", description: "Gaano ka-diverse ang creative library mo?", weight: 8,
        options: [
          { label: "3-5 radically different concepts — iba ang angle, tone, format", score: 8 },
          { label: "2-3 variations na may meaningful differences", score: 6 },
          { label: "Same concept, tweaked lang ang hook o visuals", score: 3 },
          { label: "Isa lang ang creative", score: 1 },
        ]},
      { id: "fatigue", label: "Creative Fatigue Risk", description: "Gaano katagal na tumatakbo ang same creative?", weight: 5,
        options: [
          { label: "Bago — hindi pa na-launch", score: 5 },
          { label: "1-2 weeks na", score: 4 },
          { label: "3-4 weeks na", score: 2 },
          { label: "Mahigit 1 buwan na", score: 0 },
        ]},
      { id: "duplicate", label: "Duplicate Content Check", description: "Same creative ba sa ibang pages?", weight: 7,
        options: [
          { label: "Unique — para lang sa page na ito", score: 7 },
          { label: "May similar pero may meaningful changes", score: 4 },
          { label: "Same content sa 2 pages", score: 1 },
          { label: "Same content sa 3+ pages", score: 0 },
        ]},
    ]
  },
  {
    id: "strategy", title: "Strategy & Targeting", icon: "◎", color: "#E9C46A",
    questions: [
      { id: "awareness", label: "Awareness Level Match", description: "Naaayon ba ang mensahe sa awareness level ng audience?", weight: 12,
        options: [
          { label: "Cold audience + problem-first hook (Level 4-5)", score: 12 },
          { label: "Warm audience + solution-focused (Level 2-3)", score: 12 },
          { label: "Hot retargeting + offer/urgency (Level 1-2)", score: 12 },
          { label: "Hindi sigurado — basta nag-target lang", score: 4 },
          { label: "Same mensahe sa lahat ng audience level", score: 1 },
        ]},
      { id: "persona", label: "Buyer Persona Alignment", description: "Gaano ka-targeted ang mensahe sa specific buyer?", weight: 8,
        options: [
          { label: "Direkta — parang kausap mo mismo ang specific buyer", score: 8 },
          { label: "May persona direction pero medyo general pa", score: 5 },
          { label: "General — para sa lahat ng maaari", score: 2 },
        ]},
      { id: "objective", label: "Campaign Objective Match", description: "Naaayon ba ang campaign objective sa goal mo?", weight: 6,
        options: [
          { label: "Sales objective para sa conversion campaign", score: 6 },
          { label: "Leads objective para sa lead gen", score: 6 },
          { label: "Traffic objective para sa awareness", score: 5 },
          { label: "Engagement para sa social proof building", score: 4 },
          { label: "Hindi sigurado kung tama ang objective", score: 1 },
        ]},
    ]
  },
  {
    id: "offer", title: "Offer & Copy", icon: "❋", color: "#E76F51",
    questions: [
      { id: "offer_strength", label: "Offer Strength", description: "Gaano ka-compelling ang value proposition mo?", weight: 8,
        options: [
          { label: "Malinaw, specific, may strong benefit para sa buyer", score: 8 },
          { label: "May offer pero medyo generic", score: 5 },
          { label: "May discount pero walang context kung bakit mahalaga", score: 3 },
          { label: "Walang malinaw na offer", score: 1 },
        ]},
      { id: "cta", label: "CTA Clarity", description: "Gaano ka-malinaw ang call to action?", weight: 5,
        options: [
          { label: "Isa lang at super malinaw — direkta sa desired action", score: 5 },
          { label: "May CTA pero medyo malabo o buried sa copy", score: 3 },
          { label: "Dalawa o higit pang CTA — nakakalito", score: 2 },
          { label: "Walang CTA", score: 0 },
        ]},
      { id: "social_proof", label: "Social Proof", description: "May testimonials, reviews, o UGC ba?", weight: 5,
        options: [
          { label: "May real customer testimonial o review", score: 5 },
          { label: "May UGC-style content — parang organic", score: 5 },
          { label: "May before/after o transformation proof", score: 4 },
          { label: "May numbers lang — '500+ customers'", score: 2 },
          { label: "Walang social proof", score: 0 },
        ]},
    ]
  },
  {
    id: "technical", title: "Technical & Compliance", icon: "⬡", color: "#A8DADC",
    questions: [
      { id: "landing", label: "Post-Click Experience", description: "Saan napupunta ang tao pagka-click — at gaano ka-smooth?", weight: 6,
        options: [
          { label: "Optimized landing page aligned sa ad message", score: 6 },
          { label: "Shopee/Lazada listing na may magandang photos at reviews", score: 5 },
          { label: "Facebook page o website na okay naman", score: 3 },
          { label: "Generic homepage — hindi aligned sa ad", score: 1 },
          { label: "Walang link — engagement only", score: 0 },
        ]},
      { id: "budget", label: "Budget Sufficiency", description: "Enough ba ang daily budget para ma-exit ang learning phase?", weight: 5,
        options: [
          { label: "₱500+/day — mabilis ma-exit ang learning phase", score: 5 },
          { label: "₱300-499/day — okay pero baka matagal", score: 3 },
          { label: "₱100-299/day — mabagal ang learning", score: 2 },
          { label: "Below ₱100/day — halos hindi ma-optimize", score: 0 },
        ]},
      { id: "ai_disclosure", label: "AI Disclosure (2026)", description: "Kung may AI-generated visual — may disclosure ba?", weight: 4,
        options: [
          { label: "Walang AI-generated visual — not applicable", score: 4 },
          { label: "May AI visual at may proper disclosure tag", score: 4 },
          { label: "May AI visual pero hindi sure sa disclosure", score: 2 },
          { label: "May AI visual pero walang disclosure", score: 0 },
        ]},
    ]
  },
];

const allQ = sections.flatMap(s => s.questions);
const maxScore = allQ.reduce((s, q) => s + q.weight, 0);

function getGrade(pct) {
  if (pct >= 85) return { grade: "A", label: "Ready to Launch", color: "#2A9D8F", desc: "Handa na ang ad mo. I-launch at bantayan ang early results." };
  if (pct >= 70) return { grade: "B", label: "Almost Ready", color: "#E9C46A", desc: "Malapit na — may ilang areas lang na kailangan pang ayusin." };
  if (pct >= 50) return { grade: "C", label: "Needs Work", color: "#F4A261", desc: "Hindi pa handa. I-revise muna ang weak areas bago mag-launch." };
  if (pct >= 30) return { grade: "D", label: "Not Ready", color: "#E76F51", desc: "Maraming kailangan palakasin. Bumalik sa strategy at creative." };
  return { grade: "F", label: "Major Revision", color: "#E63946", desc: "Kailangan ng malaking overhaul. Simulan muli sa buyer persona." };
}

function CircleScore({ pct, grade }) {
  const [anim, setAnim] = useState(0);
  const r = 54; const circ = 2 * Math.PI * r;
  useEffect(() => {
    let start = null;
    const dur = 1400;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setAnim(Math.round(ease * pct));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [pct]);
  const offset = circ - (anim / 100) * circ;
  return (
    <div style={{ position: "relative", width: 140, height: 140, margin: "0 auto 1.5rem" }}>
      <svg width="140" height="140" style={{ transform: "rotate(-90deg)" }}>
        <circle cx="70" cy="70" r={r} fill="none" stroke="#ffffff11" strokeWidth="8" />
        <circle cx="70" cy="70" r={r} fill="none" stroke={grade.color} strokeWidth="8"
          strokeDasharray={circ} strokeDashoffset={offset}
          strokeLinecap="round" style={{ transition: "stroke-dashoffset 0.05s linear", filter: `drop-shadow(0 0 8px ${grade.color}88)` }} />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontSize: 36, fontFamily: "'Playfair Display', serif", fontWeight: 700, color: grade.color, lineHeight: 1 }}>{anim}%</div>
        <div style={{ fontSize: 12, color: "#ffffff66", marginTop: 2, letterSpacing: 1 }}>SCORE</div>
      </div>
    </div>
  );
}

export default function App() {
  const [answers, setAnswers] = useState({});
  const [step, setStep] = useState(0); // 0=intro, 1=questions, 2=results
  const [activeSection, setActiveSection] = useState(0);
  const [animIn, setAnimIn] = useState(true);

  const totalScore = Object.values(answers).reduce((s, o) => s + o.score, 0);
  const pct = Math.round((totalScore / maxScore) * 100);
  const grade = getGrade(pct);
  const answered = Object.keys(answers).length;
  const total = allQ.length;
  const allAnswered = answered === total;
  const weakAreas = allQ.filter(q => answers[q.id] && answers[q.id].score < q.weight * 0.5);

  const secProgress = (sec) => sec.questions.filter(q => answers[q.id]).length;

  const go = (nextStep) => {
    setAnimIn(false);
    setTimeout(() => { setStep(nextStep); setAnimIn(true); }, 250);
  };

  const reset = () => { setAnswers({}); setActiveSection(0); go(0); };

  const styles = {
    wrap: { background: "#0D1117", minHeight: "100vh", fontFamily: "'DM Sans', sans-serif", color: "#E6EDF3", padding: "0 0 3rem" },
    fadeIn: { opacity: animIn ? 1 : 0, transform: animIn ? "translateY(0)" : "translateY(12px)", transition: "opacity 0.3s ease, transform 0.3s ease" },
    card: { background: "#161B22", border: "1px solid #30363D", borderRadius: 16, padding: "1.25rem 1.5rem", marginBottom: 12 },
    glassCard: { background: "linear-gradient(135deg, #161B22ee, #1C2128ee)", border: "1px solid #30363D", borderRadius: 20, padding: "1.5rem", marginBottom: 14, backdropFilter: "blur(10px)" },
    tealBtn: { background: `linear-gradient(135deg, ${TEAL}, #1B7A6E)`, color: "#fff", border: "none", borderRadius: 14, padding: "14px 24px", fontSize: 15, fontWeight: 600, cursor: "pointer", width: "100%", letterSpacing: 0.3, boxShadow: `0 4px 20px ${TEAL_GLOW}` },
    ghostBtn: { background: "transparent", color: "#8B949E", border: "1px solid #30363D", borderRadius: 14, padding: "13px 24px", fontSize: 14, fontWeight: 500, cursor: "pointer", width: "100%" },
  };

  return (
    <div style={styles.wrap}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet" />

      {/* Top bar */}
      <div style={{ background: "#0D1117", borderBottom: "1px solid #21262D", padding: "1rem 1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 28, height: 28, background: `linear-gradient(135deg, ${TEAL}, #1B7A6E)`, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>✦</div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#E6EDF3" }}>Misis Raket Digital</div>
            <div style={{ fontSize: 10, color: "#8B949E", letterSpacing: 1, textTransform: "uppercase" }}>AI Marketing Strategist</div>
          </div>
        </div>
        {step === 1 && (
          <div style={{ fontSize: 12, color: TEAL, fontWeight: 600, background: `${TEAL}18`, padding: "4px 12px", borderRadius: 20 }}>
            {answered}/{total} done
          </div>
        )}
      </div>

      <div style={{ maxWidth: 600, margin: "0 auto", padding: "1.5rem 1rem", ...styles.fadeIn }}>

        {/* INTRO */}
        {step === 0 && (
          <div>
            <div style={{ textAlign: "center", padding: "2rem 0 1.5rem" }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>
                <div style={{ width: 80, height: 80, background: `linear-gradient(135deg, ${TEAL}33, ${TEAL}11)`, border: `1px solid ${TEAL}44`, borderRadius: 24, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto", fontSize: 32, boxShadow: `0 0 40px ${TEAL_GLOW}` }}>✦</div>
              </div>
              <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, margin: "0 0 12px", lineHeight: 1.2, background: `linear-gradient(135deg, #E6EDF3, ${TEAL})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Meta Ad Pre-Launch<br />Quality Checker
              </h1>
              <p style={{ fontSize: 14, color: "#8B949E", lineHeight: 1.8, margin: "0 auto", maxWidth: 400 }}>
                Bago mo i-launch ang ad mo — i-check muna kung handa na siya. Based sa documented Meta algorithm signals para sa 2026.
              </p>
              <div style={{ display: "inline-block", background: "#F85149" + "22", border: "1px solid #F8514944", color: "#F85149", fontSize: 11, padding: "5px 14px", borderRadius: 20, marginTop: 14, letterSpacing: 0.5 }}>
                ⚠ Quality checker — hindi exact predictor ng ad results
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 24 }}>
              {sections.map(sec => (
                <div key={sec.id} style={{ background: "#161B22", border: `1px solid ${sec.color}33`, borderRadius: 14, padding: "1rem", display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 36, height: 36, background: `${sec.color}22`, border: `1px solid ${sec.color}44`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", color: sec.color, fontSize: 16, flexShrink: 0 }}>{sec.icon}</div>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: "#E6EDF3" }}>{sec.title}</div>
                    <div style={{ fontSize: 11, color: "#8B949E" }}>{sec.questions.length} questions</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ background: "#161B22", border: "1px solid #30363D", borderRadius: 14, padding: "1rem 1.25rem", marginBottom: 20, display: "flex", gap: 12, alignItems: "center" }}>
              <div style={{ fontSize: 20 }}>📋</div>
              <div style={{ fontSize: 13, color: "#8B949E", lineHeight: 1.6 }}>
                <strong style={{ color: "#E6EDF3" }}>{total} questions</strong> across 4 categories — takes about 3-5 minutes to complete.
              </div>
            </div>

            <button style={styles.tealBtn} onClick={() => go(1)}>Start Checking My Ad →</button>
          </div>
        )}

        {/* QUESTIONS */}
        {step === 1 && (
          <div>
            {/* Progress bar */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#8B949E", marginBottom: 8 }}>
                <span>Overall Progress</span>
                <span style={{ color: TEAL, fontWeight: 600 }}>{Math.round((answered / total) * 100)}%</span>
              </div>
              <div style={{ background: "#21262D", borderRadius: 6, height: 5, overflow: "hidden" }}>
                <div style={{ width: `${(answered / total) * 100}%`, background: `linear-gradient(90deg, ${TEAL}, #1B7A6E)`, height: "100%", borderRadius: 6, transition: "width 0.4s ease", boxShadow: `0 0 8px ${TEAL_GLOW}` }} />
              </div>
            </div>

            {/* Section pills */}
            <div style={{ display: "flex", gap: 8, marginBottom: 20, overflowX: "auto", paddingBottom: 4 }}>
              {sections.map((sec, i) => {
                const prog = secProgress(sec);
                const done = prog === sec.questions.length;
                const active = activeSection === i;
                return (
                  <button key={sec.id} onClick={() => setActiveSection(i)} style={{ flexShrink: 0, padding: "7px 14px", borderRadius: 20, border: active ? `1.5px solid ${sec.color}` : "1px solid #30363D", background: active ? `${sec.color}18` : "transparent", color: active ? sec.color : "#8B949E", fontSize: 12, fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, transition: "all 0.2s" }}>
                    <span style={{ fontSize: 12 }}>{sec.icon}</span>
                    <span>{sec.title}</span>
                    {done && <span style={{ background: sec.color, color: "#0D1117", borderRadius: 10, fontSize: 9, padding: "1px 5px", fontWeight: 700 }}>✓</span>}
                    {!done && prog > 0 && <span style={{ background: "#30363D", color: "#8B949E", borderRadius: 10, fontSize: 9, padding: "1px 5px" }}>{prog}/{sec.questions.length}</span>}
                  </button>
                );
              })}
            </div>

            {/* Section header */}
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <div style={{ width: 40, height: 40, background: `${sections[activeSection].color}22`, border: `1px solid ${sections[activeSection].color}44`, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", color: sections[activeSection].color, fontSize: 20 }}>{sections[activeSection].icon}</div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 16, color: "#E6EDF3" }}>{sections[activeSection].title}</div>
                <div style={{ fontSize: 12, color: "#8B949E" }}>{secProgress(sections[activeSection])}/{sections[activeSection].questions.length} answered</div>
              </div>
            </div>

            {/* Questions */}
            {sections[activeSection].questions.map((q, i) => {
              const answered_q = !!answers[q.id];
              return (
                <div key={q.id} style={{ ...styles.card, border: answered_q ? `1px solid ${TEAL}55` : "1px solid #30363D", transition: "border 0.2s" }}>
                  <div style={{ display: "flex", gap: 10, marginBottom: 14, alignItems: "flex-start" }}>
                    <div style={{ width: 26, height: 26, background: answered_q ? TEAL : "#21262D", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: answered_q ? "#fff" : "#8B949E", flexShrink: 0, transition: "all 0.3s" }}>
                      {answered_q ? "✓" : i + 1}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14, color: "#E6EDF3", marginBottom: 3 }}>{q.label}</div>
                      <div style={{ fontSize: 12, color: "#8B949E", lineHeight: 1.5 }}>{q.description}</div>
                      <div style={{ fontSize: 11, color: TEAL, marginTop: 4 }}>Weight: {q.weight} pts</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    {q.options.map((opt, j) => {
                      const sel = answers[q.id]?.label === opt.label;
                      return (
                        <div key={j} onClick={() => setAnswers({ ...answers, [q.id]: opt })}
                          style={{ padding: "10px 14px", borderRadius: 10, cursor: "pointer", fontSize: 13, border: sel ? `1.5px solid ${TEAL}` : "1px solid #30363D", background: sel ? `${TEAL}18` : "#0D1117", color: sel ? "#E6EDF3" : "#8B949E", fontWeight: sel ? 500 : 400, transition: "all 0.15s", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <span>{opt.label}</span>
                          <span style={{ fontSize: 11, color: sel ? TEAL : "#8B949E44", flexShrink: 0, marginLeft: 8, fontWeight: 600 }}>{opt.score}pts</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {/* Nav */}
            <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
              {activeSection > 0 && (
                <button onClick={() => setActiveSection(activeSection - 1)} style={{ ...styles.ghostBtn, flex: 1 }}>← Back</button>
              )}
              {activeSection < sections.length - 1 ? (
                <button onClick={() => setActiveSection(activeSection + 1)} style={{ ...styles.tealBtn, flex: 2 }}>Next Section →</button>
              ) : (
                <button onClick={() => allAnswered && go(2)} style={{ ...styles.tealBtn, flex: 2, background: allAnswered ? `linear-gradient(135deg, ${TEAL}, #1B7A6E)` : "#21262D", color: allAnswered ? "#fff" : "#8B949E", cursor: allAnswered ? "pointer" : "not-allowed", boxShadow: allAnswered ? `0 4px 20px ${TEAL_GLOW}` : "none" }}>
                  {allAnswered ? "View My Results 🚀" : `${total - answered} questions pa →`}
                </button>
              )}
            </div>
          </div>
        )}

        {/* RESULTS */}
        {step === 2 && (
          <div>
            {/* Hero result */}
            <div style={{ ...styles.glassCard, textAlign: "center", border: `1px solid ${grade.color}44`, boxShadow: `0 0 40px ${grade.color}22` }}>
              <div style={{ fontSize: 11, color: "#8B949E", letterSpacing: 2, textTransform: "uppercase", marginBottom: 20 }}>Your Ad Quality Score</div>
              <CircleScore pct={pct} grade={grade} />
              <div style={{ display: "inline-block", background: `${grade.color}22`, border: `1px solid ${grade.color}55`, color: grade.color, fontSize: 14, fontWeight: 700, padding: "6px 20px", borderRadius: 20, marginBottom: 12, letterSpacing: 0.5 }}>{grade.label}</div>
              <p style={{ fontSize: 13, color: "#8B949E", lineHeight: 1.7, margin: "0 auto", maxWidth: 380 }}>{grade.desc}</p>
            </div>

            {/* Section scores */}
            <div style={styles.card}>
              <div style={{ fontWeight: 600, fontSize: 14, color: "#E6EDF3", marginBottom: 16 }}>Score by Section</div>
              {sections.map(sec => {
                const secMax = sec.questions.reduce((s, q) => s + q.weight, 0);
                const secScore = sec.questions.reduce((s, q) => s + (answers[q.id]?.score || 0), 0);
                const secPct = Math.round((secScore / secMax) * 100);
                const barColor = secPct >= 70 ? TEAL : secPct >= 45 ? GOLD : "#E76F51";
                return (
                  <div key={sec.id} style={{ marginBottom: 14 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6 }}>
                      <span style={{ color: "#8B949E", display: "flex", alignItems: "center", gap: 6 }}><span style={{ color: sec.color }}>{sec.icon}</span>{sec.title}</span>
                      <span style={{ fontWeight: 700, color: barColor }}>{secScore}/{secMax}</span>
                    </div>
                    <div style={{ background: "#21262D", borderRadius: 6, height: 7, overflow: "hidden" }}>
                      <div style={{ width: `${secPct}%`, background: `linear-gradient(90deg, ${barColor}, ${barColor}aa)`, height: "100%", borderRadius: 6, boxShadow: `0 0 6px ${barColor}66`, transition: "width 0.8s ease" }} />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Detailed breakdown */}
            <div style={styles.card}>
              <div style={{ fontWeight: 600, fontSize: 14, color: "#E6EDF3", marginBottom: 16 }}>Detailed Breakdown</div>
              {allQ.map(q => {
                const ans = answers[q.id];
                const qPct = Math.round((ans.score / q.weight) * 100);
                const barColor = qPct >= 70 ? TEAL : qPct >= 40 ? GOLD : "#E76F51";
                return (
                  <div key={q.id} style={{ marginBottom: 12, paddingBottom: 12, borderBottom: "1px solid #21262D" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                      <span style={{ fontWeight: 500, color: "#C9D1D9" }}>{q.label}</span>
                      <span style={{ fontWeight: 700, color: barColor }}>{ans.score}/{q.weight}</span>
                    </div>
                    <div style={{ background: "#21262D", borderRadius: 5, height: 5, overflow: "hidden", marginBottom: 4 }}>
                      <div style={{ width: `${qPct}%`, background: barColor, height: "100%", borderRadius: 5, transition: "width 0.6s ease" }} />
                    </div>
                    <div style={{ fontSize: 11, color: "#8B949E", fontStyle: "italic" }}>{ans.label}</div>
                  </div>
                );
              })}
            </div>

            {/* Weak areas */}
            {weakAreas.length > 0 && (
              <div style={{ background: "#F8514918", border: "1px solid #F8514944", borderRadius: 16, padding: "1.25rem 1.5rem", marginBottom: 14 }}>
                <div style={{ fontWeight: 700, fontSize: 14, color: "#F85149", marginBottom: 12 }}>⚠ Fix These Before Launching</div>
                {weakAreas.map((q, i) => (
                  <div key={i} style={{ fontSize: 13, color: "#F85149cc", padding: "7px 0", borderBottom: i < weakAreas.length - 1 ? "1px solid #F8514922" : "none", display: "flex", gap: 8 }}>
                    <span>•</span>
                    <span><strong style={{ color: "#F85149" }}>{q.label}</strong><br /><span style={{ fontSize: 12, color: "#8B949E" }}>{answers[q.id].label}</span></span>
                  </div>
                ))}
              </div>
            )}

            {/* Disclaimer */}
            <div style={{ background: `${TEAL}11`, border: `1px solid ${TEAL}33`, borderRadius: 14, padding: "1rem 1.25rem", marginBottom: 20, fontSize: 12, color: "#8B949E", lineHeight: 1.7 }}>
              <strong style={{ color: TEAL }}>Disclaimer:</strong> Ito ay isang quality checklist — hindi exact predictor ng ad performance. Walang tool ang makakagarantiya ng Meta ad results. Gamitin para ma-identify ang weak areas bago mag-launch. 😊
            </div>

            <button onClick={reset} style={styles.tealBtn}>Check Another Ad →</button>
            <div style={{ textAlign: "center", fontSize: 11, color: "#30363D", marginTop: 16 }}>Misis Raket Digital · AI Marketing Strategist · 2026</div>
          </div>
        )}
      </div>
    </div>
  );
}
