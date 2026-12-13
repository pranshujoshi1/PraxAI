# PraxAI 🤖

### Your AI-Powered Conversational Assistant

PraxAI is a full-stack AI conversational application built using the MERN stack and Google's Gemini API. It provides an interactive chat interface where users can communicate with an AI assistant and manage their conversations.

The application is containerized using Docker and orchestrated with Docker Compose, with Nginx serving the frontend and acting as a reverse proxy for backend API requests.

---

## 🚀 Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- Nginx

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Google Gemini API

### DevOps & Deployment
- Docker
- Docker Compose
- Nginx
- Git & GitHub

---

## ✨ Features

- AI-powered conversational interface.
- Integration with Google Gemini API.
- Persistent conversation storage using MongoDB.
- Create and manage chat threads.
- Delete existing conversations.
- RESTful API architecture.
- Responsive chat interface.
- Dockerized frontend and backend.
- Nginx reverse proxy for API communication.
- Multi-stage Docker build for frontend production deployment.
- Environment-based configuration for sensitive credentials.

---

## 🏗️ Project Architecture

PraxAI follows a client-server architecture with separate frontend and backend services.

The frontend communicates with the backend through REST APIs. MongoDB Atlas handles persistent data storage, while Google Gemini API powers AI-generated responses.

---

## 🐳 Docker Architecture

PraxAI uses a multi-container Docker architecture orchestrated with Docker Compose. The React frontend is served through Nginx, which also acts as a reverse proxy to route API requests to the Express backend.

### Architecture Diagram

```mermaid
flowchart TB
    USER["User / Browser"]

    subgraph DOCKER["Docker Compose Environment"]
        subgraph FRONTEND["Frontend Container"]
            NGINX["Nginx Web Server :80"]
            REACT["React + Vite Production Build"]
            NGINX --> REACT
        end

        subgraph BACKEND["Backend Container"]
            EXPRESS["Node.js + Express :8080"]
            API["REST API Routes"]
            EXPRESS --> API
        end

        FRONTEND <-->|"/api requests"| BACKEND
    end

    USER -->|"localhost:3000"| NGINX

    API -->|"Mongoose"| MONGO[("MongoDB Atlas")]
    API -->|"AI Generation API"| GEMINI["Google Gemini API"]
```

### Container Configuration

| Component | Technology | Container Port | Host Port |
|---|---|---:|---:|
| Frontend | React + Vite + Nginx | 80 | 3000 |
| Backend | Node.js + Express | 8080 | 8080 |
| Database | MongoDB Atlas | External | External |
| AI Service | Google Gemini API | External | External |

### Request Flow

1. User accesses PraxAI through `http://localhost:3000`.
2. Nginx serves the React production build.
3. Frontend sends API requests to `/api`.
4. Nginx reverse-proxies requests to `backend:8080`.
5. Express processes requests and communicates with MongoDB Atlas or Google Gemini API.
6. The response travels back through Nginx to the frontend.

### Docker Implementation

- **Multi-stage builds:** Separates frontend build dependencies from the production Nginx image.
- **Nginx Reverse Proxy:** Routes API requests from frontend to backend.
- **Docker Compose:** Orchestrates frontend and backend containers.
- **Docker Networking:** Enables communication between containers using service names.
- **Environment Variables:** Injects backend configuration at runtime without baking secrets into images.
- **Production Dependencies:** Uses `npm ci --omit=dev` for backend dependency installation.

---

## 📁 Project Structure

```text
PraxAI/
│
├── Backend/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── Frontend/
│   ├── public/
│   ├── src/
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── .dockerignore
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

---

## ⚙️ Run Locally with Docker

### Prerequisites

Make sure you have installed:

- Docker Desktop
- Docker Compose
- Git

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

```bash
cd PraxAI
```

### 2. Configure Environment Variables

Create a `.env` file inside the `Backend` directory.

```env
PORT=8080
MONGODB_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
```

Replace the placeholder values with your own credentials.

**Important:** Never commit your `.env` file or expose API keys publicly.

### 3. Build and Start Containers

Run the following command from the project root:

```bash
docker compose up -d --build
```

This command builds the frontend and backend images and starts both services.

### 4. Access the Application

| Service | URL |
|---|---|
| PraxAI Frontend | http://localhost:3000 |
| Backend Health Check | http://localhost:8080/health |

### 5. Check Running Containers

```bash
docker compose ps
```

### 6. View Container Logs

```bash
docker compose logs
```

To view individual service logs:

```bash
docker compose logs frontend
```

```bash
docker compose logs backend
```

### 7. Stop the Application

```bash
docker compose down
```

---

## 🔐 Environment & Security

- Sensitive credentials are maintained in environment variables.
- `.env` files are excluded from Docker build contexts using `.dockerignore`.
- Environment files are excluded from Git using `.gitignore`.
- Production dependencies are installed separately from development dependencies.

---

## 🔮 Future Improvements

- GitHub Actions CI/CD pipeline.
- Automated testing and deployment.
- AWS cloud deployment.
- Container image publishing using Amazon ECR.
- Kubernetes orchestration.
- Application monitoring and logging.
- Production health checks and improved deployment reliability.

---

## 👨‍💻 Author

**Pranshu Joshi**

GitHub: [pranshujoshi1](https://github.com/pranshujoshi1)

---

*Built with curiosity, code, and a continuous learning mindset.*