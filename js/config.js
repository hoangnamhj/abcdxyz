/* =========================================================
   CONFIG.JS — Cấu hình Font, Hiệu ứng, Icon Mạng XH & Mẫu mặc định
   ========================================================= */

window.BioStudio = window.BioStudio || {};

(function (ns) {
  ns.FONTS = [
    { id: "'Silkscreen', monospace", label: "Silkscreen (Pixel chuẩn mẫu)" },
    { id: "'Press Start 2P', monospace", label: "Press Start 2P (Retro Game)" },
    { id: "'VT323', monospace", label: "VT323 (Terminal Cổ điển)" },
    { id: "'Pixelify Sans', sans-serif", label: "Pixelify Sans (Pixel hiện đại)" },
    { id: "'JetBrains Mono', monospace", label: "JetBrains Mono (Code / Tech)" },
    { id: "'Space Grotesk', sans-serif", label: "Space Grotesk (Tối giản)" },
    { id: "'Outfit', sans-serif", label: "Outfit (Tròn hiện đại)" },
    { id: "'Syne', sans-serif", label: "Syne (Nghệ thuật đậm)" },
    { id: "'Orbitron', sans-serif", label: "Orbitron (Sci-Fi / Cyber)" },
    { id: "'Rajdhani', sans-serif", label: "Rajdhani (Esports)" },
    { id: "'Playfair Display', serif", label: "Playfair Display (Sang trọng)" },
    { id: "'Cinzel', serif", label: "Cinzel (Cổ điển)" }
  ];

  ns.BG_EFFECTS = [
    { id: "rain", label: "Mưa rơi đêm (Chuẩn hình mẫu)" },
    { id: "snow", label: "Tuyết rơi nhẹ" },
    { id: "particles", label: "Hạt sáng lơ lửng (Bokeh)" },
    { id: "starfield", label: "Bầu trời sao & Sao băng" },
    { id: "matrix", label: "Mưa mã số Matrix" },
    { id: "sakura", label: "Cánh hoa anh đào rơi" },
    { id: "none", label: "Tắt hiệu ứng nền" }
  ];

  ns.AVATAR_EFFECTS = [
    { id: "electric-blue", label: "Tia điện xanh uốn lượn (Chuẩn mẫu)" },
    { id: "electric-purple", label: "Tia sét tím Cyberpunk" },
    { id: "neon-pulse", label: "Hào quang Neon nhịp thở" },
    { id: "rgb-spin", label: "Vòng xoay RGB 7 màu" },
    { id: "fire-ring", label: "Vòng lửa rực cháy" },
    { id: "glitch-frame", label: "Nhiễu sóng Glitch" },
    { id: "angel-halo", label: "Hào quang trắng tinh khiết" },
    { id: "none", label: "Không hiệu ứng" }
  ];

  ns.NAME_EFFECTS = [
    { id: "glow", label: "Phát sáng mềm (Soft Glow)" },
    { id: "glitch", label: "Giật Glitch RGB" },
    { id: "rainbow", label: "Chuyển sắc cầu vồng" },
    { id: "neon-flicker", label: "Đèn Neon nhấp nháy" },
    { id: "float", label: "Lơ lửng nhẹ nhàng" },
    { id: "none", label: "Mặc định sắc nét" }
  ];

  ns.CARD_EFFECTS = [
    { id: "tilt-3d", label: "Nghiêng 3D theo chuột" },
    { id: "glass-shimmer", label: "Ánh sáng quét mặt kính" },
    { id: "pulse-border", label: "Viền phát sáng nhịp thở" },
    { id: "none", label: "Thẻ kính tĩnh chuẩn mẫu" }
  ];

  ns.SOCIAL_PLATFORMS = {
    discord: {
      name: "Discord",
      svg: '<svg viewBox="0 0 24 24"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>'
    },
    roblox: {
      name: "Roblox",
      svg: '<svg viewBox="0 0 24 24"><path d="M5.164 0L.16 18.928 18.836 24 23.84 5.072 5.164 0zm8.747 14.354l-4.265-1.16 1.16-4.265 4.265 1.16-1.16 4.265z"/></svg>'
    },
    tiktok: {
      name: "TikTok",
      svg: '<svg viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>'
    },
    facebook: {
      name: "Facebook",
      svg: '<svg viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"/></svg>'
    },
    youtube: {
      name: "YouTube",
      svg: '<svg viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>'
    },
    instagram: {
      name: "Instagram",
      svg: '<svg viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>'
    },
    spotify: {
      name: "Spotify",
      svg: '<svg viewBox="0 0 24 24"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>'
    },
    github: {
      name: "GitHub",
      svg: '<svg viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>'
    },
    telegram: {
      name: "Telegram",
      svg: '<svg viewBox="0 0 24 24"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>'
    },
    x: {
      name: "X (Twitter)",
      svg: '<svg viewBox="0 0 24 24"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg>'
    },
    website: {
      name: "Website / Link",
      svg: '<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>'
    }
  };

  // Built-in SVG Data URIs so offline ZIP loads crisp graphics immediately
  const DEFAULT_AVATAR_SVG = "data:image/svg+xml;utf8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">' +
    '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e293b"/><stop offset="100%" stop-color="#0f172a"/></linearGradient></defs>' +
    '<rect width="200" height="200" fill="url(#g)"/>' +
    '<circle cx="100" cy="78" r="34" fill="#cbd5e1"/>' +
    '<path d="M42 182c6-34 30-52 58-52s52 18 58 52" fill="#94a3b8"/>' +
    '</svg>'
  );

  const DEFAULT_DISCORD_AVATAR_SVG = "data:image/svg+xml;utf8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">' +
    '<rect width="120" height="120" fill="#2b2d31"/>' +
    '<circle cx="60" cy="48" r="22" fill="#f472b6"/>' +
    '<rect x="26" y="76" width="68" height="44" rx="18" fill="#38bdf8"/>' +
    '</svg>'
  );

  const DEFAULT_BG_SVG = "data:image/svg+xml;utf8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900">' +
    '<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#27292e"/><stop offset="55%" stop-color="#181a1f"/><stop offset="100%" stop-color="#0d0e11"/></linearGradient></defs>' +
    '<rect width="1600" height="900" fill="url(#sky)"/>' +
    '<path d="M0 900 L0 480 Q180 410 340 490 T720 460 T1140 500 T1600 430 L1600 900 Z" fill="#121316"/>' +
    '<rect x="1080" y="210" width="520" height="690" fill="#1b1d22" opacity="0.65"/>' +
    '<line x1="1080" y1="210" x2="1080" y2="900" stroke="#333740" stroke-width="4"/>' +
    '</svg>'
  );

  ns.createDefaultProfile = function (username = "tien") {
    return {
      id: "prof_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      username: username,
      name: username === "tien" ? "tien!" : username,
      bio: "nice.",
      badge: "?",
      location: "HCM",
      likes: 0,
      views: 2,
      avatarUrl: DEFAULT_AVATAR_SVG,
      bgUrl: DEFAULT_BG_SVG,
      bgType: "image",
      cardBlur: 18,
      bgDim: 42,
      nameFont: "'Silkscreen', monospace",
      bodyFont: "'Silkscreen', monospace",
      nameSize: 36,
      accentColor: "#ffffff",
      bgEffect: "rain",
      avatarEffect: "electric-blue",
      nameEffect: "glow",
      cardEffect: "tilt-3d",
      socials: [
        { platform: "discord", url: "https://discord.com" },
        { platform: "roblox", url: "https://www.roblox.com" }
      ],
      discord: {
        mode: "manual",
        userId: "",
        username: "hw5u",
        status: "idle",
        activity: "last seen 12 hours ago",
        avatarUrl: DEFAULT_DISCORD_AVATAR_SVG,
        btnText: "View Profile",
        btnUrl: "https://discord.com"
      },
      music: {
        visible: true,
        title: "4...",
        audioUrl: "",
        audioFileName: "",
        coverUrl: "",
        volume: 75
      }
    };
  };
})(window.BioStudio);
