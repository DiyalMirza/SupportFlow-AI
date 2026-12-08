import React, { useMemo, useState } from "react";
import {
  Activity, ArrowUpRight, Bot, Boxes, CheckCircle2, ChevronRight,
  CircleHelp, Database, Github, GitBranch, Mail, Menu, MessageCircle,
  Network, Package, Search, Send, ShieldCheck, Sparkles, Ticket,
  Workflow, X, Zap
} from "lucide-react";

const navItems = [
  ["Overview", "overview"],
  ["Try the AI", "chat"],
  ["How it works", "architecture"],
  ["Test scenarios", "tests"]
];

const demoReplies = [
  {
    match: ["order", "track", "status"],
    text: "I can help check an order. In this showcase, order #1 is a sample record with status **SHIPPED** and tracking number **TS-DEMO-1001**. In the full workflow, the agent retrieves this from PostgreSQL."
  },
  {
    match: ["late", "arrived", "missing", "shipping", "not received"],
    text: "I'm sorry your order hasn't arrived. The workflow checks for an existing ticket before creating another one, identifies the Shipping department, looks up its contact address, and sends an escalation email. This is a simulated showcase response; no real email is sent."
  },
  {
    match: ["refund", "money", "payment"],
    text: "For a refund request, the AI classifies the complaint and routes it to the appropriate department. The live workflow can look up the relevant department email and create or reuse a support ticket."
  },
  {
    match: ["hello", "hi", "hey"],
    text: "Hello! Welcome to the SupportFlow AI demo. You can ask about a sample order, a delayed shipment, or a refund."
  }
];

function getDemoReply(input) {
  const lower = input.toLowerCase();
  const found = demoReplies.find(item => item.match.some(word => lower.includes(word)));
  return found?.text || "Thanks for your message. In the live project, the AI agent classifies the request, checks the knowledge base and PostgreSQL records, and decides whether a support ticket or human escalation is needed. This showcase is currently running in safe demo mode.";
}

function App() {
  const [active, setActive] = useState("overview");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Hi! I'm the SupportFlow AI demo assistant. Try asking: “Where is order 1?” or “My order has not arrived.”" }
  ]);
  const [sending, setSending] = useState(false);

  const webhook = import.meta.env.VITE_N8N_CHAT_WEBHOOK_URL;
  const mode = webhook ? "Webhook configured" : "Demo mode";

  const scrollTo = (id) => {
    setActive(id);
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  async function sendMessage(e) {
    e.preventDefault();
    const text = message.trim();
    if (!text || sending) return;
    setMessages(prev => [...prev, { role: "user", text }]);
    setMessage("");
    setSending(true);

    try {
      if (webhook) {
        const sessionId = sessionStorage.getItem("supportflow-session") || crypto.randomUUID();
        sessionStorage.setItem("supportflow-session", sessionId);
        const response = await fetch(webhook, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ chatInput: text, sessionId })
        });
        if (!response.ok) throw new Error(`Webhook returned ${response.status}`);
        const data = await response.json();
        const answer = data.output || data.text || data.response || data.message ||
          data.data?.output || "The workflow responded, but its response format needs mapping in the frontend.";
        setMessages(prev => [...prev, { role: "assistant", text: String(answer) }]);
      } else {
        await new Promise(resolve => setTimeout(resolve, 650));
        setMessages(prev => [...prev, { role: "assistant", text: getDemoReply(text) }]);
      }
    } catch (err) {
      setMessages(prev => [...prev, { role: "assistant", text: "I couldn't reach the live workflow. The webhook may be unavailable or its response format may need adjustment. Please try again later." }]);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#overview" onClick={() => scrollTo("overview")}>
          <span className="brand-mark"><Bot size={21}/></span>
          <span>SupportFlow<span className="brand-ai"> AI</span></span>
        </a>
        <nav className="desktop-nav">
          {navItems.map(([label, id]) => <button key={id} className={active === id ? "nav-link active" : "nav-link"} onClick={() => scrollTo(id)}>{label}</button>)}
        </nav>
        <div className="top-actions">
          <span className="status-pill"><span className="status-dot"/>{mode}</span>
          <a className="github-link" href="https://github.com/" target="_blank" rel="noreferrer"><Github size={16}/> GitHub <ArrowUpRight size={14}/></a>
          <button className="mobile-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>

      {mobileOpen && <div className="mobile-nav">{navItems.map(([label,id]) => <button key={id} onClick={() => scrollTo(id)}>{label}</button>)}</div>}

      <main>
        <section className="hero section-wrap" id="overview">
          <div className="hero-copy">
            <div className="eyebrow"><Sparkles size={14}/> AI-POWERED CUSTOMER SUPPORT AUTOMATION</div>
            <h1>Customer support,<br/><span>on autopilot.</span></h1>
            <p className="hero-lead">An AI agent that understands customer requests, retrieves order information, prevents duplicate tickets, and routes issues to the right support team.</p>
            <div className="hero-buttons">
              <button className="button-primary" onClick={() => scrollTo("chat")}>Explore the demo <ChevronRight size={17}/></button>
              <button className="button-secondary" onClick={() => scrollTo("architecture")}>See how it works</button>
            </div>
            <div className="hero-meta"><span><CheckCircle2 size={15}/> End-to-end workflow tested</span><span><ShieldCheck size={15}/> Safe sample data</span></div>
          </div>
          <div className="hero-visual">
            <div className="visual-glow"/>
            <div className="dashboard-card">
              <div className="dash-head"><div><span className="tiny-label">WORKFLOW OVERVIEW</span><h3>Support operations</h3></div><span className="live-tag"><i/> DEMO</span></div>
              <div className="metric-grid">
                <div className="metric"><span>Order lookup</span><strong>Ready</strong><small><CheckCircle2 size={13}/> PostgreSQL</small></div>
                <div className="metric"><span>Ticket handling</span><strong>Ready</strong><small><CheckCircle2 size={13}/> Duplicate check</small></div>
                <div className="metric"><span>Department routing</span><strong>Ready</strong><small><CheckCircle2 size={13}/> Dynamic lookup</small></div>
                <div className="metric"><span>Email escalation</span><strong>Ready</strong><small><CheckCircle2 size={13}/> SMTP</small></div>
              </div>
              <div className="activity-head"><span>RECENT AUTOMATION</span><span>Sample activity</span></div>
              <div className="activity-row"><span className="activity-icon purple"><MessageCircle size={15}/></span><div><b>Customer message received</b><small>“My order hasn't arrived”</small></div><CheckCircle2 className="activity-check" size={16}/></div>
              <div className="activity-row"><span className="activity-icon blue"><Ticket size={15}/></span><div><b>Existing ticket identified</b><small>Ticket #18 reused</small></div><CheckCircle2 className="activity-check" size={16}/></div>
              <div className="activity-row"><span className="activity-icon green"><Mail size={15}/></span><div><b>Shipping team escalation</b><small>Department routing workflow</small></div><CheckCircle2 className="activity-check" size={16}/></div>
            </div>
            <div className="floating-chip"><Zap size={15}/> n8n automation</div>
          </div>
        </section>

        <section className="stats-strip section-wrap">
          <div><strong>AI</strong><span>Request understanding</span></div>
          <div><strong>SQL</strong><span>Order & ticket records</span></div>
          <div><strong>RAG</strong><span>Knowledge retrieval</span></div>
          <div><strong>SMTP</strong><span>Human escalation</span></div>
        </section>

        <section className="section-wrap content-section" id="chat">
          <div className="section-heading"><div className="eyebrow">INTERACTIVE PREVIEW</div><h2>Have a conversation.</h2><p>Try common customer questions and explore how the support assistant responds.</p></div>
          <div className="chat-layout">
            <div className="chat-info">
              <div className="chat-info-icon"><MessageCircle size={23}/></div>
              <h3>Try the customer experience</h3>
              <p>Ask about an order, report a delivery issue, or request a refund. The showcase uses sample responses until a live n8n webhook is connected.</p>
              <div className="suggestions-label">TRY AN EXAMPLE</div>
              {["Where is order 1?","My order has not arrived.","I want a refund."].map(q => <button className="suggestion" key={q} onClick={() => {setMessage(q);}}>{q}<ChevronRight size={15}/></button>)}
              <div className="privacy-note"><ShieldCheck size={15}/> Do not enter real personal or payment information.</div>
            </div>
            <div className="chat-window">
              <div className="chat-window-head"><div className="bot-avatar"><Bot size={19}/></div><div><b>SupportFlow Assistant</b><small><i/> Available for demo</small></div><span className="chat-demo-label">{mode}</span></div>
              <div className="chat-messages">
                {messages.map((m,i) => <div key={i} className={`message-row ${m.role}`}><div className="message-avatar">{m.role === "assistant" ? <Bot size={15}/> : "You"}</div><div className="message-bubble">{m.text.split("**").map((part,j) => j % 2 ? <strong key={j}>{part}</strong> : part)}</div></div>)}
                {sending && <div className="typing">Assistant is thinking<span>.</span><span>.</span><span>.</span></div>}
              </div>
              <form className="chat-input" onSubmit={sendMessage}><input value={message} onChange={e=>setMessage(e.target.value)} placeholder="Type a customer question..." aria-label="Message"/><button type="submit" disabled={!message.trim() || sending} aria-label="Send message"><Send size={17}/></button></form>
              <div className="chat-footnote">Showcase environment · Sample data only</div>
            </div>
          </div>
        </section>

        <section className="dark-section" id="architecture">
          <div className="section-wrap content-section">
            <div className="section-heading light"><div className="eyebrow">UNDER THE HOOD</div><h2>One request. A connected workflow.</h2><p>AI reasoning works with business data and automation tools to move a support request forward.</p></div>
            <div className="architecture">
              <div className="arch-node user-node"><MessageCircle/><b>Customer chat</b><small>Incoming message</small></div>
              <div className="arch-arrow">↓</div>
              <div className="arch-node main-node"><Bot/><b>n8n AI Agent</b><small>Understand · classify · decide</small></div>
              <div className="arch-arrow">↓</div>
              <div className="arch-branches">
                <div className="arch-node"><Database/><b>PostgreSQL</b><small>Orders & tickets</small></div>
                <div className="arch-node"><Search/><b>Vector store</b><small>Knowledge base</small></div>
                <div className="arch-node"><Workflow/><b>Automation tools</b><small>Ticket & routing logic</small></div>
              </div>
              <div className="arch-arrow">↓</div>
              <div className="arch-node email-node"><Mail/><b>Human escalation</b><small>Department email via SMTP</small></div>
            </div>
            <div className="stack-row"><span>BUILT WITH</span><b>n8n</b><b>PostgreSQL</b><b>Gemini</b><b>Vector Search</b><b>SMTP</b></div>
          </div>
        </section>

        <section className="section-wrap content-section" id="tests">
          <div className="section-heading"><div className="eyebrow">VALIDATION</div><h2>What has been tested.</h2><p>Key project capabilities verified during end-to-end testing.</p></div>
          <div className="test-grid">
            {[
              [Package,"Order lookup","Retrieve a sample customer's order details."],
              [Ticket,"Duplicate prevention","Find and reuse an existing support ticket."],
              [GitBranch,"Department routing","Identify the complaint team dynamically."],
              [Mail,"Email escalation","Send a notification to the correct department."],
              [Search,"Knowledge retrieval","Retrieve relevant information from the knowledge base."],
              [ShieldCheck,"Safe handling","Keep secrets and real customer records out of the public demo."]
            ].map(([Icon,title,desc]) => <div className="test-card" key={title}><div className="test-icon"><Icon size={19}/></div><div><h3>{title}</h3><p>{desc}</p><span><CheckCircle2 size={14}/> Verified in project testing</span></div></div>)}
          </div>
        </section>

        <section className="closing-cta section-wrap">
          <div><div className="eyebrow">EXPLORE THE PROJECT</div><h2>Automation that helps support teams move faster.</h2><p>A practical demonstration of AI, workflow automation, database integration, and human handoff.</p></div>
          <button className="button-primary" onClick={() => scrollTo("chat")}>Try the demo <ArrowUpRight size={17}/></button>
        </section>
      </main>
      <footer><a className="brand" href="#overview"><span className="brand-mark"><Bot size={18}/></span><span>SupportFlow<span className="brand-ai"> AI</span></span></a><span>Personal portfolio project · Not affiliated with n8n or Google</span><span>Built to demonstrate AI automation</span></footer>
    </div>
  );
}

export default App;
