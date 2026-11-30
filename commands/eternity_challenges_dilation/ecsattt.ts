import { ChatInputCommandInteraction, italic, MessageFlags, SlashCommandBuilder, userMention } from "discord.js";
import { isUserHelper, pluralise, quantify } from "@/utils/utils_commands";
import { Command } from "@/types/Commands/Command";
import { ecsAtTTAmount } from "@/utils/game_data/recommended_time_study_paths";
import { enumerate } from "@/utils/utils_formatting";

export default new Command({
  data: new SlashCommandBuilder()
    .setName("ecsattt")
    .setDescription("Provides a list of the recommended Eternity Challenge completions at a given Time Theorem amount")
    .addIntegerOption(option =>
      option.setName("total-time-theorems").setDescription("your total time theorems").setRequired(true).setMinValue(1)
    )
    .addUserOption(option =>
      option
        .setName("target")
        .setDescription("(Optional) what user would you like to show the information to?")
        .setRequired(false)
    ),
  execute: (interaction: ChatInputCommandInteraction) => {
    if (!interaction) return;

    const timeTheorems = interaction.options.getInteger("total-time-theorems", true);
    const response = ecsAtTTAmount(timeTheorems);

    const target = interaction.options.getUser("target");
    const targetString = target ? `${italic(`Suggested for ${userMention(target.id)}`)}\n` : "";

    const content = `${targetString}
At ${quantify("total Time Theorem", timeTheorems, false)}, you should have: ${response.completions}
${response.nextECs.length > 0 ? `Next recommended ${pluralise("Eternity Challenge", response.nextECs.length)}: ${enumerate(response.nextECs)} at ${response.nextChallengeTT} total Time Theorems` : ""}`;

    interaction.reply({
      content,
      flags: isUserHelper(interaction) ? undefined : MessageFlags.Ephemeral
    });
  }
});
