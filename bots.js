// =========================================================================
// BAZA BOTÓW DISCORD — TUTAJ DODAJESZ NOWE BOTY
// Priorytety:
//   3 = Nasz bot (zawsze na górze, złote wyróżnienie)
//   2 = Polecany / Fajny bot
//   1 = Zwykły bot
// =========================================================================

const BOTS = [
    // --- PRIORYTET 3: NASZE BOTY ---
    // Tutaj dodasz swoje autorskie boty (np. Lemur Bot, Radio MAJ itp.)

    // --- PRIORYTET 2: POLECANE BOTY ---
    {
        title: "Dyno",
        description: "Klasyczny i niezawodny bot do moderacji, automodu, logów oraz powitań nowych użytkowników na serwerze.",
        inviteUrl: "https://dyno.gg/invite",
        priority: 2,
        category: "Moderacja",
        tags: ["dyno", "moderacja", "automod", "powitania", "logi", "polecany"]
    },

    // --- PRIORYTET 1: ZWYKŁE BOTY ---
    {
        title: "Jockie Music",
        description: "Popularny bot muzyczny pozwalający na puszczanie muzyki z wielu źródeł jednocześnie.",
        inviteUrl: "https://www.jockiemusic.com/",
        priority: 1,
        category: "Muzyka",
        tags: ["jockie", "music", "muzyka", "voice"]
    },
    {
        title: "Ticket Tool",
        description: "Wygodny system zgłoszeń (ticketów) dla administracji serwera i supportu.",
        inviteUrl: "https://discord.com/oauth2/authorize?client_id=557628352828014614&scope=bot%20applications.commands",
        priority: 1,
        category: "Administracja",
        tags: ["ticket", "tool", "pomoc", "support", "moderacja"]
    },
    {
        title: "Statbot",
        description: "Zaawansowane statystyki serwera, aktywności kanałów głosowych i tekstowych.",
        inviteUrl: "https://statbot.net/",
        priority: 1,
        category: "Statystyki",
        tags: ["statbot", "statystyki", "aktywność"]
    }
];
