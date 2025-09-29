import { Client } from "discord.js";
import { config } from "./config";
import { commands } from "./commands";
import { deployCommands } from "./deploy-commands";

const client = new Client({
  intents: ["Guilds", "GuildMessages", "DirectMessages"],
});
client.once("ready", async () => {
  console.log("Discord bot is ready! 🤖");
  // redeploy for all servers or globally
  for (const [id] of client.guilds.cache) {
    await deployCommands({ guildId: id });
  }
});

client.on("guildCreate", async (guild) => {
  await deployCommands({ guildId: guild.id });
});

client.on("interactionCreate", async (interaction) => {
  // ✅ Slash commands only
  if (!interaction.isChatInputCommand()) return;

  const { commandName } = interaction;

  const command = commands[commandName as keyof typeof commands];
  if (command) {
    await command.execute(interaction); // now correctly typed
  }
});

client.login(config.DISCORD_TOKEN);
