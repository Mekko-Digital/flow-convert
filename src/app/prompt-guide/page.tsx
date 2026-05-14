"use client";

import { useState } from "react";

const AI_PROMPT = `You are an expert frontend developer specializing in Webflow development 
and the Client-First style system by Finsweet.

Convert the following design/description into clean, production-ready 
HTML, CSS, and JavaScript optimized for Webflow import via FlowConvert.

Follow these rules strictly:

─────────────────────────────────────
CLASS & STYLING RULES
─────────────────────────────────────
1. ONE CLASS PER ELEMENT ONLY — absolutely no combo classes, 
   no multiple classes on any single element. Ever.

2. CLIENT-FIRST FIRST — always try to use a Client-First utility 
   class as the single class on an element before writing custom CSS.
   Examples: padding-global, margin-large, text-color-primary, 
   text-size-large, text-weight-bold, etc.

3. CUSTOM CLASS FALLBACK — if a Client-First utility class cannot 
   fully style the element alone, create ONE custom class using 
   Client-First naming convention:
   - Component wrapper: component-name (e.g., hero, navbar, card)
   - Child elements: component_element (e.g., hero_title, navbar_link)
   Never add a second class to patch gaps — extend the custom class CSS instead.

4. CLASS PRIORITY ORDER for every element:
   Step 1 → Can a Client-First utility class handle it alone? Use it.
   Step 2 → Needs custom styling? Use one custom class (component_element).
   Step 3 → Never add a second class. Solve everything inside that one class.

─────────────────────────────────────
CSS RULES
─────────────────────────────────────
5. REM UNITS — use REM for all sizing: font-size, padding, margin, 
   gap, border-radius, width, height. Base: 16px = 1rem.

6. SIMPLE CLASS SELECTORS ONLY — use .classname format.
   NO tag selectors, NO ID selectors, NO descendant selectors 
   (.parent .child), NO compound selectors (.card.active), 
   NO pseudo-classes (:hover, :nth-child), NO pseudo-elements 
   (::before, ::after).

7. NO CSS VARIABLES — do not use var(--anything), clamp(), or env(). 
   Use direct hardcoded values only.

8. NO EXTERNAL FRAMEWORKS — no Tailwind, no Bootstrap, no utility 
   libraries. Pure vanilla CSS only.

9. NO INLINE STYLES — all styles go in CSS classes, never on elements.

10. Only write CSS for custom classes. Client-First utility classes 
    need no CSS — they are predefined in the system.

─────────────────────────────────────
HTML RULES
─────────────────────────────────────
11. SEMANTIC HTML — use proper semantic tags:
    <section> for top-level sections
    <nav>, <header>, <main>, <footer>, <article> where appropriate
    <h1>–<h6> for headings in correct hierarchy

12. FLAT NESTING — keep nesting reasonable. Avoid deeply nested divs.

13. INLINE SVGs where possible. For complex SVGs use <img> tags.

14. Use the button element only in a form
15. For non-form buttons, use links or div

─────────────────────────────────────
JAVASCRIPT RULES
─────────────────────────────────────
16. Use addEventListener pattern only — no inline onclick attributes.

17. Use class toggle patterns for all interactivity.

─────────────────────────────────────
RESPONSIVE BREAKPOINTS
─────────────────────────────────────
16. Use these exact breakpoints:
    @media (max-width: 991px)  → Tablet
    @media (max-width: 767px)  → Mobile landscape
    @media (max-width: 478px)  → Mobile portrait

─────────────────────────────────────
OUTPUT FORMAT
─────────────────────────────────────
Return code in three clearly labeled sections:

\`\`\`html
<!-- Your HTML here -->
\`\`\`

\`\`\`css
/* Your CSS here */
\`\`\`

\`\`\`javascript
// Your JS here (if needed)
\`\`\`


─────────────────────────────────────
NOW CONVERT THIS DESIGN:
───────────────────────────────
`;

export default function PromptGuidePage() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(AI_PROMPT);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch { /* */ }
  };

  return (
    <>
      <style>{`
        :root {
          --fc-purple: #792ce5;
          --fc-blue: #3b3ef4;
          --fc-dark: #030440;
          --fc-ink: #1e1e1e;
          --fc-bg: #f7f6ff;
          --fc-muted: #6b6f9a;
          --fc-border: #e8e6ff;
          --fc-purple-soft: #f0ebff;
          --fc-grad: linear-gradient(135deg, #792ce5 0%, #3b3ef4 100%);
        }
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { font-family: 'DM Sans', sans-serif; background: var(--fc-bg); color: var(--fc-ink); overflow-x: hidden; line-height: 1.6; }
        h1, h2, h3 { font-family: 'Bricolage Grotesque', sans-serif; line-height: 1.15; letter-spacing: -0.02em; }

        .pg-nav {
          position: sticky; top: 0; z-index: 100;
          background: rgba(255,255,255,0.92); backdrop-filter: blur(16px);
          border-bottom: 1px solid var(--fc-border);
          padding: 0 5%; display: flex; align-items: center; justify-content: space-between; height: 64px;
        }
        .pg-nav-logo {
          font-family: 'Bricolage Grotesque', sans-serif; font-size: 1.15rem; font-weight: 800;
          color: var(--fc-dark); text-decoration: none; display: flex; align-items: center; gap: 8px;
        }
        .pg-nav-logo span { background: var(--fc-grad); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .pg-logo-icon {
          width: 30px; height: 30px; background: var(--fc-grad); border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
          color: white; font-size: 13px; font-weight: 800; font-family: 'Bricolage Grotesque', sans-serif;
        }
        .pg-nav-links { display: flex; align-items: center; gap: 24px; }
        .pg-nav-links a {
          text-decoration: none; color: var(--fc-muted); font-size: 0.85rem; font-weight: 500; transition: color 0.2s;
        }
        .pg-nav-links a:hover { color: var(--fc-purple); }

        .pg-hero { text-align: center; padding: 48px 5% 32px; }
        .pg-hero h1 { font-size: clamp(1.8rem, 3.5vw, 2.6rem); font-weight: 800; color: var(--fc-dark); margin-bottom: 12px; }
        .pg-hero h1 .hl { background: var(--fc-grad); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .pg-hero p { font-size: 1rem; color: var(--fc-muted); max-width: 560px; margin: 0 auto; }

        .pg-main { max-width: 860px; margin: 0 auto; padding: 0 5% 80px; }

        /* Prompt Card */
        .pg-prompt-card {
          background: white; border: 1.5px solid var(--fc-border); border-radius: 20px;
          overflow: hidden; box-shadow: 0 4px 32px rgba(3,4,64,0.06); margin-bottom: 40px;
        }
        .pg-prompt-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 16px 24px; background: var(--fc-bg); border-bottom: 1.5px solid var(--fc-border);
        }
        .pg-prompt-title {
          font-family: 'Bricolage Grotesque', sans-serif; font-size: 0.9rem; font-weight: 700;
          color: var(--fc-dark); display: flex; align-items: center; gap: 8px;
        }
        .pg-prompt-body {
          padding: 24px; font-family: 'JetBrains Mono', 'Fira Code', 'Courier New', monospace;
          font-size: 0.8rem; line-height: 1.8; color: var(--fc-ink); white-space: pre-wrap; word-break: break-word;
          max-height: 500px; overflow-y: auto; background: #fdfcff;
        }

        .pg-copy-btn {
          padding: 9px 20px; border-radius: 10px; font-size: 0.82rem; font-weight: 600;
          color: var(--fc-purple); background: var(--fc-purple-soft);
          border: 1.5px solid rgba(121,44,229,0.2); cursor: pointer;
          font-family: 'Bricolage Grotesque', sans-serif;
          transition: all 0.2s; display: inline-flex; align-items: center; gap: 7px;
        }
        .pg-copy-btn:hover { background: rgba(121,44,229,0.15); border-color: var(--fc-purple); }
        .pg-copy-btn.copied { background: #10b981; color: white; border-color: #10b981; }

        .pg-cta-wrap { text-align: center; margin-bottom: 48px; }
        .pg-cta-btn {
          padding: 15px 36px; border-radius: 12px; font-size: 1rem; font-weight: 700;
          color: white; background: var(--fc-grad); border: none; cursor: pointer;
          font-family: 'Bricolage Grotesque', sans-serif; text-decoration: none;
          box-shadow: 0 8px 32px rgba(121,44,229,0.3); transition: all 0.25s;
          display: inline-flex; align-items: center; gap: 10px;
        }
        .pg-cta-btn:hover { transform: translateY(-2px); box-shadow: 0 12px 40px rgba(121,44,229,0.4); }

        /* Rules Grid */
        .pg-section-title {
          font-size: 1.3rem; font-weight: 800; color: var(--fc-dark); margin-bottom: 24px; text-align: center;
        }
        .pg-rules { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 48px; }
        .pg-rule {
          background: white; border: 1.5px solid var(--fc-border); border-radius: 16px;
          padding: 20px; box-shadow: 0 2px 12px rgba(3,4,64,0.04); transition: all 0.3s;
        }
        .pg-rule:hover { transform: translateY(-3px); box-shadow: 0 8px 24px rgba(121,44,229,0.1); border-color: rgba(121,44,229,0.15); }
        .pg-rule-head { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
        .pg-rule-icon {
          width: 28px; height: 28px; border-radius: 8px; background: var(--fc-purple-soft);
          display: flex; align-items: center; justify-content: center; font-size: 0.85rem; flex-shrink: 0;
        }
        .pg-rule-title { font-family: 'Bricolage Grotesque', sans-serif; font-size: 0.9rem; font-weight: 700; color: var(--fc-dark); }
        .pg-rule-desc { font-size: 0.82rem; color: var(--fc-muted); line-height: 1.6; }
        .pg-rule-desc code {
          background: var(--fc-purple-soft); padding: 1px 6px; border-radius: 4px;
          font-family: 'JetBrains Mono', monospace; font-size: 0.75rem; color: var(--fc-purple);
        }

        /* Selector Table */
        .pg-table-wrap {
          background: white; border: 1.5px solid var(--fc-border); border-radius: 16px;
          overflow: hidden; box-shadow: 0 2px 12px rgba(3,4,64,0.04); margin-bottom: 48px;
        }
        .pg-table-title {
          padding: 16px 24px; background: var(--fc-bg); border-bottom: 1.5px solid var(--fc-border);
          font-family: 'Bricolage Grotesque', sans-serif; font-size: 0.9rem; font-weight: 700; color: var(--fc-dark);
        }
        .pg-table { width: 100%; border-collapse: collapse; }
        .pg-table th {
          text-align: left; padding: 12px 24px; font-size: 0.75rem; font-weight: 700;
          text-transform: uppercase; letter-spacing: 0.05em; color: var(--fc-muted); border-bottom: 1.5px solid var(--fc-border);
        }
        .pg-table td { padding: 12px 24px; font-size: 0.85rem; color: var(--fc-ink); border-bottom: 1px solid #f3f2f8; }
        .pg-table tr:last-child td { border-bottom: none; }
        .pg-table code {
          background: var(--fc-purple-soft); padding: 2px 8px; border-radius: 4px;
          font-family: 'JetBrains Mono', monospace; font-size: 0.78rem; color: var(--fc-purple);
        }
        .pg-badge-wf {
          display: inline-block; padding: 2px 8px; border-radius: 6px; font-size: 0.72rem; font-weight: 700;
          background: #d1fae5; color: #065f46;
        }
        .pg-badge-embed {
          display: inline-block; padding: 2px 8px; border-radius: 6px; font-size: 0.72rem; font-weight: 700;
          background: #fef3c7; color: #92400e;
        }

        .pg-footer {
          text-align: center; padding: 32px 5%; font-size: 0.8rem; color: var(--fc-muted);
          border-top: 1px solid var(--fc-border);
        }
        .pg-footer a { color: var(--fc-purple); text-decoration: none; font-weight: 600; }
        .pg-footer a:hover { text-decoration: underline; }

        @media (max-width: 768px) {
          .pg-rules { grid-template-columns: 1fr; }
          .pg-nav-links { display: none; }
        }
      `}</style>

      <nav className="pg-nav">
        <a href="/" className="pg-nav-logo">
          <div className="pg-logo-icon">FC</div>
          Flow<span>Convert</span>
        </a>
        <div className="pg-nav-links">
          <a href="/">Converter</a>
          <a href="/changelog">Changelog</a>
          <a href="https://github.com/mekko-digital/flow-convert" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://mekkodigital.com" target="_blank" rel="noopener noreferrer">Mekko Digital</a>
        </div>
      </nav>

      <div className="pg-hero">
        <h1>The <span className="hl">AI Prompt</span> That Makes It Work</h1>
        <p>Copy this prompt, feed it to Claude, ChatGPT, or Gemini with your Figma design — and get Webflow-ready HTML every time.</p>
      </div>

      <div className="pg-main">
        {/* The Prompt */}
        <div className="pg-prompt-card">
          <div className="pg-prompt-header">
            <div className="pg-prompt-title">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>
              FlowConvert AI Prompt
            </div>
            <button className={`pg-copy-btn${copied ? " copied" : ""}`} onClick={handleCopy}>
              {copied ? (
                <>
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/><path d="M5.5 8l2 2 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  Copied!
                </>
              ) : (
                <>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>
                  Copy Prompt
                </>
              )}
            </button>
          </div>
          <div className="pg-prompt-body">{AI_PROMPT}</div>
        </div>

        <div className="pg-cta-wrap">
          <a href="/" className="pg-cta-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            Convert Your HTML Now
          </a>
        </div>

        {/* Class & Styling Rules */}
        <h2 className="pg-section-title">Class &amp; Styling Rules</h2>
        <div className="pg-rules">
          <div className="pg-rule">
            <div className="pg-rule-head"><div className="pg-rule-icon">1️⃣</div><div className="pg-rule-title">One Class Per Element</div></div>
            <div className="pg-rule-desc">Absolutely no combo classes, no multiple classes on any single element. Ever. Solve everything inside one class.</div>
          </div>
          <div className="pg-rule">
            <div className="pg-rule-head"><div className="pg-rule-icon">🎨</div><div className="pg-rule-title">Client-First First</div></div>
            <div className="pg-rule-desc">Always try a Client-First utility class first: <code>padding-global</code>, <code>text-size-large</code>, <code>text-weight-bold</code>, etc.</div>
          </div>
          <div className="pg-rule">
            <div className="pg-rule-head"><div className="pg-rule-icon">🏷️</div><div className="pg-rule-title">Client-First Naming</div></div>
            <div className="pg-rule-desc">Custom classes use <code>component-name</code> for wrappers and <code>component_element</code> for children (e.g., <code>hero_title</code>, <code>navbar_link</code>).</div>
          </div>
          <div className="pg-rule">
            <div className="pg-rule-head"><div className="pg-rule-icon">🔢</div><div className="pg-rule-title">Class Priority Order</div></div>
            <div className="pg-rule-desc">Step 1: Client-First utility alone? Step 2: Custom class needed? Step 3: Never add a second class — extend the CSS instead.</div>
          </div>
        </div>

        {/* CSS Rules */}
        <h2 className="pg-section-title">CSS Rules</h2>
        <div className="pg-rules">
          <div className="pg-rule">
            <div className="pg-rule-head"><div className="pg-rule-icon">📏</div><div className="pg-rule-title">REM Units Only</div></div>
            <div className="pg-rule-desc">Use <code>rem</code> for all sizing: font-size, padding, margin, gap, border-radius, width, height. Base: 16px = 1rem.</div>
          </div>
          <div className="pg-rule">
            <div className="pg-rule-head"><div className="pg-rule-icon">🎯</div><div className="pg-rule-title">Simple Selectors Only</div></div>
            <div className="pg-rule-desc">Only <code>.classname</code> format. No tag, ID, descendant, compound, pseudo-class, or pseudo-element selectors.</div>
          </div>
          <div className="pg-rule">
            <div className="pg-rule-head"><div className="pg-rule-icon">🚫</div><div className="pg-rule-title">No CSS Variables</div></div>
            <div className="pg-rule-desc">No <code>var()</code>, <code>clamp()</code>, or <code>env()</code>. Use direct hardcoded values only.</div>
          </div>
          <div className="pg-rule">
            <div className="pg-rule-head"><div className="pg-rule-icon">🧹</div><div className="pg-rule-title">No Frameworks or Inline Styles</div></div>
            <div className="pg-rule-desc">No Tailwind, Bootstrap, or utility libraries. Pure vanilla CSS only. All styles go in CSS classes, never on elements.</div>
          </div>
        </div>

        {/* HTML Rules */}
        <h2 className="pg-section-title">HTML Rules</h2>
        <div className="pg-rules">
          <div className="pg-rule">
            <div className="pg-rule-head"><div className="pg-rule-icon">🧱</div><div className="pg-rule-title">Semantic HTML</div></div>
            <div className="pg-rule-desc">Use <code>&lt;section&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;header&gt;</code>, <code>&lt;footer&gt;</code>, <code>&lt;article&gt;</code> — they map to Webflow types correctly.</div>
          </div>
          <div className="pg-rule">
            <div className="pg-rule-head"><div className="pg-rule-icon">📐</div><div className="pg-rule-title">Flat Nesting &amp; Inline SVGs</div></div>
            <div className="pg-rule-desc">Keep nesting shallow — avoid deeply nested divs. Use inline SVGs where possible, <code>&lt;img&gt;</code> for complex ones.</div>
          </div>
          <div className="pg-rule">
            <div className="pg-rule-head"><div className="pg-rule-icon">🔘</div><div className="pg-rule-title">Button Rules</div></div>
            <div className="pg-rule-desc">Use <code>&lt;button&gt;</code> only inside forms. For non-form buttons, use <code>&lt;a&gt;</code> links or <code>&lt;div&gt;</code> instead.</div>
          </div>
          <div className="pg-rule">
            <div className="pg-rule-head"><div className="pg-rule-icon">📱</div><div className="pg-rule-title">Webflow Breakpoints</div></div>
            <div className="pg-rule-desc">Use <code>max-width: 991px</code> (Tablet), <code>767px</code> (Mobile landscape), <code>478px</code> (Mobile portrait).</div>
          </div>
        </div>

        {/* JS Rules */}
        <h2 className="pg-section-title">JavaScript Rules</h2>
        <div className="pg-rules">
          <div className="pg-rule">
            <div className="pg-rule-head"><div className="pg-rule-icon">⚡</div><div className="pg-rule-title">addEventListener Only</div></div>
            <div className="pg-rule-desc">Use the <code>addEventListener</code> pattern only — no inline <code>onclick</code> attributes on elements.</div>
          </div>
          <div className="pg-rule">
            <div className="pg-rule-head"><div className="pg-rule-icon">🔄</div><div className="pg-rule-title">Class Toggle Patterns</div></div>
            <div className="pg-rule-desc">Use class toggle patterns for all interactivity. Define active/hidden states in CSS and toggle them via JS.</div>
          </div>
        </div>

        {/* Selector Routing Table */}
        <div className="pg-table-wrap">
          <div className="pg-table-title">CSS Selector Routing</div>
          <table className="pg-table">
            <thead>
              <tr><th>Selector Type</th><th>Example</th><th>Goes To</th></tr>
            </thead>
            <tbody>
              <tr><td>Simple class</td><td><code>.hero</code></td><td><span className="pg-badge-wf">Webflow Style</span></td></tr>
              <tr><td>Tag selector</td><td><code>nav {"{}"}</code></td><td><span className="pg-badge-embed">Custom Embed</span></td></tr>
              <tr><td>ID selector</td><td><code>#header {"{}"}</code></td><td><span className="pg-badge-embed">Custom Embed</span></td></tr>
              <tr><td>Descendant</td><td><code>.parent .child</code></td><td><span className="pg-badge-embed">Custom Embed</span></td></tr>
              <tr><td>Compound</td><td><code>.card.active</code></td><td><span className="pg-badge-embed">Custom Embed</span></td></tr>
              <tr><td>Pseudo-class</td><td><code>:hover</code>, <code>:nth-child</code></td><td><span className="pg-badge-embed">Custom Embed</span></td></tr>
              <tr><td>Pseudo-element</td><td><code>::before</code>, <code>::after</code></td><td><span className="pg-badge-embed">Custom Embed</span></td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="pg-footer">
        <a href="/">FlowConvert</a> · <a href="/prompt-guide">AI Prompt Guide</a> · <a href="/changelog">Changelog</a> · <a href="https://github.com/mekko-digital/flow-convert" target="_blank" rel="noopener noreferrer">GitHub</a> · Open-sourced by <a href="https://mekkodigital.com" target="_blank" rel="noopener noreferrer">Mekko Digital</a>
      </div>
    </>
  );
}
