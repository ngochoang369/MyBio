import '@/styles/page/noho.css';
import '@/styles/component/markdown.css';

export const metadata = { title: 'NoHo AI Power By NgocHoang' };

export default function Noho() {
  return (
    <>

  <svg width="0" height="0" style={{position:"absolute"}} aria-hidden="true"><defs><linearGradient id="ng" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4f8cff"/><stop offset="1" stopColor="#a66bff"/></linearGradient></defs></svg>
  <div id="app">
    <div id="scrim"></div>
    <aside id="sidebar">
      <div className="sb-top">
        <button id="sbCollapse" className="icon-btn" aria-label="Collapse sidebar"></button>
        <span className="brand"><img src="assets/images/logo.svg" alt="" width="24" height="24" />NoHo AI</span>
      </div>
      <button id="newChat" className="new-chat">New chat</button>
      <div className="search"><span className="s-ico"></span><input id="searchInput" type="search" placeholder="Search chats" autoComplete="off" aria-label="Search chats" /></div>
      <nav id="chatList" aria-label="Chat history"></nav>
      <div className="sb-foot">
        <button id="openSettings" className="side-btn">Settings</button>
        <div className="acc" title="Your account">N</div>
      </div>
    </aside>
    <main id="main">
      <header className="topbar">
        <button id="menuBtn" className="icon-btn only-mobile" aria-label="Open menu"></button>
        <button id="expandBtn" className="icon-btn only-collapsed" aria-label="Open sidebar"></button>
        <div id="chatTitle">NoHo AI</div>
        <button id="modelChip" className="chip" title="Change model"></button>
      </header>
      <div id="scroll">
        <section id="welcome">
          <h1>NoHo AI</h1>
          <p className="hello">Hello! How can I help you today?</p>
          <p className="tag">Your AI. Your Ideas. Your World.</p>
          <div className="suggests">
            <button className="suggest" data-prompt="Help me write something">Help me write something</button>
            <button className="suggest" data-prompt="Explain a complex topic in simple terms">Explain a complex topic</button>
            <button className="suggest" data-prompt="Generate some code">Generate some code</button>
            <button className="suggest" data-prompt="Brainstorm new ideas with me">Brainstorm new ideas</button>
          </div>
        </section>
        <div id="messages" hidden></div>
      </div>
      <footer className="composer-wrap">
        <div className="composer">
          <div id="previews" hidden></div>
          <textarea id="input" rows={1} placeholder="Ask NoHo AI" aria-label="Message"></textarea>
          <div className="c-row">
            <button id="attachBtn" className="icon-btn" aria-label="Attach files"></button>
            <input type="file" id="fileInput" multiple hidden accept="image/*,application/pdf,text/*,.md,.csv,.json,.js,.ts,.py,.html,.css,.xml,.yml,.yaml,.java,.c,.cpp,.go,.rs,.php,.sql" />
            <span className="spacer"></span>
            <button id="send" className="send-btn" aria-label="Send message" disabled></button>
          </div>
        </div>
        <p className="disclaimer">NoHo AI can make mistakes. Check important information.</p>
      </footer>
    </main>
  </div>
  <div id="dropHint"><div>Drop files to attach</div></div>
  <div id="modalRoot"></div>
  <div id="toasts" aria-live="polite"></div>
  

    </>
  );
}
