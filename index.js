const { Client, GatewayIntentBits, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, PermissionFlagsBits } = require('discord.js');
// هنا ما نحتاج ملف server.js في Glitch لأنه يشتغل تلقائياً لو ضبطنا الإعدادات، بس خله احتياط

const client = new Client({
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent]
});

const CONFIG = {
    ROLES: { DESIGN: "1467246341209067681", CODE: "1467246339946582016" },
    CATS: { DESIGN: "1475705789581885455", CODE: "1475705875938410678" }
};

client.on('ready', () => {
    console.log(`✅ البوت شغال على Glitch: ${client.user.tag}`);
});

client.on('messageCreate', async (m) => {
    if (m.content === '!bahr' && m.member.permissions.has(PermissionFlagsBits.Administrator)) {
        const embed = new EmbedBuilder()
            .setTitle('🌊 منصة بحر | تذاكر مباشرة')
            .setDescription('اضغط الزر لفتح تذكرتك فوراً')
            .setColor('#00fbff');

        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder().setCustomId('d_new').setLabel('تصميم').setStyle(ButtonStyle.Primary),
            new ButtonBuilder().setCustomId('c_new').setLabel('برمجة').setStyle(ButtonStyle.Primary)
        );
        await m.channel.send({ embeds: [embed], components: [row] });
    }
    if (m.content === '!ping') m.reply('Pong! 🏓');
});

client.on('interactionCreate', async (i) => {
    if (!i.isButton()) return;
    await i.reply({ content: '⏳ جاري الفتح...', ephemeral: true });

    let s = { 'd_new': { c: CONFIG.CATS.DESIGN, r: CONFIG.ROLES.DESIGN, t: 'تصميم' }, 
              'c_new': { c: CONFIG.CATS.CODE, r: CONFIG.ROLES.CODE, t: 'برمجة' } }[i.customId];

    if (s) {
        const ch = await i.guild.channels.create({
            name: `${s.t}-${i.user.username}`,
            parent: s.c,
            permissionOverwrites: [
                { id: i.guild.id, deny: [PermissionFlagsBits.ViewChannel] },
                { id: i.user.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages] },
                { id: s.r, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages] }
            ]
        });
        await ch.send(`أهلاً ${i.user}، تم فتح قسم ${s.t}.`);
    }
});

client.login(process.env.TOKEN);
