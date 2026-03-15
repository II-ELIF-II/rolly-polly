import {
  SlashCommandBuilder,
  ChatInputCommandInteraction, // ✅ correct type for slash commands
} from "discord.js";

// Map die names to number of sides
const diceMap: Record<string, number> = {
  d4: 4,
  d6: 6,
  d8: 8,
  d10: 10,
  d12: 12,
  d20: 20,
  d100: 100,
};

function rollDie(sides: number): number {
  return Math.floor(Math.random() * sides) + 1;
}

export const data = new SlashCommandBuilder()
  .setName("roll")
  .setDescription("Roll a dice of your choice.")
  .addStringOption((option) =>
    option
      .setName("die")
      .setDescription("Choose a die to roll")
      .setRequired(true)
      .addChoices(
        { name: "d4", value: "d4" },
        { name: "d6", value: "d6" },
        { name: "d8", value: "d8" },
        { name: "d10", value: "d10" },
        { name: "d12", value: "d12" },
        { name: "d20", value: "d20" },
        { name: "d100", value: "d100" }
      )
  );

export async function execute(interaction: ChatInputCommandInteraction) {
  const die = interaction.options.getString("die", true);
  const sides = diceMap[die];

  const result = rollDie(sides);
  await interaction.reply(
    `🎲 You rolled a **${result}** on a **${die}** (1-${sides})`
  );
}
