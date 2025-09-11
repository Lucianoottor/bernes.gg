# Bernes.gg - League of Legends Stats Tracker

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![Handlebars.js](https://img.shields.io/badge/Handlebars.js-FF7F00?style=for-the-badge&logo=handlebarsdotjs&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

## Description

Bernes.gg is a dynamic web application designed for League of Legends players. It allows users to search for summoner profiles by their Riot ID and view detailed statistics, ranked information, and recent match history. The application integrates directly with the official Riot Games API to fetch and display up-to-date player data.

## Live Demo

<p align="center">
  <img src="https://github.com/Lucianoottor/bernes.gg/blob/main/assetsBernes/demoBernes.gif" alt="animated" />
</p>

## Key Features

* **Summoner Search**: Find any League of Legends player by their Riot ID (e.g., `PlayerName#Tag`).
* **Profile Overview**: View essential summoner details, including profile icon, summoner level, and ranked stats.
* **Ranked Statistics**: See detailed information for ranked queues, including tier, rank, league points (LP), wins, losses, and win rate.
* **Match History**: Browse a list of a player's recent matches.
* **Detailed Match View**: Expand individual matches to see a comprehensive breakdown, including KDA, items, and stats for all players in the game.

## Architectural Overview & Tech Stack

This project was built with a focus on a clean, maintainable, and scalable server-side architecture. Key decisions were made to ensure a clear separation of concerns and efficient handling of external API interactions.

* **Node.js/Express.js Web Server**: The backend is a custom-built server using Node.js and the Express.js framework. Express handles all routing, HTTP request/response cycles, and middleware management, providing a robust foundation for the application.

* **Server-Side Rendering (SSR) with Handlebars.js**: The application employs Server-Side Rendering (SSR) to deliver fully-formed HTML pages directly to the client. We use **Handlebars.js** as the templating engine to dynamically inject data fetched from the Riot Games API into the HTML before it's sent, which is beneficial for initial load performance.

* **Partial Rendering for Dynamic Components**: To enhance code reusability and maintainability, the application utilizes Handlebars "partials". For instance, the match history is loaded into the page asynchronously and rendered using a dedicated partial (`matches-partial.handlebars`). This approach keeps UI components modular and avoids duplicating template code.

* **Riot Games API Integration via Facade Pattern**: All communication with the official Riot Games API is managed through a **Facade design pattern**. A dedicated `BernesFacade` module provides a simple, unified interface for complex operations that require fetching and combining data from multiple API endpoints (e.g., fetching a summoner's PUUID, then their profile, ranked info, and match list). This pattern abstracts the underlying complexity of the `summonerSubsystem` and `matchSubsystem`, resulting in a cleaner, more decoupled, and easier-to-manage codebase within the main application routes.

### Tech Stack

* **Backend**: Node.js, Express.js
* **Templating Engine**: Express Handlebars
* **API**: Riot Games API
* **Styling**: Tailwind CSS

---

## Getting Started

Follow these instructions to get a local copy of the project up and running for development and testing purposes.

### Prerequisites

You must have the following software installed on your machine:

* [Node.js](https://nodejs.org/) (which includes npm)

### Installation

1.  **Clone the repository:**
    ```sh
    git clone [https://github.com/your-username/bernes.gg.git](https://github.com/your-username/bernes.gg.git)
    cd bernes.gg
    ```

2.  **Install NPM packages:**
    ```sh
    npm install
    ```

### Configuration & Usage

1.  **Riot Games API Key**: This project requires a personal Riot Games API key to function. You can obtain one from the [Riot Developer Portal](https://developer.riotgames.com/).

2.  **Create Environment File**:
    Create a `.env` file in the root directory of the project. This file is listed in `.gitignore` and will not be committed to version control.

3.  **Add Environment Variables**:
    Add the following variables to your `.env` file, replacing the placeholder values with your own API key and the appropriate Riot API URLs. The `ddragon_version` should be the latest Data Dragon version number (e.g., `14.5.1`).
    ```env
    API_KEY=RGAPI-your-api-key-here
    API_BR1=[https://br1.api.riotgames.com](https://br1.api.riotgames.com)
    API_URL=[https://americas.api.riotgames.com](https://americas.api.riotgames.com)
    ddragon_version=your-ddragon-version-here
    ```

4.  **Run the application**:
    Start the server with the following command:
    ```sh
    node server.js
    ```
    The application will be running on `http://localhost:3000`.
