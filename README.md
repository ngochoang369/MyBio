noho/
│
├── apps/
│   │
│   ├── web/                              # Website NoHo
│   │   ├── public/
│   │   │   └── manifest.json
│   │   │
│   │   ├── src/
│   │   │   ├── assets/
│   │   │   │   ├── audio/
│   │   │   │   │   └── .gitkeep
│   │   │   │   │
│   │   │   │   ├── fonts/
│   │   │   │   │   ├── IosevkaCharon-Bold.ttf
│   │   │   │   │   └── IosevkaCharon-Regular.ttf
│   │   │   │   │
│   │   │   │   ├── icons/
│   │   │   │   │   └── socials/
│   │   │   │   │       ├── threads.svg
│   │   │   │   │       └── x.svg
│   │   │   │   │
│   │   │   │   └── images/
│   │   │   │       ├── apple-touch-icon.png
│   │   │   │       ├── featured-glass.webp
│   │   │   │       ├── nh-icon.png
│   │   │   │       ├── noho_icon.webp
│   │   │   │       ├── noho_nobg.webp
│   │   │   │       ├── og.jpg
│   │   │   │       └── yeubangmat.jpg
│   │   │   │
│   │   │   ├── js/
│   │   │   │   ├── app.js
│   │   │   │   └── components/
│   │   │   │       └── nav.js
│   │   │   │
│   │   │   └── styles/
│   │   │       ├── abstracts/
│   │   │       │   ├── colors.css
│   │   │       │   ├── theme.css
│   │   │       │   └── variables.css
│   │   │       │
│   │   │       ├── base/
│   │   │       │   ├── reset.css
│   │   │       │   └── typography.css
│   │   │       │
│   │   │       ├── components/
│   │   │       │   ├── button.css
│   │   │       │   ├── modals.css
│   │   │       │   └── nav.css
│   │   │       │
│   │   │       ├── layout/
│   │   │       │   └── main.css
│   │   │       │
│   │   │       ├── utils.css
│   │   │       ├── base.css
│   │   │       └── main.css
│   │   │
│   │   ├── index.html
│   │   └── 404.html
│   │
│   ├── profile/                          # Website cá nhân
│   │   ├── src/
│   │   │   ├── js/
│   │   │   │   ├── app.js
│   │   │   │   ├── theme-init.js
│   │   │   │   ├── components/
│   │   │   │   │   └── navigation.js
│   │   │   │   │
│   │   │   │   └── vendor/
│   │   │   │       ├── LICENSE-qrcode.txt
│   │   │   │       └── qrcode.min.js
│   │   │   │
│   │   │   └── styles/
│   │   │       ├── abstracts/
│   │   │       │   └── variables.css
│   │   │       │
│   │   │       ├── base/
│   │   │       │   ├── reset.css
│   │   │       │   └── typography.css
│   │   │       │
│   │   │       ├── components/
│   │   │       │   ├── cursor.css
│   │   │       │   └── modals.css
│   │   │       │
│   │   │       ├── layout/
│   │   │       │   ├── fab.css
│   │   │       │   ├── loader.css
│   │   │       │   └── topbar.css
│   │   │       │
│   │   │       ├── agents/
│   │   │       │   └── main.css
│   │   │       │
│   │   │       ├── base.css
│   │   │       └── main.css
│   │   │
│   │   ├── index.html                   # Tương ứng ngochoang.html
│   │   └── agents.html
│   │
│   └── agents/                           # Khu vực Agents độc lập
│       └── src/
│           └── (chưa có file)
│
├── packages/                             # Tài nguyên dùng chung
│   ├── ui/
│   ├── design/
│   ├── shared/
│   ├── config/
│   └── utils/
│
├── infrastructure/
│   ├── hosting/
│   ├── deployment/
│   └── environments/
│
├── tooling/
│   ├── scripts/
│   ├── generators/
│   └── build/
│
├── tests/
│   ├── unit/
│   ├── integration/
│   ├── e2e/
│   └── visual/
│
├── docs/
│   ├── architecture/
│   ├── standards/
│   ├── guides/
│   └── decisions/
│
├── .github/
│
├── .gitignore
├── package.json
└── README.md