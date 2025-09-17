## Table of Contents

- [Project Introduction](#project-introduction)  
- [Team Members](#team-members)  
- [Technology Stack](#technology-stack)  
- [Architecture](#architecture)  
- [Getting Started](#getting-started)  
  - [Prerequisites](#prerequisites)  
  - [Clone the Repository](#clone-the-repository)  
  - [Install Dependencies](#install-dependencies)  
  - [Environment Variables](#environment-variables)  
  - [Start Development Servers](#start-development-servers)  
- [Features](#features)   
- [Testing](#testing) 
- [API Documentation](#api-documentation)  
- [License](#license)  

---

## Project Introduction

StarWhisper is a one-stop personal development platform designed to help users gain deeper self-knowledge and actionable insights by combining Western psychology, Eastern wisdom and real-time context. Through a microservices architecture, StarWhisper integrates:

- **MBTI Personality Analysis** for structured self-assessment and growth recommendations  
- **Daily Horoscope & Zodiac Compatibility** to provide personalized astrological guidance  
- **Zhouyi (I-Ching) Readings** for traditional Chinese philosophical perspectives  
- **AI-powered Insights** (via OpenAI) to generate tailored tips and trend analysis  
- **Local Weather Forecasts** to help users plan their day in context  

By unifying these diverse services—personality, astrology, ancient wisdom, AI and weather—StarWhisper addresses the fragmentation of self-discovery tools and offers a seamless, interactive experience for anyone seeking balanced personal growth.

---

## Team Members

- **Susie Shi** (sshi191@aucklanduni.ac.nz) – The Authentication Service 
- **Weijia Zhou** (wzho146@aucklanduni.ac.nz) – Forum Service & HoroscopeService  
- **Haifeng Lu** (hlu922@aucklanduni.ac.nz) – AI Service   
- **Ziyi Gu** (zgu848@aucklanduni.ac.nz) –  Zhouyi Service  
- **Wanyu Zhang** (wzha504@aucklanduni.ac.nz) – Forum Service & HoroscopeService 
- **Qiwen Li** (qli333@aucklanduni.ac.nz) – MBTI Service 

---

## Technology Stack

### Frontend

- React 19 & Vite  
- Framer Motion for animations  
- Recharts for charts  
- React Router v6  
- CSS Modules & modern CSS  

### Backend Services

1. **Authentication Service**: Node.js, Express, JWT, MongoDB  
2. **MBTI Service**: Node.js, Express, MongoDB  
3. **Horoscope Service**: Node.js, Express, Aztro API (or your chosen astrology provider)  
4. **Zhouyi Service**: Node.js, Express, `lunar-javascript` (for I-Ching & lunar calendar calculations)  
5. **Forum Service**: Node.js, Express, MongoDB  
6. **Weather Service**: Node.js, Express, OpenWeatherMap API  
7. **OpenAI Service**: Node.js, Express, OpenAI API  

### Infrastructure & DevOps

- Docker & Docker Compose   
- GitHub Actions for CI/CD  
- MongoDB Atlas for production database  

---

## Architecture

- Microservices architecture with Docker containerization
- RESTful API communication between services
- MongoDB for data persistence
- Docker Compose for service orchestration



---

## Getting Started

### Prerequisites

- **Node.js** v18 or higher  
- **Docker** & **Docker Compose** (for containerized development)  
- **Git**  

### Clone the Repository

```bash
git clone https://github.com/UOA-CS732-S1-2025/group-project-syntaxsquad.git
cd group-project-syntaxsquad
```

### Install Dependencies

# Install root dependencies
```bash
npm install
npm install --save-dev concurrently
```
# Install service dependencies
```bash
cd OpenAIService && npm install
cd ..
cd HoroscopeService && npm install
cd ..
cd AuthenticationService && npm install
cd ..
cd WeatherService && npm install
cd ..
cd ZhouyiService && npm install
cd ..
cd ForumService && npm install
cd ..
cd Frontend && npm install
cd ..
```

### Environment Variables

Copy and configure each `.env.example` in your services:

```bash
cp AuthenticationService/.env.example AuthenticationService/.env
cp MBTIService/.env.example MBTIService/.env
cp HoroscopeService/.env.example HoroscopeService/.env
cp ZhouyiService/.env.example ZhouyiService/.env
cp ForumService/.env.example ForumService/.env
cp WeatherService/.env.example WeatherService/.env
cp OpenAIService/.env.example OpenAIService/.env
```


### Start Development Servers

#### Via npm (concurrently)

```bash
npm run dev
```


Access the running services:

- Frontend: http://localhost:5173  
- Auth Service: http://localhost:3000 
- MBTI Service: http://localhost:3003  
- Horoscope Service: http://localhost:3005  
- Zhouyi Service: http://localhost:3004  
- Forum Service: http://localhost:3008  
- Weather Service: http://localhost:3010 
- OpenAI Service: http://localhost:3001  

---

## Features

- **User Authentication**: signup, login, JWT-protected routes  
- **MBTI Assessment**: 60-question survey, Recording of results
- **Daily Horoscope** & **Zodiac Compatibility**  
- **Zhouyi (I-Ching) Readings** with hexagram interpretation  
- **Real-time Weather** & **5-day Forecast**  
- **Community Forum**: threads, posts, comments  
- **AI-powered Insights**: personalized tips via OpenAI  
- **Responsive Design**: mobile-first, accessible UI  

---



## Testing

- **Backend Tests**

 ```bash
  npm test
  ```

## API Documentation

### Authentication Service Endpoints

- **POST** `/api/auth/register` - Create a new user account
- **POST** `/api/auth/login` - Authenticate user and receive token
- **GET** `/api/auth/verify` - Verify JWT token validity
- **PUT** `/api/auth/profile` - Update user profile information
- **GET** `/api/auth/profile` - Get current user profile
- **GET** `/api/users/:userId` - Get specific user details

### Zhouyi Service Endpoints

- **GET** `/api/profile/:email` - Get or calculate Zhouyi information data

### Horoscope Service Endpoints

- **GET** `/api/horoscope/details` - Retrieves the daily horoscope details for the authenticated user
- **GET** `/api/horoscope/public/:type/:userId` - Retrieves publicly available horoscope data for a specified user and type
- **GET** `/api/horoscope/:type/:userId` - Retrieves horoscope data for the authenticated user for a specified type

### Forum Service Endpoints

- **GET** `/threads` - Get all forum threads
- **POST** `/threads` - Create a new thread
- **POST** `/threads/:id/comments` - Add a comment to a specific thread

### MBTI Service Endpoints

- **GET** `/` - Health check; returns a JSON object confirming the service is running
- **GET** `/questions` - Retrieve the full list of MBTI questions

### OpenAI Service Endpoints

- **POST** `/chat` - Send message and get AI response
- **POST** `/new-chat` - Create a new chat session
- **GET** `/chat-list` - Get list of user's chat sessions
- **GET** `/history/:chatId` - Get chat history for specific session
- **POST** `/rename-chat/:chatId` - Rename existing chat session
- **POST** `/chat_simple` - Get quick AI response without session
- **POST** `/generate-horoscope-desc` - Generate horoscope description
- **POST** `/generate-zhouyi-analysis` - Generate I-Ching analysis
- **GET** `/test-flow` - Test endpoint for chat flow
- **GET** `/test-history-chatlist` - Test endpoint for history and chat list

### Weather Service Endpoints

- **GET** `/weather/user-weather` - Get current weather for the city of the user

## License

© 2025 Team SyntaxSquad. All rights reserved.  
This repository is proprietary and not open-source.
