# Weather App

A modern, responsive, and full-stack Weather Application built with React, Vite, Tailwind CSS, and Express. 

## Features

☀️ **Current Weather** 
See the temperature, humidity, wind, and if it feels like rain or shine!

📅 **5-Day Forecast** 
Plan ahead with a simple daily forecast for the next 5 days.

📈 **Temperature Chart** 
A beautiful chart showing how the temperature changes today.

🌙 **Dark & Light Mode** 
Switch easily between a bright daytime theme or a cool night theme.

🔒 **Secure Backend** 
Your API keys are safely hidden away on the server.

## Project Structure
This repository contains two main folders:
1. **`/server`**: A lightweight Node.js/Express backend that proxies requests to OpenWeatherMap.
2. **`/client`**: A modular React frontend built with Vite and styled with Tailwind CSS v4.

## Prerequisites
- Node.js installed on your machine.
- An [OpenWeatherMap API Key](https://openweathermap.org/api).

## Setup & Installation

### 1. Configure the Backend Environment
Navigate to the `server` directory and set up your environment variables:
```bash
cd server
cp .env.example .env
```
Open the `server/.env` file and insert your API key and port:
```env
WEATHER_API_KEY=your_actual_api_key_here
PORT=your_port_number
```

### 2. Install Dependencies
Install packages for both the server and the client:
```bash
# In the /server directory
npm install

# In the /client directory
cd ../client
npm install
```

## Running the Application
You will need two separate terminal windows to run both the backend and frontend simultaneously.

**Terminal 1 (Backend Server):**
```bash
cd server
npm run dev
# The server will start on http://localhost:server_port
```

**Terminal 2 (Frontend Client):**
```bash
cd client
npm run dev
# The client will start on http://localhost:client_port
```

Navigate to `http://localhost:client_port` in your browser to view the app!
