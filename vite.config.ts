import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";
// import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  server: {
    host: "::",
    port: 4444,
  },
  plugins: [
    react(),
    //  tailwindcss(),
    VitePWA({
      includeAssets: ["favicon.ico"],
      registerType: "autoUpdate",

      devOptions: {
        enabled: true,
      },
      // manifest: false,
      manifest: {
        name: "ContenTerra-React-Exercise",
        short_name: "ContenTerra-React-Exercise",
        description: "My Awesome App description",
        start_url: "/",
        display: "standalone",
        theme_color: "#000000",
        background_color: "#000000",
        icons: [
          {
            src: "/vite.svg",
            sizes: "512x512",
            // type: "image/png",
            type: "image/svg+xml",
          },
          {
            src: "/vite.svg",
            sizes: "144x144",
            type: "image/svg+xml",
          },
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      "@components": "/src/components",
      "@lib": "/src/lib",
      "@assets": "/src/assets",
      "@styles": "/src/styles",
      "@pages": "/src/pages",
      "@utils": "/src/utils",
      "@store": "/src/store",
      "@hooks": "/src/hooks",
      "@context": "/src/context",
      "@types": "/src/types",
      "@app": "/src/app",
      "@": "/src",
    },
  },
});
