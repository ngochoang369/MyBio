# MyBio (Next.js)

    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

Cần Node.js 20.9 trở lên. Script dùng `--webpack` vì Turbopack thường không chạy trên Termux (Android).
Nếu báo lỗi thiếu SWC: `npm i @next/swc-wasm-nodejs@<đúng phiên bản next đã cài>`.

- `app/`: /, /agents, /noho, 404
- `lib/`: logic chuyển từ app.js và navigation.js
- `hooks/useBioLink.ts`: khởi động logic trong useEffect
- `styles/`, `public/`: CSS và tài nguyên gốc

Sửa nội dung: `app/page.tsx`. Sửa nhạc/hồ sơ: `lib/utils.ts`. Link FAB: `lib/fab.ts`.
