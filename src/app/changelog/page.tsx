"use client";

export default function ChangelogPage() {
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

        .cl-nav {
          position: sticky; top: 0; z-index: 100;
          background: rgba(255,255,255,0.92); backdrop-filter: blur(16px);
          border-bottom: 1px solid var(--fc-border);
          padding: 0 5%; display: flex; align-items: center; justify-content: space-between; height: 64px;
        }
        .cl-nav-logo {
          font-family: 'Bricolage Grotesque', sans-serif; font-size: 1.15rem; font-weight: 800;
          color: var(--fc-dark); text-decoration: none; display: flex; align-items: center; gap: 8px;
        }
        .cl-nav-logo span { background: var(--fc-grad); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .cl-logo-icon {
          width: 30px; height: 30px; background: var(--fc-grad); border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
          color: white; font-size: 13px; font-weight: 800; font-family: 'Bricolage Grotesque', sans-serif;
        }
        .cl-nav-links { display: flex; align-items: center; gap: 24px; }
        .cl-nav-links a {
          text-decoration: none; color: var(--fc-muted); font-size: 0.85rem; font-weight: 500; transition: color 0.2s;
        }
        .cl-nav-links a:hover { color: var(--fc-purple); }

        .cl-hero { text-align: center; padding: 48px 5% 32px; }
        .cl-hero h1 { font-size: clamp(1.8rem, 3.5vw, 2.6rem); font-weight: 800; color: var(--fc-dark); margin-bottom: 12px; }
        .cl-hero h1 .hl { background: var(--fc-grad); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .cl-hero p { font-size: 1rem; color: var(--fc-muted); max-width: 480px; margin: 0 auto; }

        .cl-main { max-width: 720px; margin: 0 auto; padding: 0 5% 80px; }

        .cl-timeline { position: relative; padding-left: 32px; }
        .cl-timeline::before {
          content: ''; position: absolute; left: 7px; top: 8px; bottom: 8px; width: 2px;
          background: linear-gradient(to bottom, var(--fc-purple), var(--fc-blue), var(--fc-border));
          border-radius: 2px;
        }

        .cl-entry { margin-bottom: 40px; position: relative; }
        .cl-entry::before {
          content: ''; position: absolute; left: -28px; top: 8px;
          width: 12px; height: 12px; border-radius: 50%; background: white;
          border: 2.5px solid var(--fc-purple); z-index: 1;
        }
        .cl-entry:first-child::before { background: var(--fc-grad); border: none; width: 14px; height: 14px; left: -29px; top: 7px; }

        .cl-version {
          font-family: 'Bricolage Grotesque', sans-serif; font-size: 1.15rem; font-weight: 800;
          color: var(--fc-dark); margin-bottom: 4px;
        }
        .cl-tag {
          display: inline-block; font-size: 0.7rem; font-weight: 700; text-transform: uppercase;
          letter-spacing: 0.05em; padding: 3px 10px; border-radius: 6px; margin-left: 8px;
          vertical-align: middle;
        }
        .cl-tag.current { background: var(--fc-purple-soft); color: var(--fc-purple); }

        .cl-items { margin-top: 12px; }
        .cl-item {
          display: flex; align-items: flex-start; gap: 10px; margin-bottom: 8px;
          font-size: 0.9rem; color: var(--fc-muted); line-height: 1.6;
        }
        .cl-bullet {
          width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0; margin-top: 8px;
        }
        .cl-bullet.feat { background: #10b981; }
        .cl-bullet.fix { background: #f59e0b; }
        .cl-bullet.note { background: var(--fc-border); }

        .cl-known {
          background: white; border: 1.5px solid var(--fc-border); border-radius: 16px;
          padding: 24px 28px; margin-top: 48px; box-shadow: 0 2px 16px rgba(3,4,64,0.04);
        }
        .cl-known h3 {
          font-size: 1rem; font-weight: 700; color: var(--fc-dark); margin-bottom: 14px;
        }
        .cl-known-item {
          font-size: 0.85rem; color: var(--fc-muted); line-height: 1.7; padding-left: 16px;
          position: relative; margin-bottom: 4px;
        }
        .cl-known-item::before {
          content: '·'; position: absolute; left: 4px; font-weight: 800; color: var(--fc-border);
        }

        .cl-footer {
          text-align: center; padding: 32px 5%; font-size: 0.8rem; color: var(--fc-muted);
          border-top: 1px solid var(--fc-border);
        }
        .cl-footer a { color: var(--fc-purple); text-decoration: none; font-weight: 600; }
        .cl-footer a:hover { text-decoration: underline; }

        @media (max-width: 768px) { .cl-nav-links { display: none; } }
      `}</style>

      <nav className="cl-nav">
        <a href="/" className="cl-nav-logo">
          <div className="cl-logo-icon">FC</div>
          Flow<span>Convert</span>
        </a>
        <div className="cl-nav-links">
          <a href="/">Converter</a>
          <a href="/prompt-guide">AI Prompt Guide</a>
          <a href="https://github.com/mekko-digital/flow-convert" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://mekkodigital.com" target="_blank" rel="noopener noreferrer">Mekko Digital</a>
        </div>
      </nav>

      <div className="cl-hero">
        <h1><span className="hl">Changelog</span></h1>
        <p>What&apos;s new in FlowConvert — every update, fix, and improvement.</p>
      </div>

      <div className="cl-main">
        <div className="cl-timeline">

          <div className="cl-entry">
            <div className="cl-version">v4.5 <span className="cl-tag current">Current</span></div>
            <div className="cl-items">
              <div className="cl-item"><div className="cl-bullet feat" /><span>AI Prompt rewritten with Client-First style system rules — one class per element, utility-first class priority</span></div>
              <div className="cl-item"><div className="cl-bullet feat" /><span>Client-First naming convention in prompt — <code>component-name</code> wrappers, <code>component_element</code> children</span></div>
              <div className="cl-item"><div className="cl-bullet feat" /><span>JavaScript rules added to prompt — addEventListener only, class toggle patterns for interactivity</span></div>
              <div className="cl-item"><div className="cl-bullet feat" /><span>Button rules added — <code>&lt;button&gt;</code> only inside forms, use <code>&lt;a&gt;</code> or <code>&lt;div&gt;</code> for non-form buttons</span></div>
              <div className="cl-item"><div className="cl-bullet feat" /><span>Prompt guide page reorganized into Class &amp; Styling, CSS, HTML, and JavaScript rule sections</span></div>
              
              
            </div>
          </div>

          <div className="cl-entry">
            <div className="cl-version">v4.4</div>
            <div className="cl-items">
              <div className="cl-item"><div className="cl-bullet feat" /><span>Full form support — FormWrapper, FormForm, success/error messages</span></div>
              <div className="cl-item"><div className="cl-bullet feat" /><span>Auto-copies Webflow JSON to clipboard on conversion</span></div>
              <div className="cl-item"><div className="cl-bullet fix" /><span>Input elements now allowed outside of form context</span></div>
              <div className="cl-item"><div className="cl-bullet fix" /><span>Checkbox, radio, select, and textarea properly mapped to Webflow form types</span></div>
            </div>
          </div>

          <div className="cl-entry">
            <div className="cl-version">v4.3</div>
            <div className="cl-items">
              <div className="cl-item"><div className="cl-bullet fix" /><span><code>inset</code> shorthand expansion to top/right/bottom/left</span></div>
              <div className="cl-item"><div className="cl-bullet fix" /><span>Event handlers (<code>on*</code> attributes) preserved in xattr</span></div>
              <div className="cl-item"><div className="cl-bullet fix" /><span>SVG centering — adds <code>display:block; margin:0 auto</code></span></div>
            </div>
          </div>

          <div className="cl-entry">
            <div className="cl-version">v4.2</div>
            <div className="cl-items">
              <div className="cl-item"><div className="cl-bullet fix" /><span>Grid without explicit rows auto-adds <code>grid-template-rows: auto</code></span></div>
              <div className="cl-item"><div className="cl-bullet fix" /><span>Reveal animation detection — <code>opacity:0</code> + transition on opacity sets to 1</span></div>
              <div className="cl-item"><div className="cl-bullet fix" /><span>Unreferenced CSS classes (JS toggles) added to custom CSS embed</span></div>
            </div>
          </div>

          <div className="cl-entry">
            <div className="cl-version">v4.1</div>
            <div className="cl-items">
              <div className="cl-item"><div className="cl-bullet feat" /><span>Base version with full conversion pipeline</span></div>
            </div>
          </div>

          <div className="cl-entry">
            <div className="cl-version">v3.0</div>
            <div className="cl-items">
              <div className="cl-item"><div className="cl-bullet fix" /><span>HtmlEmbed DOM wrapper requirement — bare HtmlEmbed crashes Designer</span></div>
            </div>
          </div>

        </div>

        <div className="cl-known">
          <h3>Known Limitations</h3>
          <div className="cl-known-item">Complex CSS selectors go to custom embed (by design — Webflow&apos;s flat class system)</div>
          <div className="cl-known-item">CSS <code>var()</code> values always go to custom embed</div>
          <div className="cl-known-item">No Webflow IX2 interaction mapping</div>
          <div className="cl-known-item">Images reference external URLs, not Webflow CDN</div>
          <div className="cl-known-item"><code>:hover</code> effects only work on published site (Designer limitation)</div>
        </div>
      </div>

      <div className="cl-footer">
        <a href="/">FlowConvert</a> · <a href="https://github.com/mekko-digital/flow-convert" target="_blank" rel="noopener noreferrer">GitHub</a> · Open-sourced by <a href="https://mekkodigital.com" target="_blank" rel="noopener noreferrer">Mekko Digital</a>
      </div>
    </>
  );
}
