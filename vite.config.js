import { defineConfig } from "vite";

export default defineConfig({
  appType: "mpa", // URL sai sẽ không trả về index.html nữa
  build: {
    rollupOptions: {
      input: {
        main: "index.html",
        notFound: "404.html",
      },
    },
  },
});