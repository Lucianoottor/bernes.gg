require('dotenv').config();

const api_key = process.env.API_KEY;
const api_url = process.env.API_URL; 

class MatchSubsystem {
    
    async getMatchDetails(matchId) {
        try {
            const response = await fetch(`${api_url}/lol/match/v5/matches/${matchId}?api_key=${api_key}`);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            console.log("Match details fetch successful.");
            return data;
        } catch (error) {
            console.error('Error in getMatchDetails:', error);
            return null;
        }
    }
}

module.exports = new MatchSubsystem();
