# 🎬 CineBox

> A secure, production-ready REST API for movie discovery — built with Spring Boot, integrated with TMDB, and protected with JWT authentication.

---

## ✨ Features

- 🔐 **JWT Authentication & Authorization** — Stateless, token-based security
- 🎥 **TMDB API Integration** — Fetch popular movies and detailed movie info
- 🗄 **PostgreSQL Database** — Persistent, relational data storage
- 📦 **Liquibase Migrations** — Version-controlled database schema management
- 📄 **OpenAPI / Swagger UI** — Interactive, auto-generated API documentation
- 🧱 **Layered Architecture** — Clean separation of concerns (Controller → Service → Repository)
- 🔑 **Environment-based Configuration** — Zero hardcoded secrets

---

## 🛠 Tech Stack

| Category | Technology |
|----------|------------|
| Language | Java 21 |
| Framework | Spring Boot 3 |
| Security | Spring Security + JWT |
| Persistence | Spring Data JPA |
| Database | PostgreSQL |
| Migrations | Liquibase |
| HTTP Client | OpenFeign |
| API Docs | SpringDoc OpenAPI (Swagger) |
| Build Tool | Gradle |

---

## 📂 Project Structure

```
src/main/java/org/cinebox/cineboxy
├── controller      # REST endpoints
├── service         # Business logic
├── repository      # Data access layer
├── security        # JWT filters & configuration
├── dto             # Data Transfer Objects
└── config          # Application & bean configuration
```

---

## ⚙️ Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/cavidgulaliyev/CineBoxV1.git
cd CineBoxV1
```

### 2. Configure Environment Variables

The application requires the following environment variables to be set before running:

| Variable | Description |
|----------|-------------|
| `DB_USERNAME` | PostgreSQL database username |
| `DB_PASSWORD` | PostgreSQL database password |
| `TMDB_API_KEY` | Your TMDB API key |
| `JWT_SECRET` | Secret key for JWT signing (minimum 32 characters) |

> **IntelliJ IDEA:** Go to `Run → Edit Configurations → Environment Variables` and add the variables above.

### 3. Run the Application

```bash
./gradlew bootRun
```

The application will start at: **http://localhost:8080**

---

## 📖 API Documentation

Once the application is running, you can explore all available endpoints via Swagger UI:

| Interface | URL |
|-----------|-----|
| Swagger UI | http://localhost:8080/swagger-ui.html |
| OpenAPI JSON | http://localhost:8080/api-docs |

---

## 🔐 Security

- All protected endpoints require a valid **JWT Bearer token**
- Secrets and API keys are managed exclusively via **environment variables**
- No sensitive values are hardcoded in the source code or committed to version control

---

## 👨‍💻 Author

**Cavid Gulaliyev**  
Java Backend Developer
