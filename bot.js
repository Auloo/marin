import { Client, GatewayIntentBits, Partials, ActionRowBuilder, ButtonBuilder, ButtonStyle, Events, REST, Routes, SlashCommandBuilder, InteractionType } from 'discord.js';
import dotenv from 'dotenv';
dotenv.config();

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.DirectMessages],
  partials: [Partials.Channel],
});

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

// برای ثبت کامندها  
async function registerCommands() {
  const rest = new REST({ version: '10' }).setToken(process.env.TOKEN);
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
}

// دیتای بات
const coffeeRecipes = {
  l: "لاته: اسپرسو + شیر بخار داده شده + کف شیر",
  ch: "هات چاکلت: شکلات داغ با شیر و خامه",
  n: "نسکافه: پودر نسکافه + آب داغ + شکر به دلخواه",
};

const videoIdeas = [
  "ساخت قلعه غول پیکر در ماینکرفت",
  "صد روز در ماینکرفت با قوانین سختگیرانه",
  "آموزش رید استون پیشرفته",
  "تور در شهر ساخته شده توسط طرفداران",
];

const musics = [
  "Stay - The Kid LAROI & Justin Bieber",
  "Blinding Lights - The Weeknd",
  "Peaches - Justin Bieber",
  "Bad Habits - Ed Sheeran",
];

const auloSkinUrl = 'https://crafatar.com/skins/your-skin-uuid-or-url-here';

// هِندل دکمه‌های coffee
client.on(Events.InteractionCreate, async interaction => {
  if (!interaction.isButton()) return;
  if (interaction.customId === 'coffee_l') {
    await interaction.reply({ content: coffeeRecipes.l, ephemeral: true });
  } else if (interaction.customId === 'coffee_ch') {
    await interaction.reply({ content: coffeeRecipes.ch, ephemeral: true });
  } else if (interaction.customId === 'coffee_n') {
    await interaction.reply({ content: coffeeRecipes.n, ephemeral: true });
  }
});

client.on(Events.InteractionCreate, async interaction => {
  if (!interaction.isChatInputCommand()) return;

  const { commandName } = interaction;

  if (commandName === 'coffee') {
    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId('coffee_l')
        .setLabel('لاته')
        .setStyle(ButtonStyle.Primary),
      new ButtonBuilder()
        .setCustomId('coffee_ch')
        .setLabel('هات چاکلت')
        .setStyle(ButtonStyle.Success),
      new ButtonBuilder()
        .setCustomId('coffee_n')
        .setLabel('نسکافه')
        .setStyle(ButtonStyle.Danger),
    );
    await interaction.reply({ content: 'کدوم رسپی قهوه رو میخوای؟', components: [row] });
  }

  else if (commandName === 'videoidia') {
    const idea = videoIdeas[Math.floor(Math.random() * videoIdeas.length)];
    await interaction.reply({ content: `ایده رندوم ویدیوی ماینکرفت: **${idea}**` });
  }

  else if (commandName === 'r') {
    let min = interaction.options.getInteger('min') ?? 0;
    let max = interaction.options.getInteger('max');
    if (min > max) [min, max] = [max, min]; // Swap if min > max
    const randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
    await interaction.reply({ content: `عدد رندوم انتخاب شده: **${randomNum}**` });
  }

  else if (commandName === 'aulo') {
    if (interaction.options.getSubcommand() === 'skin') {
      try {
        await interaction.user.send({ content: `اسکین علی جان: ${auloSkinUrl}` });
        await interaction.reply({ content: 'اسکین برات دایرکت شد! 📩', ephemeral: true });
      } catch {
        await interaction.reply({ content: 'نمیتونم به دایرکتت پیام بدم، لطفا دایرکتت رو باز کن.', ephemeral: true });
      }
    }
  }

  else if (commandName === 'music') {
    const music = musics[Math.floor(Math.random() * musics.length)];
    await interaction.reply({ content: `موزیک پیشنهادی رندوم: **${music}**` });
  }

  else if (commandName === 'menu') {
    const cmds = commands.map(c => `/${c.name}`).join('\n');
    await interaction.reply({ content: `لیست کامندها:\n${cmds}` });
  }
});

client.once(Events.ClientReady, () => {
  console.log(`بات آماده است! لاگین شد به عنوان ${client.user.tag}`);
});

client.login(process.env.TOKEN);

// ثبت کامندها رو به صورت دستی اجرا کن یک بار (یا توی یک فایل جدا)  
// registerCommands();
