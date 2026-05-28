export const generateBracket = (teamsArray) => {
    const numTeams = teamsArray.length;
    const numRounds = Math.log2(numTeams);
    const rounds = [];
    let currentMatchId = 1;

    for (let r = 0; r < numRounds; r++) {
        const matchesInRound = numTeams / Math.pow(2, r + 1);
        const seeds = [];

        let title = `Kolo ${r + 1}`;
        if (r === numRounds - 1) title = 'Finále';
        else if (r === numRounds - 2) title = 'Semifinále';
        else if (r === numRounds - 3) title = 'Čtvrtfinále';
        else if (r === numRounds - 4) title = 'Osmifinále';

        for (let m = 0; m < matchesInRound; m++) {
            let teams = [];
            if (r === 0) {
                const team1Data = teamsArray[m * 2];
                const team2Data = teamsArray[m * 2 + 1];

                const t1Name = team1Data?.name || (typeof team1Data === 'string' ? team1Data : `Tým ${m * 2 + 1}`);
                const t2Name = team2Data?.name || (typeof team2Data === 'string' ? team2Data : `Tým ${m * 2 + 2}`);

                const t1Players = team1Data?.players ? [...team1Data.players] : ['', '', '', '', ''];
                const t2Players = team2Data?.players ? [...team2Data.players] : ['', '', '', '', ''];

                teams = [
                    { name: t1Name, score: 0, players: t1Players },
                    { name: t2Name, score: 0, players: t2Players }
                ];
            } else {
                teams = [
                    { name: 'TBD', score: 0, players: ['', '', '', '', ''] },
                    { name: 'TBD', score: 0, players: ['', '', '', '', ''] }
                ];
            }
            seeds.push({ id: currentMatchId++, teams, matchLog: [], schedule: 'Termín neurčen' });
        }
        rounds.push({ title, seeds });
    }

    return rounds;
};

// UKÁZKOVÁ DATA PRO 16 TÝMŮ - FINÁLE ČEKÁ
export const initialTournaments = [
    {
        id: 'worlds-2026-demo',
        name: 'World Championship 2026',
        description: 'Ukázkový turnaj (Čeká se na Grand Finále)',
        format: 5,
        rounds: [
            {
                title: 'Osmifinále',
                seeds: [
                    {
                        id: 1, schedule: 'Pondělí 12. října 14:00',
                        teams: [
                            { name: 'T1', score: 3, players: ['Zeus', 'Oner', 'Faker', 'Gumayusi', 'Keria'] },
                            { name: 'NRG', score: 0, players: ['Dhokla', 'Contractz', 'Palafox', 'FBI', 'IgNar'] }
                        ],
                        matchLog: ['Hra 1 - Výhra: T1 (Stomp za 22 min)', 'Hra 2 - Výhra: T1', 'Hra 3 - Výhra: T1 (Faker masterclass)']
                    },
                    {
                        id: 2, schedule: 'Pondělí 12. října 18:00',
                        teams: [
                            { name: 'BLG', score: 3, players: ['Bin', 'Xun', 'Knight', 'Elk', 'ON'] },
                            { name: 'PSG Talon', score: 1, players: ['Azhi', 'Junjia', 'Maple', 'Betty', 'Woody'] }
                        ],
                        matchLog: ['Hra 1 - Výhra: BLG', 'Hra 2 - Výhra: PSG Talon (Překvapení turnaje!)', 'Hra 3 - Výhra: BLG', 'Hra 4 - Výhra: BLG']
                    },
                    {
                        id: 3, schedule: 'Úterý 13. října 14:00',
                        teams: [
                            { name: 'Gen.G', score: 3, players: ['Kiin', 'Canyon', 'Chovy', 'Peyz', 'Lehends'] },
                            { name: 'Cloud9', score: 0, players: ['Fudge', 'Blaber', 'Jojopyun', 'Berserker', 'Vulcan'] }
                        ],
                        matchLog: ['Hra 1 - Výhra: Gen.G', 'Hra 2 - Výhra: Gen.G (Chovy Yone pentakill)', 'Hra 3 - Výhra: Gen.G']
                    },
                    {
                        id: 4, schedule: 'Úterý 13. října 18:00',
                        teams: [
                            { name: 'G2 Esports', score: 3, players: ['BrokenBlade', 'Yike', 'Caps', 'Hans Sama', 'Mikyx'] },
                            { name: 'Weibo', score: 2, players: ['Zdz', 'Xiaohao', 'Xiaohu', 'Light', 'Crisp'] }
                        ],
                        matchLog: ['Hra 1 - Výhra: Weibo', 'Hra 2 - Výhra: G2 Esports', 'Hra 3 - Výhra: Weibo', 'Hra 4 - Výhra: G2 Esports', 'Hra 5 - Výhra: G2 Esports (Silver Scrapes!)']
                    },
                    {
                        id: 5, schedule: 'Středa 14. října 14:00',
                        teams: [
                            { name: 'JDG', score: 3, players: ['Flandre', 'Kanavi', 'Yagao', 'Ruler', 'Missing'] },
                            { name: 'MAD Lions', score: 0, players: ['Chasy', 'Elyoya', 'Fresskowy', 'Supa', 'Alvaro'] }
                        ],
                        matchLog: ['Hra 1 - Výhra: JDG', 'Hra 2 - Výhra: JDG', 'Hra 3 - Výhra: JDG']
                    },
                    {
                        id: 6, schedule: 'Středa 14. října 18:00',
                        teams: [
                            { name: 'Fnatic', score: 1, players: ['Oscarinin', 'Razork', 'Humanoid', 'Noah', 'Jun'] },
                            { name: 'Dplus KIA', score: 3, players: ['Kingen', 'Lucid', 'ShowMaker', 'Aiming', 'Kellin'] }
                        ],
                        matchLog: ['Hra 1 - Výhra: Dplus KIA', 'Hra 2 - Výhra: Fnatic (Humanoid carry)', 'Hra 3 - Výhra: Dplus KIA', 'Hra 4 - Výhra: Dplus KIA']
                    },
                    {
                        id: 7, schedule: 'Čtvrtek 15. října 14:00',
                        teams: [
                            { name: 'Top Esports', score: 1, players: ['369', 'Tian', 'Creme', 'JackeyLove', 'Meiko'] },
                            { name: 'HLE', score: 3, players: ['Doran', 'Peanut', 'Zeka', 'Viper', 'Delight'] }
                        ],
                        matchLog: ['Hra 1 - Výhra: HLE', 'Hra 2 - Výhra: Top Esports', 'Hra 3 - Výhra: HLE', 'Hra 4 - Výhra: HLE']
                    },
                    {
                        id: 8, schedule: 'Čtvrtek 15. října 18:00',
                        teams: [
                            { name: 'Team Liquid', score: 0, players: ['Impact', 'UmTi', 'APA', 'Yeon', 'CoreJJ'] },
                            { name: 'FlyQuest', score: 3, players: ['Bwipo', 'Inspired', 'Jensen', 'Massu', 'Busio'] }
                        ],
                        matchLog: ['Hra 1 - Výhra: FlyQuest', 'Hra 2 - Výhra: FlyQuest', 'Hra 3 - Výhra: FlyQuest (NA Derby)']
                    }
                ]
            },
            {
                title: 'Čtvrtfinále',
                seeds: [
                    {
                        id: 9, schedule: 'Sobota 17. října 17:00',
                        teams: [
                            { name: 'T1', score: 3, players: ['Zeus', 'Oner', 'Faker', 'Gumayusi', 'Keria'] },
                            { name: 'BLG', score: 1, players: ['Bin', 'Xun', 'Knight', 'Elk', 'ON'] }
                        ],
                        matchLog: ['Hra 1 - Výhra: T1 (Zeus na Jayce dominoval)', 'Hra 2 - Výhra: BLG', 'Hra 3 - Výhra: T1', 'Hra 4 - Výhra: T1']
                    },
                    {
                        id: 10, schedule: 'Neděle 18. října 17:00',
                        teams: [
                            { name: 'Gen.G', score: 3, players: ['Kiin', 'Canyon', 'Chovy', 'Peyz', 'Lehends'] },
                            { name: 'G2 Esports', score: 0, players: ['BrokenBlade', 'Yike', 'Caps', 'Hans Sama', 'Mikyx'] }
                        ],
                        matchLog: ['Hra 1 - Výhra: Gen.G (Macro gap)', 'Hra 2 - Výhra: Gen.G', 'Hra 3 - Výhra: Gen.G (Smutný konec pro Evropu)']
                    },
                    {
                        id: 11, schedule: 'Sobota 24. října 17:00',
                        teams: [
                            { name: 'JDG', score: 3, players: ['Flandre', 'Kanavi', 'Yagao', 'Ruler', 'Missing'] },
                            { name: 'Dplus KIA', score: 2, players: ['Kingen', 'Lucid', 'ShowMaker', 'Aiming', 'Kellin'] }
                        ],
                        matchLog: ['Hra 1 - Výhra: Dplus KIA', 'Hra 2 - Výhra: JDG', 'Hra 3 - Výhra: Dplus KIA (ShowMaker clutch)', 'Hra 4 - Výhra: JDG', 'Hra 5 - Výhra: JDG (Týmové fighty rozhodly)']
                    },
                    {
                        id: 12, schedule: 'Neděle 25. října 17:00',
                        teams: [
                            { name: 'HLE', score: 3, players: ['Doran', 'Peanut', 'Zeka', 'Viper', 'Delight'] },
                            { name: 'FlyQuest', score: 0, players: ['Bwipo', 'Inspired', 'Jensen', 'Massu', 'Busio'] }
                        ],
                        matchLog: ['Hra 1 - Výhra: HLE', 'Hra 2 - Výhra: HLE (Viperova Zeri)', 'Hra 3 - Výhra: HLE']
                    }
                ]
            },
            {
                title: 'Semifinále',
                seeds: [
                    {
                        id: 13, schedule: 'Sobota 31. října 17:00',
                        teams: [
                            { name: 'T1', score: 3, players: ['Zeus', 'Oner', 'Faker', 'Gumayusi', 'Keria'] },
                            { name: 'Gen.G', score: 2, players: ['Kiin', 'Canyon', 'Chovy', 'Peyz', 'Lehends'] }
                        ],
                        matchLog: ['Hra 1 - Výhra: Gen.G', 'Hra 2 - Výhra: T1', 'Hra 3 - Výhra: Gen.G', 'Hra 4 - Výhra: T1 (Oner steal Barona)', 'Hra 5 - Výhra: T1 (Faker opět posílá T1 do finále!)']
                    },
                    {
                        id: 14, schedule: 'Neděle 1. listopadu 17:00',
                        teams: [
                            { name: 'JDG', score: 1, players: ['Flandre', 'Kanavi', 'Yagao', 'Ruler', 'Missing'] },
                            { name: 'HLE', score: 3, players: ['Doran', 'Peanut', 'Zeka', 'Viper', 'Delight'] }
                        ],
                        matchLog: ['Hra 1 - Výhra: HLE (Zeka na Akali)', 'Hra 2 - Výhra: JDG', 'Hra 3 - Výhra: HLE', 'Hra 4 - Výhra: HLE (Doran přežil všechno na Topu)']
                    }
                ]
            },
            {
                title: 'Finále',
                seeds: [
                    {
                        id: 15, schedule: 'Sobota 7. listopadu 18:00',
                        teams: [
                            { name: 'T1', score: 0, players: ['Zeus', 'Oner', 'Faker', 'Gumayusi', 'Keria'] },
                            { name: 'HLE', score: 0, players: ['Doran', 'Peanut', 'Zeka', 'Viper', 'Delight'] }
                        ],
                        matchLog: []
                    }
                ]
            }
        ]
    }
];