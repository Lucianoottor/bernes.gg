require('dotenv').config();

const api_key = process.env.API_KEY;
const api_br1 = process.env.API_BR1;
const api_url = process.env.API_URL;

class SummonerSubsystem {

    async getEncryptedPUUID(name, tag) {
        try {
            const response = await fetch(`${api_url}/riot/account/v1/accounts/by-riot-id/${name}/${tag}?api_key=${api_key}`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            console.log("PUUID fetch successful.");
            return data.puuid;
        } catch (error) {
            console.error('Error in getEncryptedPUUID:', error);
            return null; 
        }
    }
    async getLevelAndIcon(puuid) {
        try {
            var url = `${api_br1}/lol/summoner/v4/summoners/by-puuid/${puuid}?api_key=${api_key}`
            const response = await fetch(url);
            if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            console.log("Summoner data fetch successful.");
            return data;
        } catch (error) {
            console.error('Error in getSummonerData:', error);
            return null;
        }
    }

    async getNameAndTag(puuid) {
        try {
            var url = `${api_url}/riot/account/v1/accounts/by-puuid/${puuid}?api_key=${api_key}`
            const response = await fetch(url);
            if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            console.log("Summoner data fetch successful.");
            return data;
        } catch (error) {
            console.error('Error in getSummonerData:', error);
            return null;
        }
    }

    async getSummonerMatches(puuid, count = 20) {
        try {
            console.log('Getting matches...');
            const response = await fetch(`${api_url}/lol/match/v5/matches/by-puuid/${puuid}/ids?start=0&count=${count}&api_key=${api_key}`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            console.log("Match IDs fetch successful.");
            return data;
        } catch (error) {
            console.error('Error in getSummonerMatches:', error);
            return null;
        }
    }

    async getRankedInfo(puuid){
        try{
            const response = await fetch(`${api_br1}/lol/league/v4/entries/by-puuid/${puuid}?api_key=${api_key}`)
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            return data;
        } catch(error){
            console.error('Error in getting ranked info:', error);
            return null;
        }
    }
}
module.exports = new SummonerSubsystem();