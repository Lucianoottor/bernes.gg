const express = require('express');
const path = require('path');
const bernesFacade = require('./bernesFacade');
const app = express();
app.use(express.json());

const { engine } = require('express-handlebars');

app.engine('handlebars', engine({ 
    defaultLayout:'main',
    helpers: require('./utils/helpers/helpers') 
}));
app.set('view engine', 'handlebars');

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

app.get('/', function(req,res){
    res.render('home', { title: 'Home Page'});
});

app.get('/summoner/:name/:tag', async (req, res) => {
    const { name, tag } = req.params;
    try {
        const data = await bernesFacade.getSummonerData(name, tag);
        if (!data) {
            return res.render('error', { message: 'Summoner not found.' });
        }
        res.render('summoner', { 
            title: `${data.summoner.gameName} Profile`,
            summoner: data.summoner,
            ddragon: process.env.ddragon_version,
        });

    } catch (error) {
        console.error('Error in summoner route:', error);
        res.render('error', { message: 'An error occurred while fetching data.' });
    }
});

app.get('/api/summoner/:puuid/matches', async (req, res) => {
    const { puuid } = req.params;
    try {
        const data = await bernesFacade.getAllSummonerMatches(puuid);
        res.render('partials/matches-partial', {
            matches: data,
            ddragon: process.env.ddragon_version,
            layout: false 
        });
    } catch (error) {
        console.error('Error fetching summoner matches:', error);
        res.status(500).send('<p class="text-red-400">An error occurred while loading match history.</p>');
    }
});

module.exports = app;