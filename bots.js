// =========================================================================
// BAZA BOTÓW DISCORD — TUTAJ DODAJESZ NOWE BOTY
// Priorytety:
//   3 = Nasz bot (zawsze na górze, złote wyróżnienie)
//   2 = Polecany / Fajny bot
//   1 = Zwykły bot
// =========================================================================

const BOTS = [
    {
        title: "Lemur Bot",
        description: "Oficjalny bot naszej społeczności: moderacja, system poziomów, logi oraz komendy rozrywkowe.",
        inviteUrl: "https://discord.com/oauth2/authorize?client_id=TUTAJ_ID_BOTA&permissions=8&scope=bot%20applications.commands",
        priority: 3,
        category: "Nasz bot / Multi-tool",
        tags: ["lemur", "szwagiery", "moderacja", "ekonomia", "muzyka", "nasz"]
    },
    {
        title: "Radio MAJ Bot",
        description: "Bot muzyczny i radiowy 24/7. Płynne odtwarzanie muzyki na kanałach głosowych bez lagów.",
        inviteUrl: "https://discord.com/oauth2/authorize?client_id=TUTAJ_ID_BOTA_2&permissions=36700160&scope=bot%20applications.commands",
        priority: 3,
        category: "Muzyka / Radio",
        tags: ["radio", "muzyka", "24/7", "voice", "nasz"]
    },
    {
        title: "Ticket Tool",
        description: "Wygodny system zgłoszeń (ticketów) dla administracji serwera i supportu.",
        inviteUrl: "https://discord.com/oauth2/authorize?client_id=557628352828014614&scope=bot%20applications.commands",
        priority: 2,
        category: "Administracja",
        tags: ["ticket", "pomoc", "support", "moderacja"]
    },
    {
        title: "Dyno",
        description: "Klasyczny bot do podstawowej moderacji, automodu oraz powitań nowych użytkowników.",
        inviteUrl: "https://dyno.gg/invite",
        priority: 1,
        category: "Moderacja",
        tags: ["moderacja", "automod", "powitania", "logi"]
    }
];
