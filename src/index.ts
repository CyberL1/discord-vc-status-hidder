import { joinVoiceChannel } from "@discordjs/voice";
import { Client } from "discord.js";
import "dotenv/config";

const client = new Client({ intents: ["Guilds", "GuildVoiceStates"] });

client.on("clientReady", () => {
  console.log("VC Status hidder ready");
});

client.on("voiceStateUpdate", async (_, newState) => {
  if (!newState.channel || !newState.channelId) {
    return;
  }

  if (!newState.channel.members) {
    return;
  }

  if (newState.channel.members.size > 1) {
    return;
  }

  const connection = await joinVoiceChannel({
    adapterCreator: newState.guild.voiceAdapterCreator,
    channelId: newState.channelId,
    guildId: newState.guild.id,
  });

  await client.rest.put(`/channels/${newState.channelId}/voice-status`, {
    body: { status: "_ _" },
  });

  connection.destroy();
});

client.login(process.env.DISCORD_BOT_TOKEN);
