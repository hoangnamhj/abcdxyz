/* =========================================================
   DISCORD.JS — Kết nối Lanyard API đồng bộ trạng thái Discord thật
   ========================================================= */

window.BioStudio = window.BioStudio || {};

(function (ns) {
  ns.DiscordSync = {
    pollTimer: null,
    lastFetchedId: null,

    async fetchLanyard(userId) {
      const cleanId = (userId || "").trim();
      if (!/^\d{17,20}$/.test(cleanId)) {
        return { ok: false, message: "Discord User ID phải gồm 17–20 chữ số." };
      }

      try {
        const res = await fetch(`https://api.lanyard.rest/v1/users/${cleanId}`);
        const json = await res.json();

        if (!res.ok || !json.success || !json.data) {
          return {
            ok: false,
            message: "Không tìm thấy ID trên Lanyard (tài khoản cần vào server discord.gg/lanyard)."
          };
        }

        const d = json.data;
        const user = d.discord_user || {};
        const avatarHash = user.avatar;
        const avatarUrl = avatarHash
          ? `https://cdn.discordapp.com/avatars/${user.id}/${avatarHash}.${avatarHash.startsWith("a_") ? "gif" : "png"}?size=128`
          : `https://cdn.discordapp.com/embed/avatars/${Number(user.discriminator || 0) % 5}.png`;

        // Determine richest activity text
        let activityText = "Offline";
        if (d.listening_to_spotify && d.spotify) {
          activityText = `Listening to ${d.spotify.song} — ${d.spotify.artist}`;
        } else if (Array.isArray(d.activities) && d.activities.length > 0) {
          const custom = d.activities.find((a) => a.type === 4);
          const playing = d.activities.find((a) => a.type !== 4);
          if (playing) {
            activityText = `${playing.name}${playing.details ? ": " + playing.details : ""}`;
          } else if (custom && custom.state) {
            activityText = custom.state;
          } else {
            activityText = this.formatStatusLabel(d.discord_status);
          }
        } else {
          activityText = this.formatStatusLabel(d.discord_status);
        }

        return {
          ok: true,
          data: {
            username: user.global_name || user.username || "Discord User",
            status: d.discord_status || "offline",
            activity: activityText,
            avatarUrl: avatarUrl,
            btnUrl: `https://discord.com/users/${user.id}`
          }
        };
      } catch (err) {
        return {
          ok: false,
          message: "Lỗi kết nối mạng tới Lanyard API."
        };
      }
    },

    formatStatusLabel(status) {
      const map = {
        online: "Online",
        idle: "Idle — Away",
        dnd: "Do Not Disturb",
        offline: "Offline"
      };
      return map[status] || "Offline";
    },

    startAutoPoll(getProfileFn, onUpdatedFn) {
      if (this.pollTimer) clearInterval(this.pollTimer);
      this.pollTimer = setInterval(async () => {
        const prof = getProfileFn();
        if (!prof || prof.discord.mode !== "lanyard" || !prof.discord.userId) return;
        const result = await this.fetchLanyard(prof.discord.userId);
        if (result.ok) {
          Object.assign(prof.discord, result.data);
          onUpdatedFn(prof);
        }
      }, 15000);
    }
  };
})(window.BioStudio);
