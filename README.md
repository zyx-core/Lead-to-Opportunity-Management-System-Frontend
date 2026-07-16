# Lead To Opportunity Management

A comprehensive web application designed to manage the lifecycle of leads converting into opportunities. The system features a modern, responsive Angular frontend coupled with a robust .NET 10 backend API.

---

## 🏗️ Architecture & Technologies

- **Frontend:** Angular v21, Bootstrap 5
- **Backend:** .NET 10 (ASP.NET Core Web API, Entity Framework Core)
- **Database:** MySQL
- **Containerization:** Docker & Docker Compose

---

## 🐳 Docker Compose (Recommended)

The easiest way to build and run the entire application (frontend + backend) in an isolated environment is using Docker Compose.

1. Make sure [Docker Desktop](https://www.docker.com/products/docker-desktop) is running.
2. From the root directory of the project (`CapStoneProject`), run:
   ```bash
   docker-compose up --build
   ```

### Docker Services:
- **Frontend Container:** Runs the Angular app on port `4200`.
- **Backend Container:** Runs the .NET API on port `5295`.

> **Note:** The backend Docker container is configured to connect to your host machine's MySQL instance using `host.docker.internal`. Ensure your local MySQL server is running and accessible on port `3306` with credentials `root`/`root`.
## 🎨 Frontend Setup (Angular)

### Prerequisites
- [Node.js](https://nodejs.org/) (Latest LTS recommended)

### Build & Run
1. Navigate to the UI project directory:
   ```bash
   cd LeadToOpportunity.UI
   ```
2. Install the necessary NPM packages:
   ```bash
   npm install
   ```
3. Start the Angular development server:
   ```bash
   npm start
   ```
   The frontend will be available at `http://localhost:4200`.

### Testing
Navigate to the UI directory and run:
```bash
npm test
```
