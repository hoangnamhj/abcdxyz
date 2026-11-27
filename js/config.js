(function () {
  window.BioStudio = window.BioStudio || {};

  const SOCIAL_PLATFORMS = {
    discord: { label: "Discord", baseUrl: "https://discord.com/users/", placeholder: "User ID hoặc link mời" },
    roblox: { label: "Roblox", baseUrl: "https://www.roblox.com/users/", placeholder: "User ID hoặc URL" },
    tiktok: { label: "TikTok", baseUrl: "https://www.tiktok.com/@", placeholder: "username" },
    facebook: { label: "Facebook", baseUrl: "https://facebook.com/", placeholder: "username" },
    youtube: { label: "YouTube", baseUrl: "https://youtube.com/@", placeholder: "handle" },
    spotify: { label: "Spotify", baseUrl: "https://open.spotify.com/user/", placeholder: "user id hoặc link" },
    github: { label: "GitHub", baseUrl: "https://github.com/", placeholder: "username" },
    instagram: { label: "Instagram", baseUrl: "https://instagram.com/", placeholder: "username" },
    x: { label: "X / Twitter", baseUrl: "https://x.com/", placeholder: "username" },
    telegram: { label: "Telegram", baseUrl: "https://t.me/", placeholder: "username" },
    steam: { label: "Steam", baseUrl: "https://steamcommunity.com/id/", placeholder: "custom id" },
    soundcloud: { label: "SoundCloud", baseUrl: "https://soundcloud.com/", placeholder: "username" },
    twitch: { label: "Twitch", baseUrl: "https://twitch.tv/", placeholder: "username" },
    email: { label: "Email", baseUrl: "mailto:", placeholder: "you@example.com" },
    custom: { label: "Website", baseUrl: "https://", placeholder: "domain.com" }
  };

  const BADGE_CATALOG = [
    { id: "verified", label: "Verified" },
    { id: "dev", label: "Developer" },
    { id: "staff", label: "Staff" },
    { id: "owner", label: "Owner" },
    { id: "early", label: "Early" },
    { id: "star", label: "Star" },
    { id: "music", label: "Music" },
    { id: "bug", label: "Hunter" }
  ];

  const FONT_MAP = {
    pixel: '"Silkscreen", monospace',
    sans: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
    mono: '"JetBrains Mono", monospace',
    serif: '"Playfair Display", Georgia, serif'
  };

  const DEFAULT_PROFILE = {
    id: "default",
    slug: "",
    displayName: "",
    bio: "",
    location: "",
    avatar: "",
    views: 0,
    showViews: false,
    badges: [],
    socials: [],
    links: [],
    discord: {
      enabled: false,
      userId: "",
      username: "",
      customStatus: ""
    },
    media: {
      bgType: "none",
      bgUrl: "",
      bgDim: 55,
      bgBlur: 0,
      audioUrl: "",
      audioTitle: "",
      enterEnabled: false,
      enterText: "click to enter..."
    },
    theme: {
      accentColor: "#ffffff",
      cardBg: "#0d0f14",
      cardOpacity: 62,
      cardBlur: 16,
      cardRadius: 20,
      font: "pixel",
      nameFx: "none",
      particleFx: "none",
      cursorFx: "none",
      cardTilt: true
    }
  };

  window.BioStudio.Config = {
    SOCIAL_PLATFORMS,
    BADGE_CATALOG,
    FONT_MAP,
    DEFAULT_PROFILE
  };
})();
