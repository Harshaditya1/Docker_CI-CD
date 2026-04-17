# Node.js REST API with Complete CI/CD Pipeline

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run tests
npm test

# Start development server
npm run dev

# Build and run with Docker
docker build -t docker-cicd-node-api .
docker run -p 3000:3000 docker-cicd-node-api
```

## 📋 Endpoints

- `GET /health` - Health check endpoint

## 🧪 Testing

```bash
npm test
```

## 🐳 Docker

```bash
docker build -t docker-cicd-node-api .
docker run -p 3000:3000 docker-cicd-node-api
```

## 🔄 CI/CD Pipeline

- **Trigger**: Push to `main` branch with commit message `"This is the new CI/CD pipeline for CA2"`
- **Tests**: Jest unit tests
- **Build**: Docker image
- **Deploy**: Docker Hub + Test deployment

### GitHub Secrets Required:
```
DOCKERHUB_USERNAME=your-dockerhub-username
DOCKERHUB_TOKEN=your-dockerhub-access-token
```

## 🏗️ Project Structure

```
├── index.js              # Express application
├── package.json          # Dependencies & scripts
├── Dockerfile           # Docker configuration
├── health.test.js       # Jest unit tests
├── .github/workflows/   # GitHub Actions CI/CD
│   └── deploy.yml
├── .dockerignore        # Docker ignore patterns
└── README.md
```

**Health check endpoint**: http://localhost:3000/health
