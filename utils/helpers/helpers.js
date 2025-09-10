module.exports = {
    formatDuration: function(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes}m ${remainingSeconds}s`;
    },
    toLowerCase: function(str) {
        return str ? str.toLowerCase() : ''; 
    }, 
    capitalize: function(str) {
        if(str === 'FiddleSticks'){
            return 'Fiddlesticks';
        }
        if (!str || str.length === 0) {
            return '';
        }
        return str.charAt(0).toUpperCase() + str.slice(1);
    },
    kda: function(kills, deaths, assists) {
        if (deaths === 0) {
            return (kills + assists).toFixed(2);
        }
        return ((kills + assists) / deaths).toFixed(2);
    },

    // Helper to determine if the player won or lost
    winStatus: function(win) {
        return win ? 'WIN' : 'LOSS';
    },


    getParticipantInfo: (participant) => {
        return {
            championName: participant.championName,
            summonerName: participant.riotIdGameName,
            tagline: participant.riotIdTagline,
            kills: participant.kills,
            deaths: participant.deaths,
            assists: participant.assists,
            win: participant.win,
            level: participant.champLevel,
            team: participant.teamId === 100 ? 'blue' : 'red',
            items: [
                participant.item0,
                participant.item1,
                participant.item2,
                participant.item3,
                participant.item4,
                participant.item5,
                participant.item6,
            ],
        };
    },

    eq: function(v1,v2){
        return v1 === v2;
    },

    getChampionName: function(championName) {
        if (!championName) {
            return '';
        }
        const exceptions = {
            'FiddleSticks': 'Fiddlesticks',
        };
        if (exceptions[championName]) {
            return exceptions[championName];
        }
        return championName.replace(/[\s.'-]/g, '');
    },

};