import { useState, useEffect, useRef } from "react";

const ADMIN_PIN = "4245";

const INDUSTRIES = ["SaaS / Tech", "E-commerce", "Real Estate", "Finance / Fintech", "Healthcare", "Education / EdTech", "Consulting", "Media / Content", "Fashion / Retail", "Food & Beverage"];

const DAILY_SEARCHES = [
  { day: "Monday", title: "Founders in SaaS & Tech", query: 'Title: "Founder" OR "Co-Founder" | Industry: Computer Software | Location: India', tip: "Filter by 2-10 employees for early-stage startups who need branding most." },
  { day: "Tuesday", title: "CEOs in E-commerce & Retail", query: 'Title: "CEO" OR "Owner" | Industry: Retail | Location: India', tip: "Look for solo brand owners — they handle marketing themselves." },
  { day: "Wednesday", title: "Coaches & Consultants", query: 'Title: "Coach" OR "Consultant" OR "Trainer" | Location: India', tip: "Personal brand consultants are PRIME clients — they need LinkedIn presence." },
  { day: "Thursday", title: "Real Estate & Finance Founders", query: 'Title: "Founder" OR "Director" | Industry: Real Estate OR Financial Services', tip: "These industries have high-value clients who pay premium for branding." },
  { day: "Friday", title: "Marketing & Agency Owners", query: 'Title: "Founder" OR "Agency Owner" | Industry: Marketing & Advertising', tip: "Agency owners understand value of branding — easier conversion." },
  { day: "Saturday", title: "EdTech & Education Leaders", query: 'Title: "Founder" OR "CEO" | Industry: E-learning OR Education Management', tip: "Post-COVID boom — many new EdTech founders need LinkedIn presence." },
  { day: "Sunday", title: "Healthcare & Wellness Founders", query: 'Title: "Founder" OR "Owner" | Industry: Health, Wellness & Fitness', tip: "Growing sector with professionals who want thought leadership." },
];

const STATUS_COLORS = {
  "Not Sent":  { bg: "#1e293b", text: "#94a3b8" },
  "Sent":      { bg: "#1e3a5f", text: "#60a5fa" },
  "Accepted":  { bg: "#064e3b", text: "#34d399" },
  "Messaged":  { bg: "#3b1f6b", text: "#c084fc" },
  "Replied":   { bg: "#78350f", text: "#fcd34d" },
  "Converted": { bg: "#14532d", text: "#86efac" },
};

const emptyLead = { name: "", profileUrl: "", title: "", industry: "", status: "Not Sent", notes: "", date: new Date().toISOString().split("T")[0] };

const SEED_LEADS = [
  { id: 1, name: "Ram S Arora", profileUrl: "", title: "Founder @ Digital Markitors", industry: "Media / Content", status: "Sent", notes: "10 Yrs AI-Powered Digital Marketing | SEO, Content, Social | Delhi | 8.5K followers", date: new Date().toISOString().split("T")[0] },
  { id: 2, name: "Saurabh Maurya", profileUrl: "", title: "Brand Marketing | Digital Strategy | Self-employed", industry: "Consulting", status: "Sent", notes: "FMS Delhi | B2C & B2B | SEO/SEM | CRM | 27K followers | New Delhi", date: new Date().toISOString().split("T")[0] },
  { id: 3, name: "Aditya Agarwal", profileUrl: "", title: "Founder & CEO | The Ad Network", industry: "Media / Content", status: "Not Sent", notes: "South Delhi | 2.6K followers | 500+ connections", date: new Date().toISOString().split("T")[0] },
  { id: 4, name: "Sudipta Kundu (Sam)", profileUrl: "", title: "Marketing Agency Owner | BrandMan Consultancy", industry: "Media / Content", status: "Not Sent", notes: "Branding & Marketing Strategist | White Label Digital Marketing | Kolkata | 11.5K followers", date: new Date().toISOString().split("T")[0] },
  { id: 5, name: "Mintu Jha", profileUrl: "", title: "Founder @ Marketing Lab", industry: "Media / Content", status: "Not Sent", notes: "Performance Marketing | 54 D2C Brands incl. 21 Shark Tank India brands | Bengaluru | 16K followers", date: new Date().toISOString().split("T")[0] },
  { id: 6, name: "Sarvesh Bagla", profileUrl: "", title: "Founder & CEO | Techmagnate", industry: "SaaS / Tech", status: "Not Sent", notes: "Enterprise SEO & Digital Growth | BFSI, Healthcare, Ecommerce | AI-Led Search | Delhi | 9K followers", date: new Date().toISOString().split("T")[0] },
  { id: 7, name: "Yash Chandiramani", profileUrl: "", title: "Founder | Admatazz", industry: "Media / Content", status: "Not Sent", notes: "Marketing & Advertising with a scientific temper | Mumbai | 500+ connections", date: new Date().toISOString().split("T")[0] },
  { id: 8, name: "Sharath Chandra Pabbisetty", profileUrl: "", title: "Co-Founder & CEO | 3DM Agency", industry: "Media / Content", status: "Not Sent", notes: "Scaling Brands Mid-Size to Market Leaders | Angel Investor | Hyderabad | 5.1K followers", date: new Date().toISOString().split("T")[0] },
  { id: 9, name: "LDM Sandeep Singh", profileUrl: "", title: "Founder & CEO | Lets Digital Marketing & FusionViral", industry: "Media / Content", status: "Not Sent", notes: "SEO & Google Ranking Specialist | AI-Driven Digital Marketing | Delhi | 500+ connections", date: new Date().toISOString().split("T")[0] },
  { id: 10, name: "Dhananjay Arora", profileUrl: "", title: "Founder & CEO | Kwebmaker Digital Agency", industry: "SaaS / Tech", status: "Not Sent", notes: "Most Admired IT Company 4 Years | Websites, Mobile Apps, Ecommerce, Digital Marketing | Mumbai | 500+ connections", date: new Date().toISOString().split("T")[0] },
  { id: 11, name: "Aditya Raj Somani", profileUrl: "", title: "CoFounder | Vidrow", industry: "Media / Content", status: "Not Sent", notes: "Forbes 30u30 Asia | HPF | IIT Kanpur | Bengaluru | 500+ connections", date: new Date().toISOString().split("T")[0] },
  { id: 12, name: "Agnesh Khamitkar", profileUrl: "", title: "CEO & Founder | Influencer Network India", industry: "Media / Content", status: "Sent", notes: "Influencer Marketing | Mumbai | University of Mumbai", date: new Date().toISOString().split("T")[0] },
  { id: 13, name: "Aaryan Tripathi", profileUrl: "", title: "Founder | Adymize, Learnmize, Myzer.ai", industry: "Education / EdTech", status: "Not Sent", notes: "Generated ₹400CR+ for D2C & EdTech brands | Performance Marketing | Bhopal | 13K followers", date: new Date().toISOString().split("T")[0] },
  { id: 14, name: "Ankit Nalotia", profileUrl: "", title: "Founder & CEO | Mo Mantra", industry: "Media / Content", status: "Not Sent", notes: "Creative & Digital Agency | Mumbai | NMIMS | 500+ connections", date: new Date().toISOString().split("T")[0] },
  { id: 15, name: "Mandeep Singh", profileUrl: "", title: "CEO | SEO Discovery", industry: "Media / Content", status: "Not Sent", notes: "22 Years in SEO | AI-Powered SEO & Digital Marketing | Featured: Forbes, BBC, Inc | Chandigarh | 7.5K followers", date: new Date().toISOString().split("T")[0] },
  { id: 16, name: "Jatin Saini", profileUrl: "", title: "Personal Branding Expert | House of Creators", industry: "Consulting", status: "Not Sent", notes: "Builds personal brands for CEOs, VCs & Founders | Dubai | 58K followers | TEDx, Forbes, Economic Times featured", date: new Date().toISOString().split("T")[0] },
  { id: 17, name: "Pradeep Chopra", profileUrl: "", title: "Co-founder | Digital Vidya & Whizlabs Education", industry: "Education / EdTech", status: "Not Sent", notes: "EdTech Entrepreneur | Digital Marketing | IIT Delhi | Gurugram | 33.8K followers", date: new Date().toISOString().split("T")[0] },
  { id: 18, name: "Vikas Chawla", profileUrl: "", title: "Founder | Social Beat", industry: "Media / Content", status: "Not Sent", notes: "Digital & AI for large consumer brands | Author, Angel Investor, LinkedIn Top Voice | LSE | India | 61.8K followers", date: new Date().toISOString().split("T")[0] },
  { id: 19, name: "Suneil Chawla", profileUrl: "", title: "Co-Founder | Social Beat", industry: "Media / Content", status: "Not Sent", notes: "Driving Business Outcomes through Digital | IIM Ahmedabad | Chennai | 21.2K followers", date: new Date().toISOString().split("T")[0] },
  { id: 20, name: "Aditya Agarwal", profileUrl: "", title: "Strategy and Operations | EdTech | LearnHill Technologies", industry: "Education / EdTech", status: "Not Sent", notes: "IIT Kharagpur | India | 4.4K followers | Hiring", date: new Date().toISOString().split("T")[0] },
];

export default function App() {
  const [leads, setLeads] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("bk_leads") || "[]");
      if (stored.length === 0) return SEED_LEADS;
      // Merge: add any seed leads not already in stored (by id)
      const storedIds = new Set(stored.map(l => l.id));
      const newSeeds = SEED_LEADS.filter(s => !storedIds.has(s.id));
      return [...newSeeds, ...stored];
    } catch { return SEED_LEADS; }
  });
  const [tab, setTab] = useState("tracker");
  const [filterDate, setFilterDate] = useState(new Date().toISOString().split("T")[0]);
  const [newLead, setNewLead] = useState({ ...emptyLead });
  const [showAdd, setShowAdd] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showPinModal, setShowPinModal] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState(false);
  const [shake, setShake] = useState(false);
  const pinRef = useRef(null);

  useEffect(() => { localStorage.setItem("bk_leads", JSON.stringify(leads)); }, [leads]);
  useEffect(() => { if (showPinModal) setTimeout(() => pinRef.current?.focus(), 100); }, [showPinModal]);

  const dayName = new Date().toLocaleDateString("en-US", { weekday: "long" });
  const todaySearch = DAILY_SEARCHES.find(d => d.day === dayName) || DAILY_SEARCHES[0];
  const todayLeads = leads.filter(l => l.date === filterDate);
  const totalSent = leads.filter(l => l.status !== "Not Sent").length;
  const totalAccepted = leads.filter(l => ["Accepted","Messaged","Replied","Converted"].includes(l.status)).length;
  const totalConverted = leads.filter(l => l.status === "Converted").length;
  const acceptRate = totalSent > 0 ? Math.round((totalAccepted / totalSent) * 100) : 0;

  function tryUnlock() {
    if (pinInput === ADMIN_PIN) {
      setIsAdmin(true); setShowPinModal(false); setPinInput(""); setPinError(false);
    } else {
      setPinError(true); setShake(true); setPinInput("");
      setTimeout(() => setShake(false), 500);
    }
  }

  function addLead() {
    if (!newLead.name.trim()) return;
    setLeads(prev => [{ ...newLead, id: Date.now() }, ...prev]);
    setNewLead({ ...emptyLead }); setShowAdd(false);
  }
  function updateStatus(id, status) { setLeads(prev => prev.map(l => l.id === id ? { ...l, status } : l)); }
  function updateNotes(id, notes) { setLeads(prev => prev.map(l => l.id === id ? { ...l, notes } : l)); }
  function deleteLead(id) { setLeads(prev => prev.filter(l => l.id !== id)); }

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#0a0a0f", minHeight: "100vh", color: "#e2e8f0" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Space+Grotesk:wght@600;700&display=swap" rel="stylesheet" />
      <style>{`@keyframes shake { 0%,100%{transform:translateX(0)} 20%,60%{transform:translateX(-8px)} 40%,80%{transform:translateX(8px)} }`}</style>

      {/* PIN Modal */}
      {showPinModal && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.85)", zIndex:100, display:"flex", alignItems:"center", justifyContent:"center" }}>
          <div style={{ background:"#111827", border:"1px solid #1e293b", borderRadius:16, padding:32, width:300, textAlign:"center", animation: shake ? "shake 0.4s ease" : "none" }}>
            <div style={{ fontSize:36, marginBottom:12 }}>🔐</div>
            <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:18, fontWeight:700, marginBottom:6 }}>Admin Access</div>
            <div style={{ fontSize:13, color:"#64748b", marginBottom:20 }}>Enter your PIN to enable editing</div>
            <input
              ref={pinRef}
              type="password"
              value={pinInput}
              onChange={e => { setPinInput(e.target.value); setPinError(false); }}
              onKeyDown={e => e.key === "Enter" && tryUnlock()}
              placeholder="• • • •"
              maxLength={8}
              style={{ width:"100%", textAlign:"center", letterSpacing:8, background: pinError?"#2d1515":"#1e293b", border:`1px solid ${pinError?"#ef4444":"#334155"}`, borderRadius:8, color:"#f1f5f9", padding:"10px 14px", fontSize:22, boxSizing:"border-box", marginBottom:6, outline:"none" }}
            />
            {pinError && <div style={{ fontSize:12, color:"#ef4444", marginBottom:6 }}>Incorrect PIN. Try again.</div>}
            <div style={{ display:"flex", gap:8, marginTop:14 }}>
              <button onClick={() => { setShowPinModal(false); setPinInput(""); setPinError(false); }}
                style={{ flex:1, background:"#1e293b", color:"#94a3b8", border:"none", borderRadius:8, padding:"9px 0", cursor:"pointer", fontSize:13 }}>Cancel</button>
              <button onClick={tryUnlock}
                style={{ flex:1, background:"linear-gradient(135deg,#6366f1,#8b5cf6)", color:"#fff", border:"none", borderRadius:8, padding:"9px 0", cursor:"pointer", fontSize:13, fontWeight:600 }}>Unlock</button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div style={{ background:"linear-gradient(135deg,#0f172a 0%,#1e1b4b 100%)", borderBottom:"1px solid #1e293b", padding:"14px 24px", display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:10 }}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <div style={{ width:36, height:36, borderRadius:8, background:"linear-gradient(135deg,#6366f1,#8b5cf6)", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:14 }}>BK</div>
          <div>
            <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:16, fontWeight:700, color:"#f1f5f9" }}>BrandKaro Outreach</div>
            <div style={{ fontSize:11, color:"#64748b" }}>LinkedIn Lead Tracker</div>
          </div>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:8, flexWrap:"wrap" }}>
          <div style={{ display:"flex", gap:4 }}>
            {["tracker","search","stats"].filter(t => isAdmin || t !== "search").map(t => (
              <button key={t} onClick={() => setTab(t)} style={{ padding:"6px 13px", borderRadius:6, border:"none", cursor:"pointer", fontSize:13, fontWeight:500, background:tab===t?"#6366f1":"transparent", color:tab===t?"#fff":"#94a3b8" }}>
                {t==="tracker"?"📋 Tracker":t==="search"?"🔍 Search":"📊 Stats"}
              </button>
            ))}
          </div>
          <button
            onClick={() => isAdmin ? setIsAdmin(false) : setShowPinModal(true)}
            style={{ marginLeft:6, padding:"6px 14px", borderRadius:8, border:`1px solid ${isAdmin?"#10b981":"#334155"}`, background:isAdmin?"rgba(16,185,129,0.12)":"transparent", color:isAdmin?"#34d399":"#64748b", cursor:"pointer", fontSize:12, fontWeight:600, display:"flex", alignItems:"center", gap:5 }}>
            {isAdmin ? "🔓 Editing" : "🔒 View Only"}
          </button>
        </div>
      </div>

      {/* View-only banner */}
      {!isAdmin && (
        <div style={{ background:"#080d18", borderBottom:"1px solid #1e293b", padding:"7px 24px", textAlign:"center" }}>
          <span style={{ fontSize:12, color:"#475569" }}>👁️ Read-only mode — only BrandKaro admins can make changes.</span>
        </div>
      )}

      <div style={{ maxWidth:1100, margin:"0 auto", padding:"24px 16px" }}>

        {/* TRACKER TAB */}
        {tab === "tracker" && (
          <div>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:20, flexWrap:"wrap", gap:12 }}>
              <div style={{ display:"flex", alignItems:"center", gap:10, flexWrap:"wrap" }}>
                <span style={{ fontSize:13, color:"#94a3b8" }}>Showing:</span>
                <input type="date" value={filterDate} onChange={e => setFilterDate(e.target.value)}
                  style={{ background:"#1e293b", border:"1px solid #334155", borderRadius:6, color:"#e2e8f0", padding:"6px 10px", fontSize:13 }} />
                <span style={{ fontSize:12, color:"#475569" }}>{todayLeads.length} leads · {todayLeads.filter(l=>l.status!=="Not Sent").length} sent · {todayLeads.filter(l=>["Accepted","Messaged","Replied","Converted"].includes(l.status)).length} accepted</span>
              </div>
              {isAdmin && (
                <button onClick={() => setShowAdd(!showAdd)} style={{ background:"linear-gradient(135deg,#6366f1,#8b5cf6)", color:"#fff", border:"none", borderRadius:8, padding:"8px 18px", cursor:"pointer", fontSize:13, fontWeight:600 }}>
                  + Add Lead
                </button>
              )}
            </div>

            {isAdmin && showAdd && (
              <div style={{ background:"#111827", border:"1px solid #1e293b", borderRadius:12, padding:20, marginBottom:20 }}>
                <div style={{ fontSize:14, fontWeight:600, marginBottom:14, color:"#a5b4fc" }}>New Lead</div>
                <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(180px,1fr))", gap:10 }}>
                  {[["name","Name *"],["profileUrl","LinkedIn URL"],["title","Job Title"],["notes","Notes"]].map(([k,label]) => (
                    <div key={k} style={{ gridColumn:k==="notes"?"1 / -1":"auto" }}>
                      <div style={{ fontSize:11, color:"#64748b", marginBottom:4 }}>{label}</div>
                      <input value={newLead[k]} onChange={e => setNewLead(p => ({...p,[k]:e.target.value}))}
                        style={{ width:"100%", background:"#1e293b", border:"1px solid #334155", borderRadius:6, color:"#e2e8f0", padding:"7px 10px", fontSize:13, boxSizing:"border-box" }} />
                    </div>
                  ))}
                  <div>
                    <div style={{ fontSize:11, color:"#64748b", marginBottom:4 }}>Industry</div>
                    <select value={newLead.industry} onChange={e => setNewLead(p => ({...p,industry:e.target.value}))}
                      style={{ width:"100%", background:"#1e293b", border:"1px solid #334155", borderRadius:6, color:"#e2e8f0", padding:"7px 10px", fontSize:13 }}>
                      <option value="">Select...</option>
                      {INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}
                    </select>
                  </div>
                  <div>
                    <div style={{ fontSize:11, color:"#64748b", marginBottom:4 }}>Date</div>
                    <input type="date" value={newLead.date} onChange={e => setNewLead(p => ({...p,date:e.target.value}))}
                      style={{ width:"100%", background:"#1e293b", border:"1px solid #334155", borderRadius:6, color:"#e2e8f0", padding:"7px 10px", fontSize:13 }} />
                  </div>
                </div>
                <div style={{ display:"flex", gap:8, marginTop:14 }}>
                  <button onClick={addLead} style={{ background:"#6366f1", color:"#fff", border:"none", borderRadius:7, padding:"8px 20px", cursor:"pointer", fontSize:13, fontWeight:600 }}>Save Lead</button>
                  <button onClick={() => setShowAdd(false)} style={{ background:"#1e293b", color:"#94a3b8", border:"none", borderRadius:7, padding:"8px 16px", cursor:"pointer", fontSize:13 }}>Cancel</button>
                </div>
              </div>
            )}

            <div style={{ marginBottom:16 }}>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, color:"#64748b", marginBottom:5 }}>
                <span>Daily Goal: 30 connection requests</span>
                <span>{todayLeads.filter(l=>l.status!=="Not Sent").length}/30</span>
              </div>
              <div style={{ background:"#1e293b", borderRadius:10, height:8, overflow:"hidden" }}>
                <div style={{ height:"100%", background:"linear-gradient(90deg,#6366f1,#8b5cf6)", width:`${Math.min(100,(todayLeads.filter(l=>l.status!=="Not Sent").length/30)*100)}%`, transition:"width 0.4s", borderRadius:10 }} />
              </div>
            </div>

            {todayLeads.length === 0 ? (
              <div style={{ textAlign:"center", padding:"60px 20px", color:"#475569" }}>
                <div style={{ fontSize:40, marginBottom:12 }}>🎯</div>
                <div style={{ fontSize:15, fontWeight:500 }}>No leads for this date yet</div>
                <div style={{ fontSize:13, marginTop:6 }}>{isAdmin ? 'Click "+ Add Lead" to start tracking.' : "Leads will appear here once added by BrandKaro."}</div>
              </div>
            ) : (
              <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                {todayLeads.map(lead => (
                  <div key={lead.id} style={{ background:"#111827", border:"1px solid #1e293b", borderRadius:10, padding:"14px 16px", display:"flex", alignItems:"center", gap:12, flexWrap:"wrap" }}>
                    <div style={{ width:36, height:36, borderRadius:"50%", background:"linear-gradient(135deg,#1e293b,#334155)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, fontWeight:600, color:"#94a3b8", flexShrink:0 }}>
                      {lead.name.charAt(0).toUpperCase()}
                    </div>
                    <div style={{ flex:1, minWidth:120 }}>
                      <div style={{ fontSize:14, fontWeight:600, color:"#f1f5f9" }}>{lead.name}</div>
                      <div style={{ fontSize:12, color:"#64748b" }}>{lead.title}{lead.industry?` · ${lead.industry}`:""}</div>
                      {lead.profileUrl && <a href={lead.profileUrl} target="_blank" rel="noreferrer" style={{ fontSize:11, color:"#6366f1", textDecoration:"none" }}>View Profile →</a>}
                    </div>
                    {isAdmin ? (
                      <select value={lead.status} onChange={e => updateStatus(lead.id, e.target.value)}
                        style={{ background:"#1e293b", border:"1px solid #334155", borderRadius:6, color:"#e2e8f0", padding:"5px 10px", fontSize:12, cursor:"pointer" }}>
                        {Object.keys(STATUS_COLORS).map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    ) : (
                      <span style={{ padding:"4px 12px", borderRadius:20, fontSize:11, fontWeight:600, background:STATUS_COLORS[lead.status]?.bg, color:STATUS_COLORS[lead.status]?.text, whiteSpace:"nowrap" }}>
                        {lead.status}
                      </span>
                    )}
                    {isAdmin ? (
                      <input placeholder="Notes..." value={lead.notes} onChange={e => updateNotes(lead.id, e.target.value)}
                        style={{ background:"#1a2235", border:"1px solid #1e293b", borderRadius:6, color:"#94a3b8", padding:"5px 10px", fontSize:12, width:150 }} />
                    ) : (
                      lead.notes && <span style={{ fontSize:12, color:"#475569", maxWidth:180, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{lead.notes}</span>
                    )}
                    {isAdmin && (
                      <button onClick={() => deleteLead(lead.id)} style={{ background:"transparent", border:"none", color:"#475569", cursor:"pointer", fontSize:20, lineHeight:1, padding:"0 4px" }}>×</button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* SEARCH TAB */}
        {tab === "search" && (
          <div>
            <div style={{ marginBottom:20 }}>
              <div style={{ fontSize:20, fontWeight:700, fontFamily:"'Space Grotesk',sans-serif", marginBottom:4 }}>Today is {dayName} 🎯</div>
              <div style={{ fontSize:13, color:"#64748b" }}>LinkedIn search strategy for today + full weekly plan</div>
            </div>
            <div style={{ background:"linear-gradient(135deg,#1e1b4b,#0f172a)", border:"1px solid #3730a3", borderRadius:14, padding:24, marginBottom:24 }}>
              <div style={{ fontSize:11, color:"#818cf8", fontWeight:600, letterSpacing:1, marginBottom:8 }}>TODAY'S TARGET</div>
              <div style={{ fontSize:22, fontWeight:700, fontFamily:"'Space Grotesk',sans-serif", marginBottom:10 }}>{todaySearch.title}</div>
              <div style={{ background:"#0f172a", border:"1px solid #1e293b", borderRadius:8, padding:"10px 14px", fontFamily:"monospace", fontSize:13, color:"#a5b4fc", marginBottom:14 }}>{todaySearch.query}</div>
              <div style={{ display:"flex", gap:8 }}><span style={{ fontSize:16 }}>💡</span><span style={{ fontSize:13, color:"#94a3b8" }}>{todaySearch.tip}</span></div>
            </div>
            <div style={{ background:"#111827", border:"1px solid #1e293b", borderRadius:12, padding:20, marginBottom:24 }}>
              <div style={{ fontSize:14, fontWeight:700, marginBottom:14, color:"#f1f5f9" }}>Find 30 profiles in 10 mins</div>
              {[["1","Go to LinkedIn → Search bar → type the job title (e.g. 'Founder')"],["2","Click 'People' tab → then 'All Filters'"],["3","Under Title: add Founder, Co-Founder, CEO, Owner"],["4","Under Location: add India (or specific city)"],["5","Under Company Size: select 1-10 or 11-50 for startup founders"],["6","Hit Show Results → scroll and pick profiles matching BrandKaro's ICP"],["7","Add each profile in the Tracker tab before sending request"]].map(([n,step]) => (
                <div key={n} style={{ display:"flex", gap:12, marginBottom:10, alignItems:"flex-start" }}>
                  <div style={{ width:24, height:24, borderRadius:"50%", background:"#6366f1", display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:700, flexShrink:0 }}>{n}</div>
                  <div style={{ fontSize:13, color:"#cbd5e1", paddingTop:3 }}>{step}</div>
                </div>
              ))}
            </div>
            <div style={{ fontSize:15, fontWeight:700, marginBottom:12, fontFamily:"'Space Grotesk',sans-serif" }}>Full Weekly Plan</div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:10 }}>
              {DAILY_SEARCHES.map(d => (
                <div key={d.day} style={{ background:d.day===dayName?"#1e1b4b":"#111827", border:`1px solid ${d.day===dayName?"#3730a3":"#1e293b"}`, borderRadius:10, padding:14 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:6 }}>
                    <div style={{ fontSize:12, fontWeight:700, color:d.day===dayName?"#818cf8":"#64748b" }}>{d.day.toUpperCase()}</div>
                    {d.day===dayName && <span style={{ fontSize:10, background:"#6366f1", color:"#fff", padding:"2px 8px", borderRadius:10 }}>TODAY</span>}
                  </div>
                  <div style={{ fontSize:13, fontWeight:600, color:"#e2e8f0", marginBottom:4 }}>{d.title}</div>
                  <div style={{ fontSize:11, color:"#64748b" }}>{d.tip}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STATS TAB */}
        {tab === "stats" && (
          <div>
            <div style={{ fontSize:20, fontWeight:700, fontFamily:"'Space Grotesk',sans-serif", marginBottom:20 }}>Outreach Stats</div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))", gap:12, marginBottom:24 }}>
              {[["Total Leads",leads.length,"#6366f1"],["Requests Sent",totalSent,"#3b82f6"],["Accepted",totalAccepted,"#10b981"],["Accept Rate",`${acceptRate}%`,"#f59e0b"],["Converted",totalConverted,"#8b5cf6"]].map(([label,value,color]) => (
                <div key={label} style={{ background:"#111827", border:"1px solid #1e293b", borderRadius:12, padding:18, textAlign:"center" }}>
                  <div style={{ fontSize:32, fontWeight:700, fontFamily:"'Space Grotesk',sans-serif", color }}>{value}</div>
                  <div style={{ fontSize:12, color:"#64748b", marginTop:4 }}>{label}</div>
                </div>
              ))}
            </div>
            <div style={{ background:"#111827", border:"1px solid #1e293b", borderRadius:12, padding:20 }}>
              <div style={{ fontSize:14, fontWeight:700, marginBottom:16 }}>By Industry</div>
              {INDUSTRIES.map(ind => {
                const count = leads.filter(l=>l.industry===ind).length;
                const accepted = leads.filter(l=>l.industry===ind&&["Accepted","Messaged","Replied","Converted"].includes(l.status)).length;
                if(count===0) return null;
                return (
                  <div key={ind} style={{ marginBottom:12 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, marginBottom:4 }}>
                      <span style={{ color:"#cbd5e1" }}>{ind}</span>
                      <span style={{ color:"#64748b" }}>{accepted}/{count} accepted</span>
                    </div>
                    <div style={{ background:"#1e293b", borderRadius:6, height:6 }}>
                      <div style={{ height:"100%", background:"#6366f1", borderRadius:6, width:`${count>0?(accepted/count)*100:0}%` }} />
                    </div>
                  </div>
                );
              })}
              {leads.length===0 && <div style={{ color:"#475569", fontSize:13, textAlign:"center", padding:"20px 0" }}>No leads yet — add some in the Tracker tab!</div>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}