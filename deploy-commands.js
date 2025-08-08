import { REST, Routes, SlashCommandBuilder } from 'discord.js';
import dotenv from 'dotenv';
dotenv.config();

const commands = [
  new SlashCommandBuilder().setName('coffee').setDescription('دکمه‌های رسپی قهوه'),
  new SlashCommandBuilder().setName('videoidia').setDescription('ایده رندوم ویدیوی ماینکرفت'),
  new SlashCommandBuilder()
    .setName('r')
    .setDescription('رندوم عدد')
    .addIntegerOption(opt => opt.setName('max').setDescription('حداکثر عدد').setRequired(true))
    .addIntegerOption(opt => opt.setName('min').setDescription('حداقل عدد').setRequired(false)),
  new SlashCommandBuilder().setName('aulo').setDescription('اسکین علی').addSubcommand(sub => sub.setName('skin').setDescription('دریافت اسکین من')),
  new SlashCommandBuilder().setName('music').setDescription('موزیک رندوم پیشنهاد میده'),
  new SlashCommandBuilder().setName('menu').setDescription('نمایش لیست کامندها'),
].map(cmd => cmd.toJSON());

const rest = new REST({ version: '10' }).setToken(process.env.TOKEN);

(async () => {
  try {
    console.log('شروع ثبت کامندها...');
    await rest.put(
      Routes.applicationCommands(process.env.CLIENT_ID),
      { body: commands },
    );
    console.log('کامندها ثبت شدند!');
  } catch (error) {
    console.error(error);
  }
})();
