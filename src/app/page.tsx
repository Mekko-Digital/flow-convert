"use client";

import { useState, useRef, useCallback } from "react";
import dynamic from "next/dynamic";
import { convertToWebflow, type ConvertResult } from "./converter";

const CodeMirror = dynamic(() => import("@uiw/react-codemirror"), { ssr: false });

// Lazy-load language extensions
const htmlLangPromise = () => import("@codemirror/lang-html").then((m) => m.html());
const cssLangPromise = () => import("@codemirror/lang-css").then((m) => m.css());
const jsLangPromise = () => import("@codemirror/lang-javascript").then((m) => m.javascript());

const HTML_PLACEHOLDER = `<!-- Paste your HTML here -->
<!-- Example: -->
<section class="hero">
  <div class="container">
    <h1 class="title">Hello World</h1>
    <p class="subtitle">This is a sample section</p>
    <a href="#" class="btn">Get Started</a>
  </div>
</section>`;

const CSS_PLACEHOLDER = `/* Paste your CSS here (optional) */
/* Example: */
.hero {
  padding: 120px 5%;
  text-align: center;
  background: #f7f6ff;
}
.title {
  font-size: 3rem;
  font-weight: 800;
  color: #030440;
}
.btn {
  display: inline-block;
  padding: 14px 28px;
  background: linear-gradient(135deg, #792ce5, #3b3ef4);
  color: white;
  border-radius: 12px;
  text-decoration: none;
}`;

const JS_PLACEHOLDER = `// Paste your JavaScript here (optional)
// Example:
// document.querySelector('.btn').addEventListener('click', () => {
//   alert('Hello from FlowConvert!');
// });`;

export default function FlowConvertPage() {
  const [html, setHtml] = useState("");
  const [css, setCss] = useState("");
  const [js, setJs] = useState("");
  const [activeTab, setActiveTab] = useState<"html" | "css" | "js">("html");
  const [result, setResult] = useState<ConvertResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [converting, setConverting] = useState(false);
  const [showLog, setShowLog] = useState(false);
  const [htmlExt, setHtmlExt] = useState<any[]>([]);
  const [cssExt, setCssExt] = useState<any[]>([]);
  const [jsExt, setJsExt] = useState<any[]>([]);
  const resultRef = useRef<HTMLDivElement>(null);

  // Load language extensions on mount
  useState(() => {
    htmlLangPromise().then((ext) => setHtmlExt([ext]));
    cssLangPromise().then((ext) => setCssExt([ext]));
    jsLangPromise().then((ext) => setJsExt([ext]));
  });

  const activeValue = activeTab === "html" ? html : activeTab === "css" ? css : js;

  // Copy plain text (for input code copy)
  const copyText = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); document.body.removeChild(ta); return true; }
      catch { document.body.removeChild(ta); return false; }
    }
  }, []);

  // Copy as application/json for Webflow paste (XscpData format)
  // Uses execCommand('copy') + clipboardData.setData which supports custom MIME types
  // (navigator.clipboard.write() blocks non-standard types like application/json in modern Chrome)
  const copyWebflowJson = useCallback(async (json: string) => {
    try {
      const listener = (e: ClipboardEvent) => {
        e.clipboardData!.setData("application/json", json);
        e.clipboardData!.setData("text/plain", json);
        e.preventDefault();
      };
      document.addEventListener("copy", listener);
      const ok = document.execCommand("copy");
      document.removeEventListener("copy", listener);
      if (ok) return true;
    } catch {
      // ignore
    }
    // Final fallback: plain text
    try {
      await navigator.clipboard.writeText(json);
      return true;
    } catch {
      return false;
    }
  }, []);

  const [inputCopied, setInputCopied] = useState(false);

  const handleCopyInput = useCallback(async () => {
    const val = activeTab === "html" ? html : activeTab === "css" ? css : js;
    if (!val.trim()) return;
    const ok = await copyText(val);
    if (ok) { setInputCopied(true); setTimeout(() => setInputCopied(false), 2000); }
  }, [activeTab, html, css, js, copyText]);

  const handleClearInput = useCallback(() => {
    if (activeTab === "html") setHtml("");
    else if (activeTab === "css") setCss("");
    else setJs("");
  }, [activeTab]);

  const handleClearAll = useCallback(() => {
    setHtml("");
    setCss("");
    setJs("");
    setResult(null);
  }, []);

  const handleConvert = useCallback(async () => {
    if (!html.trim() && !css.trim()) return;
    setConverting(true);
    setCopied(false);

    await new Promise((r) => setTimeout(r, 50));

    const res = convertToWebflow(html, css, js);
    setResult(res);
    setConverting(false);

    if (res.result && res.json) {
      const ok = await copyWebflowJson(res.json);
      if (ok) { setCopied(true); setTimeout(() => setCopied(false), 3000); }
    }

    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  }, [html, css, js, copyWebflowJson]);

  const handleCopyResult = useCallback(async () => {
    if (!result?.json) return;
    const ok = await copyWebflowJson(result.json);
    if (ok) { setCopied(true); setTimeout(() => setCopied(false), 3000); }
  }, [result, copyWebflowJson]);

  const lineCount = (s: string) => Math.max(s.split("\n").length, 1);

  return (
    <>
      <style>{`
        :root {
          --fc-purple: #792ce5;
          --fc-blue: #3b3ef4;
          --fc-dark: #030440;
          --fc-ink: #1e1e1e;
          --fc-white: #ffffff;
          --fc-bg: #f7f6ff;
          --fc-muted: #6b6f9a;
          --fc-border: #e8e6ff;
          --fc-purple-soft: #f0ebff;
          --fc-grad: linear-gradient(135deg, #792ce5 0%, #3b3ef4 100%);
        }
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { font-family: 'DM Sans', sans-serif; background: var(--fc-bg); color: var(--fc-ink); overflow-x: hidden; line-height: 1.6; }
        h1, h2, h3, h4, h5 { font-family: 'Bricolage Grotesque', sans-serif; line-height: 1.15; letter-spacing: -0.02em; }

        .fc-nav {
          position: sticky; top: 0; z-index: 100;
          background: rgba(255,255,255,0.92); backdrop-filter: blur(16px);
          border-bottom: 1px solid var(--fc-border);
          padding: 0 5%; display: flex; align-items: center; justify-content: space-between; height: 64px;
        }
        .fc-nav-logo {
          font-family: 'Bricolage Grotesque', sans-serif; font-size: 1.15rem; font-weight: 800;
          color: var(--fc-dark); text-decoration: none; display: flex; align-items: center; gap: 8px;
        }
        .fc-nav-logo span { background: var(--fc-grad); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .fc-logo-icon {
          width: 30px; height: 30px; background: var(--fc-grad); border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
          color: white; font-size: 13px; font-weight: 800; font-family: 'Bricolage Grotesque', sans-serif;
        }
        .fc-nav-links { display: flex; align-items: center; gap: 24px; }
        .fc-nav-links a {
          text-decoration: none; color: var(--fc-muted); font-size: 0.85rem; font-weight: 500; transition: color 0.2s;
        }
        .fc-nav-links a:hover { color: var(--fc-purple); }

        .fc-hero { text-align: center; padding: 48px 5% 32px; }
        .fc-hero h1 { font-size: clamp(1.8rem, 3.5vw, 2.6rem); font-weight: 800; color: var(--fc-dark); margin-bottom: 12px; }
        .fc-hero h1 .hl { background: var(--fc-grad); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .fc-hero p { font-size: 1rem; color: var(--fc-muted); max-width: 540px; margin: 0 auto; }

        .fc-main { max-width: 1100px; margin: 0 auto; padding: 0 5% 80px; }

        /* Editor */
        .fc-editor-wrap {
          background: white; border: 1.5px solid var(--fc-border); border-radius: 20px;
          overflow: hidden; box-shadow: 0 4px 32px rgba(3,4,64,0.06);
        }
        .fc-tabs {
          display: flex; align-items: center; gap: 0;
          border-bottom: 1.5px solid var(--fc-border); background: var(--fc-bg);
        }
        .fc-tab {
          padding: 14px 24px; font-size: 0.85rem; font-weight: 600; font-family: 'Bricolage Grotesque', sans-serif;
          color: var(--fc-muted); cursor: pointer; border: none; background: none;
          position: relative; transition: color 0.2s;
        }
        .fc-tab:hover { color: var(--fc-dark); }
        .fc-tab.active { color: var(--fc-purple); }
        .fc-tab.active::after {
          content: ''; position: absolute; bottom: -1.5px; left: 0; right: 0; height: 2px;
          background: var(--fc-grad);
        }
        .fc-tab-badge {
          display: inline-flex; align-items: center; justify-content: center;
          min-width: 18px; height: 18px; border-radius: 9px; font-size: 0.65rem; font-weight: 700;
          margin-left: 6px; padding: 0 5px;
        }
        .fc-tab.active .fc-tab-badge { background: var(--fc-purple-soft); color: var(--fc-purple); }
        .fc-tab:not(.active) .fc-tab-badge { background: #eee; color: #999; }

        .fc-tab-actions {
          margin-left: auto; padding-right: 12px; display: flex; align-items: center; gap: 6px;
        }
        .fc-line-count { font-size: 0.72rem; color: var(--fc-muted); font-family: monospace; }

        /* Editor toolbar below editor */
        .fc-editor-toolbar {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 16px; border-top: 1.5px solid var(--fc-border); background: var(--fc-bg);
        }
        .fc-toolbar-left { display: flex; align-items: center; gap: 8px; }
        .fc-toolbar-right { display: flex; align-items: center; gap: 8px; }
        .fc-toolbar-btn {
          padding: 6px 14px; border-radius: 8px; font-size: 0.78rem; font-weight: 600;
          border: 1.5px solid var(--fc-border); background: white; cursor: pointer;
          font-family: 'DM Sans', sans-serif; color: var(--fc-muted);
          transition: all 0.2s; display: inline-flex; align-items: center; gap: 6px;
        }
        .fc-toolbar-btn:hover { border-color: var(--fc-purple); color: var(--fc-purple); background: var(--fc-purple-soft); }
        .fc-toolbar-btn.danger:hover { border-color: #ef4444; color: #ef4444; background: #fef2f2; }
        .fc-toolbar-btn.copied { border-color: #10b981; color: #10b981; background: #d1fae5; }

        /* CodeMirror overrides */
        .fc-cm-wrap { min-height: 340px; }
        .fc-cm-wrap .cm-editor { min-height: 340px; }
        .fc-cm-wrap .cm-editor.cm-focused { outline: none; }
        .fc-cm-wrap .cm-scroller { font-family: 'JetBrains Mono', 'Fira Code', 'Courier New', monospace !important; font-size: 0.82rem !important; }
        .fc-cm-wrap .cm-gutters { background: #faf9ff; border-right: 1px solid var(--fc-border); }
        .fc-cm-wrap .cm-activeLineGutter { background: var(--fc-purple-soft); }
        .fc-cm-wrap .cm-activeLine { background: rgba(121,44,229,0.04); }
        .fc-cm-wrap .cm-selectionBackground { background: rgba(121,44,229,0.12) !important; }
        .fc-cm-wrap .cm-cursor { border-left-color: var(--fc-purple); }

        /* Convert Button */
        .fc-convert-wrap { display: flex; align-items: center; justify-content: center; padding: 28px 0; gap: 12px; flex-wrap: wrap; }
        .fc-convert-btn {
          padding: 15px 36px; border-radius: 12px; font-size: 1rem; font-weight: 700;
          color: white; background: var(--fc-grad); border: none; cursor: pointer;
          font-family: 'Bricolage Grotesque', sans-serif;
          box-shadow: 0 8px 32px rgba(121,44,229,0.3);
          transition: all 0.25s; display: inline-flex; align-items: center; gap: 10px;
        }
        .fc-convert-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 12px 40px rgba(121,44,229,0.4); }
        .fc-convert-btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
        .fc-convert-btn.converting { animation: fc-pulse 1s infinite; }
        @keyframes fc-pulse { 0%, 100% { box-shadow: 0 8px 32px rgba(121,44,229,0.3); } 50% { box-shadow: 0 8px 40px rgba(121,44,229,0.5); } }

        /* Results */
        .fc-results { opacity: 0; transform: translateY(20px); transition: opacity 0.5s ease, transform 0.5s ease; }
        .fc-results.visible { opacity: 1; transform: translateY(0); }

        /* Result copy bar */
        .fc-result-bar {
          display: flex; align-items: center; justify-content: space-between;
          padding: 16px 24px; margin-bottom: 20px;
          background: white; border: 1.5px solid var(--fc-border); border-radius: 16px;
          box-shadow: 0 2px 16px rgba(3,4,64,0.04);
        }
        .fc-result-bar-left {
          display: flex; align-items: center; gap: 10px;
          font-family: 'Bricolage Grotesque', sans-serif; font-size: 0.95rem; font-weight: 700; color: var(--fc-dark);
        }
        .fc-result-bar-check {
          width: 28px; height: 28px; border-radius: 50%; background: #d1fae5;
          display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        }
        .fc-result-copy-btn {
          padding: 10px 24px; border-radius: 10px; font-size: 0.88rem; font-weight: 700;
          color: white; background: var(--fc-grad); border: none; cursor: pointer;
          font-family: 'Bricolage Grotesque', sans-serif;
          box-shadow: 0 4px 16px rgba(121,44,229,0.25);
          transition: all 0.2s; display: inline-flex; align-items: center; gap: 8px;
        }
        .fc-result-copy-btn:hover { transform: translateY(-1px); box-shadow: 0 6px 24px rgba(121,44,229,0.35); }
        .fc-result-copy-btn.copied { background: #10b981; box-shadow: 0 4px 16px rgba(16,185,129,0.3); }

        .fc-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 24px; }
        .fc-stat {
          background: white; border: 1.5px solid var(--fc-border); border-radius: 16px;
          padding: 20px; text-align: center; box-shadow: 0 2px 16px rgba(3,4,64,0.04); transition: all 0.3s;
        }
        .fc-stat:hover { transform: translateY(-3px); box-shadow: 0 8px 24px rgba(121,44,229,0.1); }
        .fc-stat-val {
          font-family: 'Bricolage Grotesque', sans-serif; font-size: 1.6rem; font-weight: 800;
          background: var(--fc-grad); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }
        .fc-stat-label { font-size: 0.78rem; color: var(--fc-muted); font-weight: 500; margin-top: 4px; }

        .fc-copied-toast {
          display: inline-flex; align-items: center; gap: 8px;
          background: #10b981; color: white; padding: 10px 20px; border-radius: 10px;
          font-size: 0.85rem; font-weight: 600; font-family: 'Bricolage Grotesque', sans-serif;
          animation: fc-fadeIn 0.3s ease;
        }
        @keyframes fc-fadeIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }

        /* Log */
        .fc-log-wrap {
          background: white; border: 1.5px solid var(--fc-border); border-radius: 16px;
          overflow: hidden; box-shadow: 0 2px 16px rgba(3,4,64,0.04);
        }
        .fc-log-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 16px 20px; cursor: pointer; border-bottom: 1.5px solid var(--fc-border);
          background: var(--fc-bg); transition: background 0.2s;
        }
        .fc-log-header:hover { background: var(--fc-purple-soft); }
        .fc-log-title {
          font-family: 'Bricolage Grotesque', sans-serif; font-size: 0.9rem; font-weight: 700;
          color: var(--fc-dark); display: flex; align-items: center; gap: 8px;
        }
        .fc-log-toggle {
          width: 24px; height: 24px; border-radius: 50%; border: 1.5px solid var(--fc-border);
          display: flex; align-items: center; justify-content: center; font-size: 0.9rem;
          color: var(--fc-purple); transition: transform 0.2s; background: white;
        }
        .fc-log-toggle.open { transform: rotate(45deg); }
        .fc-log-body { max-height: 0; overflow: hidden; transition: max-height 0.3s ease; }
        .fc-log-body.open { max-height: 500px; overflow-y: auto; }
        .fc-log-entry {
          padding: 8px 20px; font-size: 0.8rem; font-family: monospace; border-bottom: 1px solid #f3f2f8;
          display: flex; align-items: center; gap: 8px;
        }
        .fc-log-entry:last-child { border-bottom: none; }
        .fc-log-dot { width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0; }
        .fc-log-dot.ok { background: #10b981; }
        .fc-log-dot.warn { background: #f59e0b; }
        .fc-log-dot.error { background: #ef4444; }
        .fc-log-msg { color: var(--fc-muted); }

        .fc-error {
          background: #fef2f2; border: 1.5px solid #fecaca; border-radius: 16px;
          padding: 20px 24px; color: #991b1b; font-size: 0.9rem; margin-bottom: 24px;
          display: flex; align-items: center; gap: 10px;
        }

        .fc-instructions { margin-top: 48px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
        .fc-instr-card {
          background: white; border: 1.5px solid var(--fc-border); border-radius: 16px;
          padding: 24px; box-shadow: 0 2px 12px rgba(3,4,64,0.04); transition: all 0.3s;
        }
        .fc-instr-card:hover { transform: translateY(-3px); box-shadow: 0 8px 24px rgba(121,44,229,0.1); }
        .fc-instr-num {
          width: 32px; height: 32px; border-radius: 50%; background: var(--fc-grad);
          color: white; display: flex; align-items: center; justify-content: center;
          font-weight: 800; font-size: 0.85rem; font-family: 'Bricolage Grotesque', sans-serif;
          margin-bottom: 14px;
        }
        .fc-instr-title { font-family: 'Bricolage Grotesque', sans-serif; font-size: 0.95rem; font-weight: 700; color: var(--fc-dark); margin-bottom: 6px; }
        .fc-instr-desc { font-size: 0.83rem; color: var(--fc-muted); line-height: 1.6; }

        .fc-footer {
          text-align: center; padding: 32px 5%; font-size: 0.8rem; color: var(--fc-muted);
          border-top: 1px solid var(--fc-border);
        }
        .fc-footer a { color: var(--fc-purple); text-decoration: none; font-weight: 600; }
        .fc-footer a:hover { text-decoration: underline; }

        @media (max-width: 768px) {
          .fc-stats { grid-template-columns: repeat(2, 1fr); }
          .fc-instructions { grid-template-columns: 1fr; }
          .fc-nav-links { display: none; }
          .fc-tab { padding: 12px 16px; font-size: 0.8rem; }
        }
      `}</style>

      <nav className="fc-nav">
        <a href="/" className="fc-nav-logo">
          <div className="fc-logo-icon">FC</div>
          Flow<span>Convert</span>
        </a>
        <div className="fc-nav-links">
          <a href="/prompt-guide">AI Prompt Guide</a>
          <a href="/changelog">Changelog</a>
          <a href="https://github.com/mekko-digital/flow-convert" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://mekkodigital.com" target="_blank" rel="noopener noreferrer">Mekko Digital</a>
        </div>
      </nav>

      <div className="fc-hero">
        <h1>Paste HTML. Get <span className="hl">Webflow.</span></h1>
        <p>Convert your raw HTML, CSS &amp; JS into Webflow-ready components. Auto-copied to clipboard — just paste into Webflow Designer.</p>
      </div>

      <div className="fc-main">
        <div className="fc-editor-wrap">
          <div className="fc-tabs">
            {(["html", "css", "js"] as const).map((tab) => {
              const val = tab === "html" ? html : tab === "css" ? css : js;
              return (
                <button
                  key={tab}
                  className={`fc-tab${activeTab === tab ? " active" : ""}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab.toUpperCase()}
                  {val.trim() && <span className="fc-tab-badge">{lineCount(val)}</span>}
                </button>
              );
            })}
            <div className="fc-tab-actions">
              {activeValue.trim() && (
                <span className="fc-line-count">{lineCount(activeValue)} lines</span>
              )}
            </div>
          </div>
          <div className="fc-cm-wrap">
            {(["html", "css", "js"] as const).map((tab) => {
              const val = tab === "html" ? html : tab === "css" ? css : js;
              const setter = tab === "html" ? setHtml : tab === "css" ? setCss : setJs;
              const exts = tab === "html" ? htmlExt : tab === "css" ? cssExt : jsExt;
              const ph = tab === "html" ? HTML_PLACEHOLDER : tab === "css" ? CSS_PLACEHOLDER : JS_PLACEHOLDER;
              return (
                <div key={tab} style={{ display: activeTab === tab ? "block" : "none" }}>
                  <CodeMirror
                    value={val}
                    placeholder={ph}
                    height="340px"
                    extensions={exts}
                    onChange={(value: string) => setter(value)}
                    basicSetup={{
                      lineNumbers: true,
                      highlightActiveLineGutter: true,
                      highlightActiveLine: true,
                      foldGutter: true,
                      bracketMatching: true,
                      closeBrackets: true,
                      autocompletion: true,
                      indentOnInput: true,
                    }}
                    theme="light"
                  />
                </div>
              );
            })}
          </div>
          <div className="fc-editor-toolbar">
            <div className="fc-toolbar-left">
              <button className={`fc-toolbar-btn${inputCopied ? " copied" : ""}`} onClick={handleCopyInput}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>
                {inputCopied ? "Copied!" : `Copy ${activeTab.toUpperCase()}`}
              </button>
              <button className="fc-toolbar-btn danger" onClick={handleClearInput}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>
                Clear {activeTab.toUpperCase()}
              </button>
            </div>
            <div className="fc-toolbar-right">
              {(html.trim() || css.trim() || js.trim()) && (
                <button className="fc-toolbar-btn danger" onClick={handleClearAll}>
                  Clear All
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="fc-convert-wrap">
          <button
            className={`fc-convert-btn${converting ? " converting" : ""}`}
            onClick={handleConvert}
            disabled={converting || (!html.trim() && !css.trim())}
          >
            {converting ? (
              <>Converting...</>
            ) : (
              <>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                Convert to Webflow
              </>
            )}
          </button>
          {copied && (
            <span className="fc-copied-toast">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="7" stroke="white" strokeWidth="1.5"/><path d="M5.5 8l2 2 3-3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              Copied to clipboard!
            </span>
          )}
        </div>

        <div ref={resultRef} className={`fc-results${result ? " visible" : ""}`}>
          {result && (
            <>
              {result.error && (
                <div className="fc-error">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
                  {result.error}
                </div>
              )}
              {!result.error && (
                <>
                  {/* Prominent copy bar — first thing user sees */}
                  <div className="fc-result-bar">
                    <div className="fc-result-bar-left">
                      <div className="fc-result-bar-check">
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M5.5 8l2 2 3-3" stroke="#065f46" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </div>
                      Conversion complete
                    </div>
                    <button className={`fc-result-copy-btn${copied ? " copied" : ""}`} onClick={handleCopyResult}>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>
                      {copied ? "Copied!" : "Copy to Clipboard"}
                    </button>
                  </div>
                  <div className="fc-stats">
                    <div className="fc-stat"><div className="fc-stat-val">{result.stats.nodes}</div><div className="fc-stat-label">Nodes</div></div>
                    <div className="fc-stat"><div className="fc-stat-val">{result.stats.styles}</div><div className="fc-stat-label">Styles</div></div>
                    <div className="fc-stat"><div className="fc-stat-val">{result.stats.embeds}</div><div className="fc-stat-label">Embeds</div></div>
                    <div className="fc-stat"><div className="fc-stat-val">{result.stats.size}</div><div className="fc-stat-label">Output Size</div></div>
                  </div>
                  {result.log.length > 0 && (
                    <div className="fc-log-wrap">
                      <div className="fc-log-header" onClick={() => setShowLog(!showLog)}>
                        <div className="fc-log-title">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>
                          Conversion Log
                          <span style={{ fontSize: "0.75rem", fontWeight: 500, color: "var(--fc-muted)" }}>({result.log.length} entries)</span>
                        </div>
                        <div className={`fc-log-toggle${showLog ? " open" : ""}`}>+</div>
                      </div>
                      <div className={`fc-log-body${showLog ? " open" : ""}`}>
                        {result.log.map((entry, i) => (
                          <div key={i} className="fc-log-entry">
                            <div className={`fc-log-dot ${entry.type}`} />
                            <span className="fc-log-msg">{entry.msg}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </div>

        {!result && (
          <div className="fc-instructions">
            <div className="fc-instr-card">
              <div className="fc-instr-num">1</div>
              <div className="fc-instr-title">Paste Your Code</div>
              <div className="fc-instr-desc">Drop your HTML into the editor. Add CSS and JS in their tabs if needed. Syntax highlighting helps you spot issues.</div>
            </div>
            <div className="fc-instr-card">
              <div className="fc-instr-num">2</div>
              <div className="fc-instr-title">Click Convert</div>
              <div className="fc-instr-desc">FlowConvert parses your code and generates Webflow-compatible JSON, auto-copied to clipboard.</div>
            </div>
            <div className="fc-instr-card">
              <div className="fc-instr-num">3</div>
              <div className="fc-instr-title">Paste in Webflow</div>
              <div className="fc-instr-desc">Open Webflow Designer, select a section, and Ctrl+V. Your design lands perfectly.</div>
            </div>
          </div>
        )}
      </div>

      <div className="fc-footer">
        <a href="/">FlowConvert</a> · <a href="/prompt-guide">AI Prompt Guide</a> · <a href="/changelog">Changelog</a> · <a href="https://github.com/mekko-digital/flow-convert" target="_blank" rel="noopener noreferrer">GitHub</a> · Open-sourced by <a href="https://mekkodigital.com" target="_blank" rel="noopener noreferrer">Mekko Digital</a>
      </div>
    </>
  );
}
