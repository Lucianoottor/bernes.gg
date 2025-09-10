const summonerSubsystem = require('./services/summonerSubsystem');
const matchSubsystem = require('./services/matchSubsystem');
const { queueMap } = require('./utils/helpers/constants.js');
const { getParticipantInfo } = require('./utils/helpers/helpers.js');

class BernesFacade {
    async getSummonerData(name, tag) {
        try {

            const puuid = await summonerSubsystem.getEncryptedPUUID(name, tag);
            if (!puuid) {
                console.error("PUUID not found.");
                return null;
            }
            const levelAndIcon = await summonerSubsystem.getLevelAndIcon(puuid);

            const nameAndTagData = await summonerSubsystem.getNameAndTag(puuid);

            const rankedInfo = await summonerSubsystem.getRankedInfo(puuid);

            rankedInfo.sort((a,b) =>{
                if (a.queueType === 'RANKED_SOLO_5x5') return -1;
                if (b.queueType === 'RANKED_SOLO_5x5') return 1;
                return 0;
            })

            rankedInfo.forEach(queue => {
                const totalGames = queue.wins + queue.losses;
                queue.winRate = totalGames > 0 ? Math.round((queue.wins / totalGames) * 100) : 0;
                var queueName = queueMap[queue.queueType] || 'Unknown'
                queue.queueType = queueName;
            });

            
            const summoner = {
                ...levelAndIcon,
                ...nameAndTagData,
                rankedInfo: rankedInfo
            };
            
            return { summoner };

        } catch (error) {
            console.error('Error in API Facade:', error);
            return null;
        }
    }

    async getAllSummonerMatches(puuid){
            const matchIds = await summonerSubsystem.getSummonerMatches(puuid, 10);
            if (!matchIds) {
                console.error("Match IDs not found.");
                return { matches: [] };
            }

            const matches = await Promise.all(matchIds.map(async (matchId) => {
                const matchDetails = await matchSubsystem.getMatchDetails(matchId);
                const participant = matchDetails.info.participants.find(p => p.puuid === puuid);
                const participantInfo = getParticipantInfo(participant);
                const otherParticipants = matchDetails.info.participants.map(p => getParticipantInfo(p));
                return {
                    gameId: matchDetails.metadata.matchId,
                    timePlayed: matchDetails.info.gameDuration,
                    ...participantInfo,
                    otherPlayers: otherParticipants
                };
            }));
            return matches;
    }
}

module.exports = new BernesFacade();
