🎬 CineBox

CineBox is a Spring Boot based REST API that integrates with the TMDB (The Movie Database) API and provides secure movie-related functionality using JWT authentication.

🚀 Features

🔐 JWT Authentication & Authorization

🎥 TMDB API Integration (Popular Movies, Movie Details)

🗄 PostgreSQL Database

📦 Liquibase Database Migrations

📄 OpenAPI / Swagger UI Documentation

🧱 Layered Architecture (Controller → Service → Repository)

🔑 Environment-based configuration (No hardcoded secrets)

🛠 Tech Stack

Java 21

Spring Boot 3

Spring Security

Spring Data JPA

PostgreSQL

Liquibase

OpenFeign

Swagger (SpringDoc OpenAPI)

📂 Project Structure
src/main/java/org/cinebox/cineboxy
├── controller
├── service
├── repository
├── security
├── dto
└── config

⚙️ Setup Instructions
1️⃣ Clone the repository
git clone https://github.com/cavidgulaliyev/CineBoxV1.git

2️⃣ Configure Environment Variables

Before running the application, set the following environment variables:

DB_USERNAME → PostgreSQL username

DB_PASSWORD → PostgreSQL password

TMDB_API_KEY → TMDB API key

JWT_SECRET → At least 32 characters secret key

Example (IntelliJ):
Run → Edit Configurations → Environment Variables

3️⃣ Run the application
./gradlew bootRun


Application will start at:

http://localhost:8080

📖 API Documentation

Swagger UI:
http://localhost:8080/swagger-ui.html

OpenAPI Docs:
http://localhost:8080/api-docs

🔐 Security

JWT-based authentication

Secrets managed via environment variables

No hardcoded API keys or passwords

Clean Git history

👨‍💻 Author

Cavid Gulaliyev
Java Backend Developer
