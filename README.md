# 🚀 Smart Interview AI

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)](https://mongodb.com/)
[![Redis](https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white)](https://redis.io/)
[![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://docker.com/)
[![AWS](https://img.shields.io/badge/AWS-232F3E?style=for-the-badge&logo=amazon-aws&logoColor=white)](https://aws.amazon.com/)
[![Gemini](https://img.shields.io/badge/Gemini_AI-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://deepmind.google/technologies/gemini/)

## 📝 Project Description

**Smart Interview AI** is an advanced, AI-powered mock interview platform designed to help candidates prepare for technical and behavioral interviews. Built as a scalable full-stack MERN application, the platform allows users to seamlessly register or login (including via Google OAuth), upload their resumes, and instantly generate comprehensive, AI-driven interview preparation reports. 

Leveraging the power of **Google's Gemini AI**, the application provides intelligent feedback tailored to the user's uploaded resume. The system is engineered for high performance and reliability, featuring **Redis** caching and a robust cloud architecture deployed on **AWS** using Docker, Amazon ECS Fargate, and an Application Load Balancer.

## 🔗 Live Demo
*[http://smart-interview-alb-1195504001.ap-south-1.elb.amazonaws.com/](http://smart-interview-alb-1195504001.ap-south-1.elb.amazonaws.com/)*

## ✨ Features

### 🎯 Core MVP Features
- **User Registration and Login:** Secure email/password authentication.
- **JWT Authentication:** Stateful and secure cookie-based session management.
- **Google OAuth Login:** Seamless one-click login using Google credentials.
- **Resume Upload:** File upload functionality for PDF resumes.
- **AI Interview Report Generation:** Dynamic, tailored feedback based on the user's resume.
- **Report Storage:** Persistent storage of all generated interview reports.
- **Browse Previous Reports:** A dedicated dashboard to view past interviews.
- **Protected Routes:** Secure frontend routes ensuring data privacy.
- **Responsive UI:** A premium, dynamic frontend tailored for optimal user experience.

### 🚀 Advanced Features
- **Gemini AI Integration:** Utilizing LangChain and Google GenAI for deep contextual analysis of resumes.
- **Redis Caching:** Drastically improved read performance for fetching user profiles and reports.
- **Cookie-based Authentication:** Enhanced security using HTTP-only cookies.
- **Docker Multi-stage Build:** Optimized Dockerfiles for lightweight and secure container deployments.
- **AWS ECS Fargate Deployment:** Serverless container execution for effortless scaling.
- **Application Load Balancer (ALB):** Distributing incoming application traffic across multiple targets in AWS.
- **CloudWatch Logging:** Centralized logging for comprehensive monitoring and debugging.
- **Rolling Deployments:** Zero-downtime updates in the cloud infrastructure.

---

## 🛠️ Tech Stack

**Frontend:**
- React (v19)
- Vite
- Tailwind CSS
- React Router
- Redux Toolkit (State Management)
- Axios
- Lucide React (Icons)

**Backend:**
- Node.js & Express.js
- MongoDB Atlas (Database) & Mongoose (ODM)
- Redis (ioredis) for Caching
- Passport.js (Google OAuth 2.0)
- JSON Web Tokens (JWT) & Cookie Parser
- Multer (File Uploads) & pdf-parse (Resume Parsing)
- Zod & express-validator (Data Validation)

**AI Integration:**
- Google Gemini API (`@langchain/google-genai`)

**DevOps & Cloud Deployment:**
- Docker & Docker Compose
- Amazon ECS (Fargate)
- Amazon ECR (Elastic Container Registry)
- Application Load Balancer (ALB)
- IAM Roles, VPC, Security Groups, CloudWatch Logs

---

## 🏗️ System Architecture

### High-Level Cloud Architecture (AWS)
```mermaid
graph LR
    User([User Browser]) --> ALB[Application Load Balancer]
    ALB --> ECS[ECS Fargate Tasks<br/>Node.js Backend]
    ECS <--> Redis[(Redis Cluster)]
    ECS <--> Mongo[(MongoDB Atlas)]
    ECS <--> Gemini[Google Gemini API]
```

### Authentication Flow
```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend
    participant Google
    participant DB
    User->>Frontend: Clicks "Login with Google"
    Frontend->>Backend: GET /api/v1/auth/google
    Backend->>Google: Redirect to Google OAuth Consent
    Google->>User: Prompts for Consent
    User->>Google: Approves
    Google->>Backend: Callback with Auth Code
    Backend->>Google: Exchanges Code for Profile
    Backend->>DB: Find or Create User
    Backend->>Frontend: Set HTTP-Only Cookie & Redirect
```

### AI Report Generation Workflow
```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend
    participant AI as Gemini API
    participant DB as MongoDB
    
    User->>Frontend: Upload Resume (PDF)
    Frontend->>Backend: POST /api/v1/ai/analyze
    Backend->>Backend: Parse PDF Text (pdf-parse)
    Backend->>AI: Send Prompt + Resume Text
    AI-->>Backend: Return Structured Interview Questions & Feedback
    Backend->>DB: Save Generated Report
    Backend-->>Frontend: Return Report Data
    Frontend-->>User: Display Interactive AI Report
```

---

## 📂 Folder Structure
```text
Interview-AI/
├── Backend/
│   ├── src/
│   │   ├── config/          # Database and Redis connections
│   │   ├── controllers/     # Request handlers (auth, interview)
│   │   ├── middlewares/     # Auth, validation, file upload
│   │   ├── models/          # Mongoose schemas
│   │   ├── routes/          # Express API routes
│   │   ├── services/        # Business logic, AI integration
│   │   ├── validators/      # Zod validation schemas
│   │   └── app.js           # Express app setup
│   ├── Dockerfile           # Backend container config
│   ├── server.js            # Entry point
│   └── package.json
├── Frontend/
│   ├── src/
│   │   ├── app/             # Redux store
│   │   ├── features/        # Feature slices (auth, interview)
│   │   ├── shared/          # Reusable components
│   │   └── main.jsx         # React entry point
│   ├── vite.config.js       # Vite configuration
│   ├── Dockerfile           # Frontend container config
│   └── package.json
└── docker-compose.yml       # Local multi-container setup
```

---

## ⚙️ Environment Variables

Create a `.env` file in the `Backend` directory with the following variables:

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | The port the backend server runs on | `3000` |
| `MONGO_URI` | MongoDB Atlas Connection String | `mongodb+srv://...` |
| `JWT_SECRET` | Secret key for signing JSON Web Tokens | `your_secure_random_string` |
| `REDIS_HOST` | Host address of your Redis instance | `redis-xxxx.cloud.redislabs.com` |
| `REDIS_PORT` | Port of your Redis instance | `18825` |
| `REDIS_PASSWORD` | Password for your Redis instance | `your_redis_password` |
| `GOOGLE_CLIENT_ID` | OAuth 2.0 Client ID from Google Cloud | `xxx.apps.googleusercontent.com` |
| `GOOGLE_CLIENT_SECRET` | OAuth 2.0 Client Secret from Google Cloud | `GOCSPX-...` |
| `GEMINI_API_KEY` | API Key for Google Gemini | `AIzaSy...` |
| `BASE_URL` | Application base URL (ALB or localhost) | `http://localhost:5173` |

---

## 🔌 API Endpoints Documentation

### Authentication Routes (`/api/v1/auth`)
| Method | Endpoint | Purpose | Auth Required |
|--------|----------|---------|---------------|
| `POST` | `/register` | Register a new user account | No |
| `POST` | `/login` | Authenticate user and set JWT cookie | No |
| `GET`  | `/logout` | Clear authentication cookie | Yes |
| `GET`  | `/me` | Fetch currently logged-in user profile | Yes |
| `GET`  | `/google` | Initiate Google OAuth flow | No |
| `GET`  | `/google/callback` | Google OAuth callback handler | No |

### AI Interview Routes (`/api/v1/ai`)
| Method | Endpoint | Purpose | Auth Required |
|--------|----------|---------|---------------|
| `POST` | `/analyze` | Upload resume and generate AI report | Yes |
| `GET`  | `/get-reports` | Retrieve all past reports for the user | Yes |
| `GET`  | `/get-report/:reportID`| Fetch a single detailed report | Yes |

---

## 🚀 Installation & Local Setup

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/interview-ai.git
cd interview-ai
```

### 2. Local Development (Node.js)

**Backend Setup:**
```bash
cd Backend
npm install
# Configure your .env file
npm run dev
```

**Frontend Setup:**
```bash
cd ../Frontend
npm install
npm run dev
```

### 3. Running with Docker Compose
To run the entire stack locally using Docker:
```bash
# Ensure Docker is running
docker-compose up --build
```
*The frontend will be accessible at `http://localhost:5173` and the backend at `http://localhost:3000`.*

---

## ☁️ AWS Deployment Architecture

This project is built for high availability and deployed on AWS:

1. **Docker Containerization:** Both Frontend and Backend are containerized using optimized Dockerfiles.
2. **Amazon ECR:** Docker images are tagged and securely pushed to the Amazon Elastic Container Registry.
3. **Amazon ECS (Fargate):** Serverless compute engine for containers. We utilize task definitions to define resource limits, environment variables, and logging configurations.
4. **Application Load Balancer (ALB):** Routes incoming traffic to the appropriate ECS Fargate tasks across multiple availability zones.
5. **Security Groups & VPC:** Ensuring strict inbound/outbound rules to secure the containers and database access.
6. **CloudWatch:** Centralized container logs for seamless debugging.
7. **Rolling Updates:** Configured in ECS to ensure zero-downtime during new deployments.

---

## 🌟 Resume Highlights

If you are reviewing my resume, here are the key technical takeaways from this project:
- **Architected a production-ready microservices-oriented application** using Node.js, Express, React, and Redis.
- **Integrated Large Language Models (LLMs)** utilizing Google Gemini via LangChain for dynamic, context-aware content generation.
- **Implemented robust authentication flows**, encompassing traditional JWT-based local strategies and Google OAuth 2.0.
- **Optimized read performance** by integrating Redis caching layers for frequently accessed data.
- **Successfully deployed to AWS** leveraging Docker, ECS Fargate, and Application Load Balancers, ensuring scalability and high availability.

---

## 🎤 Interview Talking Points

**1. Tell me about your project.**
*Smart Interview AI is a full-stack platform I built to help developers practice for interviews. Candidates upload their resumes, and the backend utilizes Google's Gemini AI to parse the PDF and generate personalized technical questions and feedback. The entire system is containerized with Docker and deployed on AWS ECS.*

**2. How did you deploy it?**
*I containerized the frontend and backend using Docker. I then pushed the images to Amazon ECR. From there, I configured an ECS cluster using the Fargate launch type to run the containers serverlessly, routing internet traffic through an Application Load Balancer.*

**3. How does Google OAuth work in your app?**
*I utilized Passport.js. When a user clicks login, they hit an endpoint that redirects them to Google's consent screen. Once approved, Google redirects back to my callback URL with a code. The backend exchanges this code for profile info, creates or finds the user in MongoDB, and issues a secure, HTTP-only JWT cookie to maintain the session.*

**4. Why did you use Redis?**
*To reduce database load and improve response times. Fetching a user's historical interview reports or user profile details can be repetitive; caching these responses in Redis ensures sub-millisecond retrieval times after the initial database query.*

**5. How does the AI report generation work?**
*The user uploads a PDF via the React frontend. Multer intercepts the file on the Express backend, and `pdf-parse` extracts the text. This raw text, combined with a highly structured prompt engineered for technical interviews, is sent to the Gemini API. The AI responds with JSON, which is parsed, stored in MongoDB, and sent back to the client.*

**6. What challenges did you face?**
*Configuring CORS and cookie settings between the frontend and backend when moving from local development to the AWS Application Load Balancer. I had to ensure the `BASE_URL` was dynamic and that cookies were configured with the correct `SameSite` and domain policies to persist across different deployment environments.*

---

## 🔮 Future Enhancements
- [ ] Map Application Load Balancer to a custom domain.
- [ ] Implement HTTPS via AWS Certificate Manager (ACM).
- [ ] Create automated CI/CD pipelines using GitHub Actions.
- [ ] Expand AI integration to include audio/video mock interviews.
- [ ] Comprehensive Unit & Integration testing using Jest/Cypress.
- [ ] Add a global analytics dashboard for user progression tracking.

---

## 📄 License
This project is licensed under the ISC License.

---

## 👨‍💻 Author
**Sounarva**

---
*If you liked this project, please consider leaving a ⭐!*
