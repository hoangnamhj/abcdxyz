/* =========================================================
   CONFIG.JS — Fonts, Effects, Badges, Social Platforms & Templates
   ========================================================= */

window.BioStudio = window.BioStudio || {};

(function (ns) {
  ns.BRAND_SVG = '<svg viewBox="0 0 24 24"><path d="M4 6h14l2 3-3 2h-4l-1.5 5H8l1.2-5H5L3 9l1-3zm11.5 1.8a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"/></svg>';

  ns.FONTS = [
    { id: "'Silkscreen', monospace", label: "Silkscreen (Pixel)" },
    { id: "'Press Start 2P', monospace", label: "Press Start 2P (Retro)" },
    { id: "'VT323', monospace", label: "VT323 (Terminal)" },
    { id: "'Pixelify Sans', sans-serif", label: "Pixelify Sans" },
    { id: "'JetBrains Mono', monospace", label: "JetBrains Mono" },
    { id: "'Space Grotesk', sans-serif", label: "Space Grotesk" },
    { id: "'Outfit', sans-serif", label: "Outfit" },
    { id: "'Syne', sans-serif", label: "Syne" },
    { id: "'Orbitron', sans-serif", label: "Orbitron (Cyber)" },
    { id: "'Rajdhani', sans-serif", label: "Rajdhani" },
    { id: "'Playfair Display', serif", label: "Playfair Display" },
    { id: "'Cinzel', serif", label: "Cinzel" }
  ];

  ns.BG_EFFECTS = [
    { id: "rain", label: "Rain (Night Drizzle)" },
    { id: "snow", label: "Snowfall" },
    { id: "particles", label: "Floating Bokeh Particles" },
    { id: "starfield", label: "Starfield & Shooting Stars" },
    { id: "matrix", label: "Matrix Code Rain" },
    { id: "sakura", label: "Sakura Petals" },
    { id: "none", label: "None" }
  ];

  ns.AVATAR_EFFECTS = [
    { id: "electric-blue", label: "Electric Blue Lightning" },
    { id: "electric-purple", label: "Cyberpunk Purple Lightning" },
    { id: "neon-pulse", label: "Neon Pulse Ring" },
    { id: "rgb-spin", label: "RGB Spinning Gradient" },
    { id: "fire-ring", label: "Blazing Fire Ring" },
    { id: "glitch-frame", label: "Glitch Distortion" },
    { id: "angel-halo", label: "Pure White Halo" },
    { id: "none", label: "None" }
  ];

  ns.NAME_EFFECTS = [
    { id: "glow", label: "Soft Neon Glow" },
    { id: "glitch", label: "RGB Glitch" },
    { id: "rainbow", label: "Rainbow Flow" },
    { id: "neon-flicker", label: "Neon Flicker" },
    { id: "float", label: "Gentle Float" },
    { id: "none", label: "Crisp Default" }
  ];

  ns.CARD_EFFECTS = [
    { id: "tilt-3d", label: "3D Mouse Tilt" },
    { id: "glass-shimmer", label: "Glass Light Sweep" },
    { id: "pulse-border", label: "Breathing Glow Border" },
    { id: "none", label: "Static Glass Card" }
  ];

  ns.ALL_BADGES = [
    { id: "staff", icon: "⚔️", name: "Staff", desc: "Be a part of the staff team." },
    { id: "helper", icon: "🛡️", name: "Helper", desc: "Be active and help users in the community." },
    { id: "premium", icon: "💎", name: "Premium", desc: "Unlocked full studio customization suite." },
    { id: "verified", icon: "✅", name: "Verified", desc: "Verified creator & profile owner." },
    { id: "donor", icon: "💚", name: "Donor", desc: "Supporter of the platform." },
    { id: "gifter", icon: "🎁", name: "Gifter", desc: "Gift a studio package to another user." },
    { id: "imagehost", icon: "🖼️", name: "Image Host", desc: "Unlocked fast media & asset hosting." },
    { id: "domain", icon: "🌐", name: "Domain Legend", desc: "Connected a custom domain on Vercel." },
    { id: "og", icon: "👑", name: "OG", desc: "Early supporter & founding member." },
    { id: "booster", icon: "🚀", name: "Server Booster", desc: "Boosted the official Discord server." },
    { id: "hone", icon: "🍯", name: "Hone.gg", desc: "Earned by redeeming community reward." },
    { id: "bughunter", icon: "🐞", name: "Bug Hunter", desc: "Reported a bug to the dev team." },
    { id: "blackweek26", icon: "🖤", name: "Black Week 2026", desc: "Exclusive badge from Black Week 2026." },
    { id: "summer26", icon: "☀️", name: "Summer 2026", desc: "Exclusive badge from the 2026 summer sale." },
    { id: "easter26", icon: "🐰", name: "Easter 2026", desc: "Exclusive badge from the 2026 easter sale." },
    { id: "xmas25", icon: "❄️", name: "Christmas 2025", desc: "Exclusive badge from the 2025 winter sale." },
    { id: "easter25", icon: "🥚", name: "Easter 2025", desc: "Exclusive badge from the 2025 easter sale." },
    { id: "xmas24", icon: "🎄", name: "Christmas 2024", desc: "Exclusive badge from the 2024 winter sale." },
    { id: "million", icon: "💠", name: "The Million", desc: "Celebration badge for 1M users." },
    { id: "winner", icon: "🏆", name: "Winner", desc: "Won a community event." },
    { id: "second", icon: "🥈", name: "Second Place", desc: "Second place in a community event." },
    { id: "third", icon: "🥉", name: "Third Place", desc: "Third place in a community event." }
  ];

  // 36 Social Platforms matching Links grid screenshot
  ns.SOCIAL_PLATFORMS = {
    snapchat: { name: "Snapchat", color: "#FFFC00", placeholder: "https://snapchat.com/add/username", svg: '<svg viewBox="0 0 24 24"><path d="M12 2c2.8 0 5 2.1 5 5.1 0 .8-.1 1.6-.2 2.1.4.2.9.2 1.3.1.5-.1 1 .2 1.1.7.1.5-.2 1-.8 1.2-.6.2-1.1.5-1.2.9-.1.5.3 1.2 1.3 2 1.1.9 2.3 1.4 2.5 2 .2.5-.2 1-.9 1.2-.8.2-1.5.4-1.8.9-.2.4-.2 1-.5 1.3-.4.4-1.1.3-2 .2-.9-.1-2-.2-3.8-.2s-2.9.1-3.8.2c-.9.1-1.6.2-2-.2-.3-.3-.3-.9-.5-1.3-.3-.5-1-.7-1.8-.9-.7-.2-1.1-.7-.9-1.2.2-.6 1.4-1.1 2.5-2 1-.8 1.4-1.5 1.3-2-.1-.4-.6-.7-1.2-.9-.6-.2-.9-.7-.8-1.2.1-.5.6-.8 1.1-.7.4.1.9.1 1.3-.1-.1-.5-.2-1.3-.2-2.1C7 4.1 9.2 2 12 2z"/></svg>' },
    youtube: { name: "YouTube", color: "#FF0000", placeholder: "https://youtube.com/@handle", svg: '<svg viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.5 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>' },
    discord: { name: "Discord", color: "#5865F2", placeholder: "https://discord.com/users/id", svg: '<svg viewBox="0 0 24 24"><path d="M20.3 4.4A19.8 19.8 0 0 0 15.4 3l-.6 1.2a18.3 18.3 0 0 0-5.5 0L8.7 3a19.7 19.7 0 0 0-4.9 1.4C.5 9-.3 13.6.1 18.1a20 20 0 0 0 6 3l1.2-2c-.7-.3-1.3-.6-1.9-.9l.5-.3a14.2 14.2 0 0 0 12.1 0l.5.3c-.6.3-1.2.6-1.9.9l1.2 2a19.8 19.8 0 0 0 6-3c.5-5.2-.8-9.7-3.5-13.7zM8 15.3c-1.2 0-2.2-1.1-2.2-2.4 0-1.3 1-2.4 2.2-2.4s2.2 1.1 2.2 2.4c0 1.3-1 2.4-2.2 2.4zm8 0c-1.2 0-2.2-1.1-2.2-2.4 0-1.3 1-2.4 2.2-2.4s2.2 1.1 2.2 2.4c0 1.3-1 2.4-2.2 2.4z"/></svg>' },
    spotify: { name: "Spotify", color: "#1DB954", placeholder: "https://open.spotify.com/user/...", svg: '<svg viewBox="0 0 24 24"><path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm5.5 17.3c-.2.4-.7.5-1 .2-2.8-1.7-6.4-2.1-10.6-1.1-.4.1-.8-.2-.9-.5-.1-.4.2-.8.5-.9 4.6-1 8.5-.6 11.6 1.3.5.2.6.7.4 1zm1.4-3.3c-.3.4-.8.6-1.3.3-3.2-2-8.2-2.6-11.9-1.4-.5.1-1-.1-1.1-.6-.1-.5.1-1 .6-1.1 4.3-1.3 9.8-.7 13.5 1.6.3.2.5.8.2 1.2zm.1-3.4C15.2 8.4 8.8 8.2 5.2 9.3c-.6.2-1.2-.2-1.4-.7-.2-.6.2-1.2.7-1.4 4.3-1.3 11.3-1 15.7 1.6.5.3.7 1 .4 1.6-.3.4-1 .6-1.6.2z"/></svg>' },
    instagram: { name: "Instagram", color: "#E4405F", placeholder: "https://instagram.com/username", svg: '<svg viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.6 0 4.9.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.9.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9-.1-1.3-.1-1.6-.1-4.8s0-3.6.1-4.8c.1-3.2 1.7-4.8 4.9-4.9 1.2-.1 1.6-.1 4.8-.1zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9C23.7 2.7 21.3.3 16.9.1 15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8z"/></svg>' },
    x: { name: "X (Twitter)", color: "#FFFFFF", placeholder: "https://x.com/username", svg: '<svg viewBox="0 0 24 24"><path d="M18.9 1.2h3.7l-8 9.2L24 22.8h-7.4l-5.8-7.6-6.6 7.6H.5l8.6-9.8L0 1.2h7.6l5.2 6.9 6.1-6.9zm-1.3 19.4h2L6.5 3.2H4.3l13.3 17.4z"/></svg>' },
    tiktok: { name: "TikTok", color: "#FFFFFF", placeholder: "https://tiktok.com/@username", svg: '<svg viewBox="0 0 24 24"><path d="M19.6 6.7a4.8 4.8 0 0 1-3.8-4.3V2h-3.4v13.7a2.9 2.9 0 1 1-2-2.8V9.4a6.3 6.3 0 1 0 5.5 6.3V8.7a8.2 8.2 0 0 0 4.8 1.5V6.8l-1.1-.1z"/></svg>' },
    telegram: { name: "Telegram", color: "#26A5E4", placeholder: "https://t.me/username", svg: '<svg viewBox="0 0 24 24"><path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm5 7.2-1.4 8.6c-.2.9-.5 1.2-.8 1.2-.7.1-1.2-.5-1.9-.9l-2.7-1.8c-1.2-.8-.4-1.2.3-1.9l3.3-3.2c0-.1 0-.2-.1-.2s-.2 0-.3 0l-5 3.3c-.5.3-.9.5-1.3.5-.4 0-1.3-.2-1.9-.4-.8-.2-1.3-.4-1.3-.8 0-.2.3-.4.9-.7 3.5-1.5 5.8-2.5 7-3 3.3-1.4 4-1.6 4.5-1.6.5 0 .7.4.5 1.9z"/></svg>' },
    soundcloud: { name: "SoundCloud", color: "#FF5500", placeholder: "https://soundcloud.com/artist", svg: '<svg viewBox="0 0 24 24"><path d="M11.5 8.2c.6-.2 1.3-.3 2-.3 2.8 0 5.1 2.1 5.4 4.8 1.7.3 3.1 1.8 3.1 3.6 0 2-1.6 3.7-3.7 3.7H11.5V8.2zM8 10.5h1.5V20H8v-9.5zm-3 2h1.5V20H5v-7.5zm-3 2h1.5V20H2v-5.5z"/></svg>' },
    paypal: { name: "PayPal", color: "#0079C1", placeholder: "https://paypal.me/username", svg: '<svg viewBox="0 0 24 24"><path d="M7.1 21H3.6l2.5-16h6.4c3 0 4.9 1.5 4.5 4.3-.4 3-2.6 4.7-5.8 4.7H8.6L7.1 21zm11.2-11.2c-.3 2.5-2.1 4.2-5 4.2h-2l-1 6.2H7.7l.2-1.2h2.4l1.1-6.8h2.2c2.5 0 4.3-1.4 4.7-3.8.1.5.1 1 0 1.4z"/></svg>' },
    github: { name: "GitHub", color: "#FFFFFF", placeholder: "https://github.com/username", svg: '<svg viewBox="0 0 24 24"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3z"/></svg>' },
    roblox: { name: "Roblox", color: "#E2E8F0", placeholder: "https://www.roblox.com/users/...", svg: '<svg viewBox="0 0 24 24"><path d="M5.2 0 .2 18.9 18.8 24 23.8 5.1 5.2 0zm8.7 14.4-4.3-1.2 1.2-4.3 4.3 1.2-1.2 4.3z"/></svg>' },
    cashapp: { name: "Cash App", color: "#00D632", placeholder: "https://cash.app/$cashtag", svg: '<svg viewBox="0 0 24 24"><path d="M13.5 6.5c1.2.3 2.1.9 2.7 1.7l1.8-1.8A7.3 7.3 0 0 0 14 4.3V2h-2.5v2.2c-2.5.4-4.2 2-4.2 4.2 0 2.4 1.8 3.5 4.4 4.2 1.9.5 2.6 1.1 2.6 2.1 0 1.1-1.1 1.8-2.6 1.8-1.5 0-2.7-.7-3.4-1.8l-1.9 1.8c1 1.3 2.4 2.1 4.2 2.4V21H13v-2.1c2.7-.4 4.5-2.1 4.5-4.5 0-2.5-1.7-3.6-4.5-4.3-1.8-.5-2.5-1-2.5-1.9 0-.9.9-1.7 3-1.7z"/></svg>' },
    twitch: { name: "Twitch", color: "#9146FF", placeholder: "https://twitch.tv/username", svg: '<svg viewBox="0 0 24 24"><path d="M4.3 2 2 6v14h5v2h3l2-2h4l6-6V2H4.3zm15.7 11-3 3h-5l-2.5 2.5V16H6V4h14v9zm-4-6h-2v5h2V7zm-5 0H9v5h2V7z"/></svg>' },
    reddit: { name: "Reddit", color: "#FF4500", placeholder: "https://reddit.com/u/username", svg: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm5.8 11.4c.1.3.1.6.1.9 0 2.7-3.1 4.9-6.9 4.9s-6.9-2.2-6.9-4.9c0-.3 0-.6.1-.9a1.7 1.7 0 0 1-.8-1.4 1.7 1.7 0 0 1 2.9-1.2 8.4 8.4 0 0 1 4.5-1.4l.9-4 2.8.6a1.2 1.2 0 1 1-.3 1.1l-1.9-.4-.6 2.8a8.4 8.4 0 0 1 4.4 1.4 1.7 1.7 0 0 1 2.9 1.2c0 .6-.3 1.1-.8 1.3z"/></svg>' },
    steam: { name: "Steam", color: "#66C0F4", placeholder: "https://steamcommunity.com/id/...", svg: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-9.9 8.5l5.3 2.2a2.8 2.8 0 0 1 1.6-.5l2.4-3.5a3.8 3.8 0 1 1 3.8 3.8h-.1l-3.4 2.4a2.8 2.8 0 0 1-5.5.7L2.4 14A10 10 0 1 0 12 2z"/></svg>' },
    kick: { name: "Kick", color: "#53FC18", placeholder: "https://kick.com/username", svg: '<svg viewBox="0 0 24 24"><path d="M4 3h5v6l5-6h6l-6.5 7.5L20 21h-6l-5-6.5V21H4V3z"/></svg>' },
    pinterest: { name: "Pinterest", color: "#E60023", placeholder: "https://pinterest.com/username", svg: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-3.6 19.3c-.1-.8-.2-2 0-2.9l1.3-5.4s-.3-.7-.3-1.6c0-1.5.9-2.6 2-2.6.9 0 1.4.7 1.4 1.5 0 .9-.6 2.3-.9 3.6-.3 1.1.5 2 1.6 2 1.9 0 3.4-2 3.4-4.9 0-2.6-1.8-4.4-4.5-4.4-3 0-4.8 2.3-4.8 4.6 0 .9.4 1.9.8 2.4.1.1.1.2.1.3l-.3 1.2c0 .2-.2.2-.4.1-1.3-.6-2.1-2.5-2.1-4 0-3.3 2.4-6.3 6.9-6.3 3.6 0 6.4 2.6 6.4 6 0 3.6-2.3 6.5-5.4 6.5-1.1 0-2.1-.6-2.4-1.2l-.7 2.5c-.2.9-.9 2.1-1.3 2.8A10 10 0 1 0 12 2z"/></svg>' },
    facebook: { name: "Facebook", color: "#1877F2", placeholder: "https://facebook.com/username", svg: '<svg viewBox="0 0 24 24"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z"/></svg>' },
    threads: { name: "Threads", color: "#FFFFFF", placeholder: "https://threads.net/@username", svg: '<svg viewBox="0 0 24 24"><path d="M12.2 2C6.8 2 3 5.7 3 11.8c0 6.2 3.8 10.2 9.3 10.2 3.7 0 6.4-1.6 7.9-4.3l-1.9-1.1c-1.1 2-3.2 3.2-6 3.2-4.2 0-7-3-7-8 0-4.9 2.8-7.6 6.9-7.6 4.1 0 6.7 2.6 6.7 6.8 0 2.6-1.1 4.1-2.6 4.1-1 0-1.7-.7-1.7-1.9V8.5h-2.1v1.2a3.7 3.7 0 0 0-2.8-1.3c-2.2 0-3.9 1.8-3.9 4.3s1.7 4.3 3.9 4.3c1.3 0 2.4-.6 3-1.5.5 1.1 1.5 1.7 2.9 1.7 2.7 0 4.7-2.2 4.7-6.1C21.1 5.6 17.5 2 12.2 2zm-1.4 13c-1.2 0-2.1-.9-2.1-2.3s.9-2.3 2.1-2.3 2.1.9 2.1 2.3-.9 2.3-2.1 2.3z"/></svg>' },
    patreon: { name: "Patreon", color: "#FF424D", placeholder: "https://patreon.com/username", svg: '<svg viewBox="0 0 24 24"><path d="M14.8 3a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM3 3h3.2v18H3V3z"/></svg>' },
    bitcoin: { name: "Bitcoin", color: "#F7931A", placeholder: "bitcoin:your_wallet_address", svg: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm2.4 10.7c.9.4 1.4 1.1 1.2 2.3-.2 1.4-1.3 2.1-3.1 2.2v1.6h-1.2v-1.6h-1v1.6H9.1v-1.6H7.2l.3-1.4h.9c.4 0 .5-.2.5-.5V9c0-.3-.2-.5-.6-.5h-.8V7.2h1.9V5.6h1.2v1.6h1V5.6h1.2v1.6c1.6.2 2.6.9 2.5 2.2-.1 1-.6 1.6-1.4 1.9l.5 1.4z"/></svg>' },
    ethereum: { name: "Ethereum", color: "#8C8C8C", placeholder: "0xYourEthereumAddress", svg: '<svg viewBox="0 0 24 24"><path d="M12 2 5.5 12.2 12 16l6.5-3.8L12 2zm0 15.6L5.5 13.8 12 22l6.5-8.2-6.5 3.8z"/></svg>' },
    solana: { name: "Solana", color: "#9945FF", placeholder: "YourSolanaAddress", svg: '<svg viewBox="0 0 24 24"><path d="M5 6h15l-2 3H3l2-3zm14 5H4l2 3h15l-2-3zM5 16h15l-2 3H3l2-3z"/></svg>' },
    email: { name: "Email", color: "#FFFFFF", placeholder: "mailto:you@domain.com", svg: '<svg viewBox="0 0 24 24"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg>' },
    website: { name: "Add Custom URL", color: "#C084FC", placeholder: "https://your-link.com", svg: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1 17.9A8 8 0 0 1 4.1 13H7c.2 2.5 1.1 4.8 2.5 6.5l1.5.4zm0-3.9c-1.1-1.3-1.8-3-2-5h2v5zm0-7H9c.2-2 .9-3.7 2-5v5zm2 10.9V16h2c-.2 2-.9 3.7-2 3.9zm0-5.9V9h2c.2 1.6.2 3.4 0 5h-2zm0-7V4.1c1.1.2 1.8 1.9 2 3.9h-2zm3.5 12.5A12 12 0 0 0 19 13h2.9a8 8 0 0 1-5.4 6.5zM19 11a12 12 0 0 0-2.5-6.5A8 8 0 0 1 21.9 11H19z"/></svg>' }
  };

  // Built-in crisp SVGs so offline & first load never show broken images
  ns.DEFAULT_AVATAR_SVG = "data:image/svg+xml;utf8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">' +
    '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e293b"/><stop offset="100%" stop-color="#0f172a"/></linearGradient></defs>' +
    '<rect width="200" height="200" fill="url(#g)"/>' +
    '<circle cx="100" cy="78" r="34" fill="#cbd5e1"/>' +
    '<path d="M42 182c6-34 30-52 58-52s52 18 58 52" fill="#94a3b8"/>' +
    '</svg>'
  );

  ns.DEFAULT_DISCORD_AVATAR_SVG = "data:image/svg+xml;utf8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">' +
    '<rect width="120" height="120" fill="#2b2d31"/>' +
    '<circle cx="60" cy="48" r="22" fill="#f472b6"/>' +
    '<rect x="26" y="76" width="68" height="44" rx="18" fill="#38bdf8"/>' +
    '</svg>'
  );

  ns.DEFAULT_BG_SVG = "data:image/svg+xml;utf8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900">' +
    '<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#27292e"/><stop offset="55%" stop-color="#181a1f"/><stop offset="100%" stop-color="#0d0e11"/></linearGradient></defs>' +
    '<rect width="1600" height="900" fill="url(#sky)"/>' +
    '<path d="M0 900 L0 480 Q180 410 340 490 T720 460 T1140 500 T1600 430 L1600 900 Z" fill="#121316"/>' +
    '<rect x="1080" y="210" width="520" height="690" fill="#1b1d22" opacity="0.65"/>' +
    '<line x1="1080" y1="210" x2="1080" y2="900" stroke="#333740" stroke-width="4"/>' +
    '</svg>'
  );

  ns.TEMPLATES = [
    {
      id: "tien-electric",
      title: "tien! — Electric Blue & Rain",
      desc: "Dark glass card, Silkscreen pixel font, wavy blue lightning avatar ring & rain drizzle.",
      patch: {
        nameFont: "'Silkscreen', monospace",
        bodyFont: "'Silkscreen', monospace",
        bgEffect: "rain",
        avatarEffect: "electric-blue",
        nameEffect: "glow",
        cardEffect: "tilt-3d",
        cardOpacity: 62,
        cardBlur: 18,
        textColor: "#ffffff",
        iconColor: "#ffffff"
      }
    },
    {
      id: "cyber-purple",
      title: "Cyberpunk Violet Matrix",
      desc: "Purple lightning frame, Orbitron display font, RGB glitch text & Matrix code rain.",
      patch: {
        nameFont: "'Orbitron', sans-serif",
        bodyFont: "'JetBrains Mono', monospace",
        bgEffect: "matrix",
        avatarEffect: "electric-purple",
        nameEffect: "glitch",
        cardEffect: "pulse-border",
        cardOpacity: 70,
        cardBlur: 22,
        textColor: "#e9d5ff",
        iconColor: "#c084fc"
      }
    },
    {
      id: "sakura-frost",
      title: "Sakura Moonlight Glass",
      desc: "Falling cherry blossom petals, pure white angel halo & soft floating display title.",
      patch: {
        nameFont: "'Playfair Display', serif",
        bodyFont: "'Space Grotesk', sans-serif",
        bgEffect: "sakura",
        avatarEffect: "angel-halo",
        nameEffect: "float",
        cardEffect: "glass-shimmer",
        cardOpacity: 55,
        cardBlur: 24,
        textColor: "#fbcfe8",
        iconColor: "#f9a8d4"
      }
    },
    {
      id: "crimson-inferno",
      title: "Inferno RGB Pro",
      desc: "Blazing fire avatar ring, rainbow flow typography & starfield shooting meteors.",
      patch: {
        nameFont: "'Syne', sans-serif",
        bodyFont: "'Outfit', sans-serif",
        bgEffect: "starfield",
        avatarEffect: "fire-ring",
        nameEffect: "rainbow",
        cardEffect: "tilt-3d",
        cardOpacity: 68,
        cardBlur: 16,
        textColor: "#ffffff",
        iconColor: "#fb923c"
      }
    }
  ];

  ns.createDefaultProfile = function (username = "tien", overrides = {}) {
    return {
      id: "prof_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      username: username,
      name: username === "tien" ? "tien!" : username,
      bio: username === "tien" ? "nice." : "",
      badge: username === "tien" ? "?" : "",
      location: "HCM",
      likes: 0,
      views: username === "tien" ? 2 : 0,
      avatarUrl: ns.DEFAULT_AVATAR_SVG,
      bgUrl: ns.DEFAULT_BG_SVG,
      bgType: "image",
      cursorUrl: "",
      cardOpacity: 62,
      cardBlur: 18,
      bgDim: 42,
      nameFont: "'Silkscreen', monospace",
      bodyFont: "'Silkscreen', monospace",
      nameSize: 36,
      accentColor: "#1b1b1b",
      textColor: "#ffffff",
      bgColor: "#080808",
      iconColor: "#ffffff",
      profileGradient: false,
      glowUsername: true,
      glowSocials: true,
      glowBadges: true,
      bgEffect: "rain",
      avatarEffect: "electric-blue",
      nameEffect: "glow",
      cardEffect: "tilt-3d",
      equippedBadges: username === "tien" ? ["verified"] : [],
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
        avatarUrl: ns.DEFAULT_DISCORD_AVATAR_SVG,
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
      },
      ...overrides
    };
  };
})(window.BioStudio);
