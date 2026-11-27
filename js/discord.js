(function () {
  window.BioStudio = window.BioStudio || {};

  let pollTimer = null;
  let lastFetchedId = "";

  function stopPolling() {
    if (pollTimer) {
      clearInterval(pollTimer);
      pollTimer = null;
    }
  }

  function formatActivity(data) {
    if (data.listening_to_spotify && data.spotify) {
      return "Listening to " + data.spotify.song + " — " + data.spotify.artist;
    }
    const activities = Array.isArray(data.activities) ? data.activities : [];
    const custom = activities.find((a) => a.type === 4 && a.state);
    const game = activities.find((a) => a.type !== 4);

    if (game) {
      return (game.type === 2 ? "Listening to " : "Playing ") + game.name + (game.details ? " (" + game.details + ")" : "");
    }
    if (custom) {
      return (custom.emoji && custom.emoji.name ? custom.emoji.name + " " : "") + custom.state;
    }
    const map = {
      online: "Online",
      idle: "Idle",
      dnd: "Do Not Disturb",
      offline: "Offline"
    };
    return map[data.discord_status] || "Offline";
  }

  async function fetchLanyard(userId, fallbackConfig) {
    const box = document.getElementById("discord-box");
    const avatarEl = document.getElementById("discord-avatar");
    const badgeEl = document.getElementById("discord-status-badge");
    const userEl = document.getElementById("discord-username");
    const actEl = document.getElementById("discord-activity");
    const cardStatusDot = document.getElementById("avatar-status-dot");

    if (!userId || !/^\d{17,20}$/.test(userId.trim())) {
      userEl.textContent = fallbackConfig.username || "Discord";
      actEl.textContent = fallbackConfig.customStatus || "Nhập Discord User ID hợp lệ để đồng bộ";
      badgeEl.className = "discord-status-badge offline";
      cardStatusDot.classList.add("hidden");
      return;
    }

    try {
      const res = await fetch("https://api.lanyard.rest/v1/users/" + encodeURIComponent(userId.trim()));
      const json = await res.json();
      if (!json.success || !json.data) {
        throw new Error("User not monitored by Lanyard");
      }
      const d = json.data;
      const u = d.discord_user;
      const status = d.discord_status || "offline";

      const avatarUrl = u.avatar
        ? "https://cdn.discordapp.com/avatars/" + u.id + "/" + u.avatar + "." + (u.avatar.startsWith("a_") ? "gif" : "png") + "?size=128"
        : "https://cdn.discordapp.com/embed/avatars/0.png";

      avatarEl.src = avatarUrl;
      userEl.textContent = u.global_name || u.username || fallbackConfig.username || "Discord User";
      actEl.textContent = fallbackConfig.customStatus || formatActivity(d);

      badgeEl.className = "discord-status-badge " + status;
      cardStatusDot.className = "avatar-status-dot " + status;
      box.classList.remove("hidden");
    } catch (err) {
      userEl.textContent = fallbackConfig.username || "Discord User";
      actEl.textContent = fallbackConfig.customStatus || "Chưa kết nối Lanyard (hoặc ID chưa tham gia server Lanyard)";
      badgeEl.className = "discord-status-badge offline";
      cardStatusDot.classList.add("hidden");
    }
  }

  function syncDiscord(discordCfg) {
    const box = document.getElementById("discord-box");
    const cardStatusDot = document.getElementById("avatar-status-dot");

    if (!discordCfg || !discordCfg.enabled) {
      stopPolling();
      lastFetchedId = "";
      box.classList.add("hidden");
      cardStatusDot.classList.add("hidden");
      return;
    }

    box.classList.remove("hidden");
    const id = (discordCfg.userId || "").trim();

    if (id !== lastFetchedId) {
      stopPolling();
      lastFetchedId = id;
      fetchLanyard(id, discordCfg);
      if (/^\d{17,20}$/.test(id)) {
        pollTimer = setInterval(() => fetchLanyard(id, discordCfg), 20000);
      }
    } else if (!/^\d{17,20}$/.test(id)) {
      document.getElementById("discord-username").textContent = discordCfg.username || "Discord";
      document.getElementById("discord-activity").textContent = discordCfg.customStatus || "Chưa nhập Discord User ID";
    }
  }

  window.BioStudio.Discord = {
    syncDiscord,
    stopPolling
  };
})();
