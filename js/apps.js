/* ============================================================
   The drawer's contents.
   icon  : Simple Icons slug (https://simpleicons.org)
   color : tile colour
   tint  : logo colour on the tile, white by default
   cat   : social | chat | video | music | work
   ============================================================ */

export const CATEGORIES = [
  { id: "all", name: "All" },
  { id: "social", name: "Social" },
  { id: "chat", name: "Chat" },
  { id: "video", name: "Video" },
  { id: "music", name: "Music" },
  { id: "work", name: "Work" },
];

export const APPS = [
  // Social
  { id: "facebook", name: "Facebook", icon: "facebook", color: "#1877F2", cat: "social", url: "https://www.facebook.com" },
  { id: "instagram", name: "Instagram", icon: "instagram", color: "#E4405F", cat: "social", url: "https://www.instagram.com" },
  { id: "x", name: "X", icon: "x", color: "#0A0A0A", cat: "social", url: "https://x.com" },
  { id: "threads", name: "Threads", icon: "threads", color: "#0A0A0A", cat: "social", url: "https://www.threads.com" },
  { id: "reddit", name: "Reddit", icon: "reddit", color: "#FF4500", cat: "social", url: "https://www.reddit.com" },
  { id: "linkedin", name: "LinkedIn", icon: "linkedin", color: "#0A66C2", cat: "social", url: "https://www.linkedin.com" },
  { id: "pinterest", name: "Pinterest", icon: "pinterest", color: "#BD081C", cat: "social", url: "https://www.pinterest.com" },
  { id: "snapchat", name: "Snapchat", icon: "snapchat", color: "#FFFC00", tint: "#111111", cat: "social", url: "https://web.snapchat.com" },
  { id: "bluesky", name: "Bluesky", icon: "bluesky", color: "#0285FF", cat: "social", url: "https://bsky.app" },
  { id: "mastodon", name: "Mastodon", icon: "mastodon", color: "#6364FF", cat: "social", url: "https://mastodon.social" },
  { id: "tumblr", name: "Tumblr", icon: "tumblr", color: "#36465D", cat: "social", url: "https://www.tumblr.com" },
  { id: "vk", name: "VK", icon: "vk", color: "#0077FF", cat: "social", url: "https://vk.com" },
  { id: "quora", name: "Quora", icon: "quora", color: "#B92B27", cat: "social", url: "https://www.quora.com" },
  { id: "flickr", name: "Flickr", icon: "flickr", color: "#0063DC", cat: "social", url: "https://www.flickr.com" },
  { id: "behance", name: "Behance", icon: "behance", color: "#1769FF", cat: "social", url: "https://www.behance.net" },
  { id: "dribbble", name: "Dribbble", icon: "dribbble", color: "#EA4C89", cat: "social", url: "https://dribbble.com" },

  // Chat
  { id: "whatsapp", name: "WhatsApp", icon: "whatsapp", color: "#25D366", cat: "chat", url: "https://web.whatsapp.com" },
  { id: "messenger", name: "Messenger", icon: "messenger", color: "#00B2FF", cat: "chat", url: "https://www.messenger.com" },
  { id: "telegram", name: "Telegram", icon: "telegram", color: "#26A5E4", cat: "chat", url: "https://web.telegram.org/a/" },
  { id: "discord", name: "Discord", icon: "discord", color: "#5865F2", cat: "chat", url: "https://discord.com/app" },
  { id: "element", name: "Element", icon: "element", color: "#0DBD8B", cat: "chat", url: "https://app.element.io" },
  { id: "signal", name: "Signal", icon: "signal", color: "#3A76F0", cat: "chat", url: "https://signal.org" },
  { id: "viber", name: "Viber", icon: "viber", color: "#7360F2", cat: "chat", url: "https://www.viber.com" },
  { id: "line", name: "LINE", icon: "line", color: "#00C300", cat: "chat", url: "https://line.me" },
  { id: "wechat", name: "WeChat", icon: "wechat", color: "#07C160", cat: "chat", url: "https://web.wechat.com" },
  { id: "imo", name: "imo", icon: "imo", color: "#0DBF5F", cat: "chat", url: "https://web.imo.im" },

  // Video
  { id: "youtube", name: "YouTube", icon: "youtube", color: "#FF0000", cat: "video", url: "https://www.youtube.com" },
  { id: "tiktok", name: "TikTok", icon: "tiktok", color: "#0A0A0A", cat: "video", url: "https://www.tiktok.com" },
  { id: "twitch", name: "Twitch", icon: "twitch", color: "#9146FF", cat: "video", url: "https://www.twitch.tv" },
  { id: "vimeo", name: "Vimeo", icon: "vimeo", color: "#1AB7EA", cat: "video", url: "https://vimeo.com" },
  { id: "dailymotion", name: "Dailymotion", icon: "dailymotion", color: "#0D0D0D", cat: "video", url: "https://www.dailymotion.com" },
  { id: "netflix", name: "Netflix", icon: "netflix", color: "#E50914", cat: "video", url: "https://www.netflix.com" },

  // Music
  { id: "spotify", name: "Spotify", icon: "spotify", color: "#1DB954", cat: "music", url: "https://open.spotify.com" },
  { id: "soundcloud", name: "SoundCloud", icon: "soundcloud", color: "#FF5500", cat: "music", url: "https://soundcloud.com" },

  // Work
  { id: "gmail", name: "Gmail", icon: "gmail", color: "#EA4335", cat: "work", url: "https://mail.google.com" },
  { id: "github", name: "GitHub", icon: "github", color: "#181717", cat: "work", url: "https://github.com" },
  { id: "slack", name: "Slack", icon: "slack", color: "#4A154B", cat: "work", url: "https://app.slack.com/client" },
  { id: "medium", name: "Medium", icon: "medium", color: "#0A0A0A", cat: "work", url: "https://medium.com" },
];

/* Extra search words, so “fb”, “insta” or “twitter” still find the app. */
export const ALIASES = {
  facebook: "fb",
  instagram: "insta ig",
  x: "twitter",
  threads: "meta",
  whatsapp: "wa",
  messenger: "msgr fb",
  telegram: "tg",
  linkedin: "li",
  pinterest: "pin",
  snapchat: "snap",
  tiktok: "tt",
  youtube: "yt",
  discord: "dc",
  element: "matrix",
  github: "gh",
  soundcloud: "sc",
};

/* Apps on the pinned rail. */
export const DOCK = ["whatsapp", "youtube", "instagram", "facebook"];
