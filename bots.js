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
        title: "Orpheus",
        description: "Bot muzyczny i radiowy do odtwarzania muzyki na kanałach głosowych.",
        inviteUrl: "",
        priority: 1,
        category: "Muzyka / Radio",
        tags: ["orpheus", "radio", "muzyka", "voice"]
    },
    {
        title: "StartIT",
        description: "Bot społecznościowy i narzędziowy.",
        inviteUrl: "",
        priority: 1,
        category: "Narzędzia",
        tags: ["startit", "narzędzia"]
    },
    {
        title: "Jockie Music",
        description: "Popularny bot muzyczny pozwalający na puszczanie muzyki z wielu źródeł jednocześnie.",
        inviteUrl: "https://www.jockiemusic.com/",
        priority: 1,
        category: "Muzyka",
        tags: ["jockie", "music", "muzyka", "voice"]
    },
    {
        title: "Ballsdex",
        description: "Gra kolekcjonerska na Discordzie — łap, wymieniaj i zbieraj krajokulki.",
        inviteUrl: "",
        priority: 1,
        category: "Gry / Zabawa",
        tags: ["ballsdex", "krajokulki", "countryballs", "gra", "kolekcja"]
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
        title: "DISBOARD",
        description: "Oficjalny bot do podbijania (/bump) i promowania serwera Discord na liście DISBOARD.",
        inviteUrl: "https://disboard.org/",
        priority: 1,
        category: "Promocja",
        tags: ["disboard", "bump", "promocja", "lista"]
    },
    {
        title: "CopyKitten",
        description: "Bot użytkowy do kopiowania i zarządzania elementami serwera.",
        inviteUrl: "",
        priority: 1,
        category: "Narzędzia",
        tags: ["copykitten", "kopiowanie", "narzędzia"]
    },
    {
        title: "Subo",
        description: "Bot wielofunkcyjny na serwer Discord.",
        inviteUrl: "",
        priority: 1,
        category: "Narzędzia",
        tags: ["subo", "narzędzia"]
    },
    {
        title: "Akinator",
        description: "Popularna gra w zgadywanie postaci prosto na czacie Discorda.",
        inviteUrl: "",
        priority: 1,
        category: "Gry / Zabawa",
        tags: ["akinator", "gra", "zabawa", "zgadywanie"]
    },
    {
        title: "Statbot",
        description: "Zaawansowane statystyki serwera, aktywności kanałów głosowych i tekstowych.",
        inviteUrl: "https://statbot.net/",
        priority: 1,
        category: "Statystyki",
        tags: ["statbot", "statystyki", "aktywność"]
    },
    {
        title: "PixxieBot",
        description: "Bot rozrywkowy i społecznościowy na serwer.",
        inviteUrl: "",
        priority: 1,
        category: "Zabawa",
        tags: ["pixxiebot", "zabawa", "rozrywka"]
    }
];
