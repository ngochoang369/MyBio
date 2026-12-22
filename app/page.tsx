import '@/styles/base.css';
import '@/styles/main.css';
import '@/styles/component/overlay/overlay.css';
import '@/styles/layout/header.css';
import '@/styles/utils.css';
import '@/styles/layout/fab.css';
import '@/styles/component/cursor.css';
import '@/styles/layout/loader.css';
import BioRuntime from '@/components/BioRuntime';

export default function Home() {
  return (
    <>

  <div id="loadingScreen" className="loading-screen" role="status" aria-live="polite">
    <div className="loading-content">
      <div className="three-body">
        <div className="three-body__dot"></div>
        <div className="three-body__dot"></div>
        <div className="three-body__dot"></div>
      </div><p className="loading-text">Đang tải...</p>
    </div>
  </div>

  {/* Custom Desktop Cursor */}
  <div id="customCursor" className="custom-cursor" aria-hidden="true"></div>

  <div className="ambient-bg" aria-hidden="true">
    <div className="bg-radial-glow"></div>
    <div className="bg-blob blob-1" data-parallax="0.03"></div>
    <div className="bg-blob blob-2" data-parallax="-0.025"></div>
    <div className="bg-blob blob-3" data-parallax="0.02"></div>
    <div className="bg-noise"></div>
  </div>

  <header className="top-bar">
    <nav className="top-bar-inner glass-surface" aria-label="top bar">
      <button type="button" id="topQrBtn" className="icon-btn" aria-label="Mở mã QR và chia sẻ"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"></rect><rect x="14" y="3" width="7" height="7" rx="1.5"></rect><rect x="3" y="14" width="7" height="7" rx="1.5"></rect><path d="M14 14h3v3h-3zM20 14v3M14 20h3M20 20h1"></path></svg></button>
      
      <div className="top-bar-title" id="topBarTitle">@devregish369_</div>

      <div className="top-bar-actions">
        <button type="button" id="themeToggleBtn" className="icon-btn" aria-label="Chuyển chế độ Sáng / Tối" aria-pressed="false">
          <svg className="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4"></circle>
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
          </svg>
          <svg className="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
          </svg>
        </button>

        <button type="button" id="topShareBtn" className="icon-btn" aria-label="Chia sẻ hồ sơ">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path>
            <polyline points="16 6 12 2 8 6"></polyline>
            <line x1="12" y1="2" x2="12" y2="15"></line>
          </svg>
        </button>
      </div>
    </nav>
  </header>

  <main className="app-shell">
    <section className="profile-header" aria-label="Thông tin cá nhân">
      <div className="avatar-stage stagger-item">
        <div className="avatar-glow" aria-hidden="true"></div>
        <div className="avatar-ring">
          <img id="profileAvatar" src="/img/noho.webp" alt="Ảnh đại diện của Ngọc Hoàng" className="avatar-img" width="124" height="124" fetchPriority="high" />
        </div>
        <span className="status-badge-dot" title="Đang trực tuyến" aria-hidden="true"></span>
      </div>

      <div className="profile-identity stagger-item">
        <div className="name-row">
          <h1 id="profileName" className="profile-name">Ngọc Hoàng</h1>
          <span className="verified-badge" title="Tài khoản đã xác minh" aria-label="Đã xác minh">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2l2.39 1.84 2.98-.32 1.15 2.77 2.68 1.37-.48 2.96L22 13.5l-1.28 2.88.48 2.96-2.68 1.37-1.15 2.77-2.98-.32L12 22l-2.39-1.84-2.98.32-1.15-2.77-2.68-1.37.48-2.96L2 13.5l1.28-2.88-.48-2.96 2.68-1.37 1.15-2.77 2.98.32L12 2zm-1.1 13.3l5.2-5.2-1.4-1.4-3.8 3.8-1.8-1.8-1.4 1.4 3.2 3.2z"/>
            </svg>
          </span>
        </div>
        <p id="profileUsername" className="profile-username">@devregish369_</p>
      </div>

      <p id="profileBio" className="profile-bio stagger-item">Thiết kế sản phẩm &amp; Backend &amp; Android. Đam mê tối giản và trải nghiệm người dùng mượt mà.</p>

      <div className="profile-meta stagger-item">
        <span className="meta-pill glass-surface">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
          <span id="profileLocation">TP. Hồ Chí Minh, Việt Nam</span>
        </span>
        {/* <span className="meta-pill meta-online glass-surface">
          <span className="pulse-dot" aria-hidden="true"></span>
          <span id="profileOnlineText">Đang hoạt động</span>
        </span> */}
      </div>

      {/* Quick Social Icon Bar */}
      <div id="quickSocials" className="quick-socials stagger-item" aria-label="Liên kết nhanh mạng xã hội">
        <a className="quick-social-btn ripple-target" href="https://tiktok.com/@regish.dev" title="TikTok" aria-label="TikTok" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.34 0 .66.06.96.16V8.96a6.33 6.33 0 0 0-.96-.08A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.71a8.26 8.26 0 0 0 4.76 1.5V6.79a4.85 4.85 0 0 1-1-.1z"/></svg></a>
        <a className="quick-social-btn ripple-target" href="https://youtube.com/@devregish" title="YouTube" aria-label="YouTube" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46a2.75 2.75 0 0 0-1.94 1.95A28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81zM10 15.1V8.9l5.2 3.1-5.2 3.1z"/></svg></a>
      </div>

      {/* Quick Action Pill Buttons */}
      <div className="profile-actions stagger-item">
        <button type="button" id="copyLinkBtn" className="action-pill action-primary ripple-target">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
          </svg>
          <span>Sao chép Link</span>
        </button>
        <button type="button" id="openShareModalBtn" className="action-pill action-glass glass-surface ripple-target">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="18" cy="5" r="3"></circle>
            <circle cx="6" cy="12" r="3"></circle>
            <circle cx="18" cy="19" r="3"></circle>
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
          </svg>
          <span>Chia sẻ</span>
        </button>
      </div>
    </section>
    
    <section className="section-block reveal" aria-labelledby="musicHeading">
      <div className="section-header">
        <h2 id="musicHeading" className="section-title">Âm thanh</h2>
        <span className="section-subtitle">Audio style</span>
      </div>
      <div className="music-card glass-surface" id="musicPlayer">
        <div className="music-top">
          <div className="album-cover-wrap">
            <img id="musicCover" src="/img/yeubangmat.jpg" alt="Ảnh bìa bài hát" className="album-cover" loading="lazy" />
            <div className="equalizer" id="musicEqualizer" aria-hidden="true">
              <span></span><span></span><span></span><span></span>
            </div>
          </div>
          <div className="music-info">
            <span className="music-badge">NOW PLAYING</span>
            <h3 id="musicTitle" className="music-title">Ambient Chill</h3>
            <p id="musicArtist" className="music-artist">Ngọc Hoàng · Synth</p>
          </div>
          <button type="button" id="musicPlayBtn" className="play-btn ripple-target" aria-label="Phát hoặc tạm dừng nhạc">
            <svg className="icon-play" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5.14v14l11-7-11-7z"/>
            </svg>
            <svg className="icon-pause" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <rect x="6" y="4" width="4" height="16" rx="1.5"/>
              <rect x="14" y="4" width="4" height="16" rx="1.5"/>
            </svg>
          </button>
        </div>

        <div className="music-progress-wrap">
          <input type="range" id="musicProgress" className="ios-slider progress-slider" min="0" max="100" step="0.1" defaultValue="0" aria-label="Tiến độ bài hát" />
          <div className="music-times">
            <span id="musicCurrentTime">0:00</span>
            <span id="musicDuration">0:00</span>
          </div>
        </div>

        <div className="music-volume-wrap">
          <button type="button" id="musicMuteBtn" className="volume-btn" aria-label="Tắt hoặc bật âm thanh">
            <svg className="vol-on" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
            </svg>
            <svg className="vol-off" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
              <line x1="23" y1="9" x2="17" y2="15"></line>
              <line x1="17" y1="9" x2="23" y2="15"></line>
            </svg>
          </button>
          <input type="range" id="musicVolume" className="ios-slider volume-slider" min="0" max="100" defaultValue="75" aria-label="Âm lượng" />
          <span id="musicModeTag" className="music-mode-tag">Audio Ready</span>
        </div>
      </div>
    </section>

    <section className="section-block reveal" aria-labelledby="featuredHeading">
      <div className="section-header">
        <h2 id="featuredHeading" className="section-title">Nổi bật</h2>
        <span className="section-subtitle">Dự án chọn lọc</span>
      </div>
      <div id="featuredGrid" className="featured-grid">
        <div className="featured-card">
          <div className="featured-media">
            <img src="/img/featured-glass.webp" alt="NohoAI" className="featured-img" loading="lazy" width="672" height="378" />
            <div className="featured-gradient" aria-hidden="true"></div>
            <span className="featured-badge">Featured</span>
          </div>
          <div className="featured-body">
            <div className="featured-text">
              <h3 className="featured-title">NohoAI</h3>
              <p className="featured-desc">Đang phát triển.</p>
            </div>
            <span className="featured-cta">Sắp ra mắt</span>
          </div>
        </div>
      </div>
    </section>

    <section className="section-block reveal" aria-labelledby="linksHeading">
      <div className="section-header">
        <h2 id="linksHeading" className="section-title">Liên kết</h2>
        <span className="section-subtitle" id="linksCountLabel">3 kênh</span>
      </div>
      <div id="linksList" className="links-list" role="list">
        <a className="link-item ripple-target" role="listitem" href="https://www.tiktok.com/@regish.dev" target="_blank" rel="noopener noreferrer">
          <span className="link-icon-box" style={{background:"linear-gradient(135deg, #111111, #2E2E32)"}} aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.34 0 .66.06.96.16V8.96a6.33 6.33 0 0 0-.96-.08A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.71a8.26 8.26 0 0 0 4.76 1.5V6.79a4.85 4.85 0 0 1-1-.1z"/></svg>
          </span>
          <span className="link-content">
            <span className="link-title-row">
              <span className="link-title">TikTok</span>
            </span>
            <span className="link-desc">@devregish</span>
          </span>
          <span className="link-chevron" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg></span>
        </a>
        <a className="link-item ripple-target" role="listitem" href="https://youtube.com/@devregish" target="_blank" rel="noopener noreferrer">
          <span className="link-icon-box" style={{background:"linear-gradient(135deg, #FF0000, #FF4D4D)"}} aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46a2.75 2.75 0 0 0-1.94 1.95A28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81zM10 15.1V8.9l5.2 3.1-5.2 3.1z"/></svg>
          </span>
          <span className="link-content">
            <span className="link-title-row">
              <span className="link-title">YouTube</span>
            </span>
            <span className="link-desc">@devregish</span>
          </span>
          <span className="link-chevron" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg></span>
        </a>
        <a className="link-item ripple-target" role="listitem" href="https://discord.gg/hR6nAkBKyt" target="_blank" rel="noopener noreferrer">
          <span className="link-icon-box" style={{background:"linear-gradient(135deg, #007aff 0%, #2D40F8 100%)"}} aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>
          </span>
          <span className="link-content">
            <span className="link-title-row">
              <span className="link-title">Discord</span>
            </span>
            <span className="link-desc">RegisH Studio</span>
          </span>
          <span className="link-chevron" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg></span>
        </a>
      </div>
    </section>
    
    <div className="fab">
      <div className="fab-menu fab-socials" id="fabMenu">
        <div className="fab-menu__items">
          <button className="fab-menu__item" data-action="discord" aria-label="Discord"><svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>
            <span>Discord</span>
          </button>
          <button className="fab-menu__item" data-action="tiktok" aria-label="TikTok"><svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.34 0 .66.06.96.16V8.96a6.33 6.33 0 0 0-.96-.08A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.71a8.26 8.26 0 0 0 4.76 1.5V6.79a4.85 4.85 0 0 1-1-.1z"/></svg>
            <span>Tik Tok</span>
          </button>
          <button className="fab-menu__item" data-action="contact" aria-label="Hỗ trợ"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            <span>Hỗ trợ</span>
          </button>
        </div>
        <button className="fab-menu__main" id="fabMainBtn" aria-label="Mở menu"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg></button>
      </div>
      <div className="fab-menu fab-noho">
        <a href="/agents" className="fab-menu__main" id="fabTopBtn">
          <img src="/img/rbg-noho.webp" alt="" width="52" height="52" />
        </a>
      </div>
    </div>
    
    <footer className="app-footer reveal">
      <p id="footerText">Copyright NgocHoang © 2022-2026. All rights reserved.</p>
    </footer>
  </main>

  <div id="shareModal" className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="shareModalTitle" hidden>
    <div className="modal-sheet glass-surface" id="shareModalSheet">
      <div className="modal-handle" aria-hidden="true"></div>
      <div className="modal-header">
        <h2 id="shareModalTitle" className="modal-title">Chia sẻ hồ sơ</h2>
        <button type="button" id="closeModalBtn" className="modal-close-btn" aria-label="Đóng cửa sổ chia sẻ">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>

      <div className="qr-card">
        <div className="qr-frame">
          <canvas id="qrCanvas" width="184" height="184" aria-label="Mã QR truy cập nhanh hồ sơ"></canvas>
        </div>
        <p className="qr-caption">Quét mã QR bằng Camera</p>
        <p id="modalUrlPreview" className="qr-url-preview"></p>
      </div>

      <div className="modal-actions">
        <button type="button" id="modalCopyBtn" className="modal-btn modal-btn-primary ripple-target">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
          </svg>
          <span>Sao chép đường dẫn</span>
        </button>
        <button type="button" id="modalNativeShareBtn" className="modal-btn modal-btn-secondary ripple-target">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path>
            <polyline points="16 6 12 2 8 6"></polyline>
            <line x1="12" y1="2" x2="12" y2="15"></line>
          </svg>
          <span>Chia sẻ qua hệ thống</span>
        </button>
      </div>
    </div>
  </div>
  
  <div id="dynamicMusicPill" className="dynamic-pill" role="region" aria-label="Trình phát nhạc thu gọn" hidden>
    <img id="pillCover" className="pill-cover" src="/img/yeubangmat.jpg" alt="Ảnh bìa bài hát" />
    <div className="pill-meta">
      <span id="pillTitle" className="pill-title">Ambient Chill</span>
      <span id="pillArtist" className="pill-artist">Ngọc Hoàng · Synth</span>
    </div>
    <div className="pill-equalizer" aria-hidden="true">
      <span></span><span></span><span></span><span></span>
    </div>
    <button type="button" id="pillPlayBtn" className="pill-play-btn" aria-label="Phát hoặc tạm dừng nhạc">
      <svg className="icon-play" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M8 5.14v14l11-7-11-7z"/>
      </svg>
      <svg className="icon-pause" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <rect x="6" y="4" width="4" height="16" rx="1.5"/>
        <rect x="14" y="4" width="4" height="16" rx="1.5"/>
      </svg>
    </button>
  </div>

  <div id="iosToast" className="ios-toast glass-surface" role="status" aria-live="polite" hidden>
    <span className="toast-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
    </span>
    <span id="toastMessage" className="toast-message">Đã sao chép liên kết</span>
  </div>
  
  
  

<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"Person\",\"name\":\"Ngọc Hoàng\",\"url\":\"https://regish.online/\",\"sameAs\":[\"https://www.tiktok.com/@regish.dev\",\"https://youtube.com/@devregish\"]}" }} />
<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"Person\",\"name\":\"Ngọc Hoàng\",\"url\":\"https://regish.online/\",\"sameAs\":[\"https://www.tiktok.com/@regish.dev\",\"https://youtube.com/@devregish\"]}" }} />
<BioRuntime />
    </>
  );
}
