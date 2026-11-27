export const SOCIAL_PLATFORMS = {
  discord: { label: "Discord", baseUrl: "https://discord.com/users/", icon: "discord" },
  roblox: { label: "Roblox", baseUrl: "https://www.roblox.com/users/", icon: "roblox" },
  tiktok: { label: "TikTok", baseUrl: "https://www.tiktok.com/@", icon: "tiktok" },
  facebook: { label: "Facebook", baseUrl: "https://facebook.com/", icon: "facebook" },
  youtube: { label: "YouTube", baseUrl: "https://youtube.com/@", icon: "youtube" },
  spotify: { label: "Spotify", baseUrl: "https://open.spotify.com/user/", icon: "spotify" },
  github: { label: "GitHub", baseUrl: "https://github.com/", icon: "github" },
  custom: { label: "Website", baseUrl: "https://", icon: "link" }
};

export const DEFAULT_PROFILE = {
  id: "default",
  slug: "",
  displayName: "",
  bio: "",
  avatar: "",
  background: "",
  audio: "",
  badges: [],
  socials: [],
  discord: {
    enabled: false,
    userId: "",
    username: "",
    customStatus: ""
  },
  theme: {
    accentColor: "#ffffff",
    cardOpacity: 0.55,
    blur: 14,
    font: "pixel",
    effect: "none"
  }
};
