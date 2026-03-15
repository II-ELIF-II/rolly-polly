import { ChatInputCommandInteraction, SlashCommandBuilder } from "discord.js";

export const data = new SlashCommandBuilder()
  .setName("flip")
  .setDescription("Flips a coin!");

export async function execute(interaction: ChatInputCommandInteraction) {
  // Randomly choose between heads and tails
  const result = Math.random() < 0.5 ? "Heads" : "Tails";

  await interaction.reply(`🪙 You flipped: **${result}**`);
}
