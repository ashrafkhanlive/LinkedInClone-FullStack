# 💼 LinkedIn Clone – Full Stack Professional Networking Platform

### 🚀 A production-ready LinkedIn-inspired social networking platform built with **Spring Boot**, **React**, **MySQL**, **Redis**, **Apache Kafka**, **JWT Authentication**, **Docker**, and modern cloud-ready architecture.

<p align="center">

![Java](https://img.shields.io/badge/Java-21-orange?style=for-the-badge\&logo=openjdk)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.x-6DB33F?style=for-the-badge\&logo=springboot)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge\&logo=react)
![MySQL](https://img.shields.io/badge/MySQL-Database-4479A1?style=for-the-badge\&logo=mysql)
![Redis](https://img.shields.io/badge/Redis-Cache-DC382D?style=for-the-badge\&logo=redis)
![Kafka](https://img.shields.io/badge/Apache_Kafka-Streaming-231F20?style=for-the-badge\&logo=apachekafka)
![Docker](https://img.shields.io/badge/Docker-Container-2496ED?style=for-the-badge\&logo=docker)
![JWT](https://img.shields.io/badge/Auth-JWT-blue?style=for-the-badge)
![Swagger](https://img.shields.io/badge/API-OpenAPI-green?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-success?style=for-the-badge)

</p>

---

# 🌟 Overview

**LinkedIn Clone** is a modern **full-stack professional networking platform** inspired by LinkedIn.

It demonstrates enterprise-level backend architecture with a responsive React frontend, secure authentication, asynchronous event-driven communication, caching, scalable REST APIs, and production-ready deployment.

The project follows clean architecture principles, making it easy to maintain, extend, and deploy.

---

# ✨ Key Features

## 🔐 Authentication

* JWT Authentication
* Refresh Tokens
* Google OAuth Login
* Email Verification
* Forgot Password
* Password Reset
* Secure Logout
* Role-Based Authorization

---

## 👤 Profile Management

* Professional Profile
* Cover Image
* Profile Picture
* About Section
* Headline
* Contact Information
* Custom Profile URL

---

## 💼 Experience

* Add Experience
* Edit Experience
* Delete Experience
* Company Details
* Employment History

---

## 🎓 Education

* Add Education
* Update Education
* Delete Education
* Certifications

---

## 🧠 Skills

* Add Skills
* Remove Skills
* Skill Endorsements

---

## 📝 Posts

* Create Posts
* Rich Text Support
* Image Upload
* Edit Posts
* Delete Posts
* Personalized Feed
* Infinite Scrolling

---

## ❤️ Engagement

* Like Posts
* Comment
* Share Posts
* Save Posts
* Repost

---

## 🤝 Networking

* Send Connection Request
* Accept / Reject Requests
* Mutual Connections
* Suggestions
* Follow / Unfollow Users

---

## 👥 Groups

* Create Groups
* Join Groups
* Leave Groups
* Group Posts
* Member Management

---

## 💬 Messaging *(Coming Soon)*

* One-to-One Chat
* Online Status
* Typing Indicator
* Read Receipts

---

## 🔔 Notifications

* Real-Time Notifications
* Read / Unread Status
* Kafka Event Processing

---

## 🔍 Search

* Search Users
* Search Posts
* Search Companies
* Search Groups

---

# ⚡ Backend Highlights

* RESTful API Design
* Layered Architecture
* DTO Pattern
* Global Exception Handling
* Bean Validation
* Spring Security
* JWT Authentication
* Redis Caching
* Kafka Event Streaming
* File Upload APIs
* Pagination & Sorting
* OpenAPI Documentation

---

# 🎨 Frontend Highlights

* React 19
* Responsive UI
* Modern Dashboard
* Dark Mode
* Infinite Scroll
* Optimistic UI Updates
* Protected Routes
* API Integration
* Reusable Components
* Loading Skeletons
* Toast Notifications

---

# 🏗 System Architecture

```text
                React Frontend
                      │
                      ▼
             Spring Boot REST API
                      │
      ┌───────────────┼───────────────┐
      ▼               ▼               ▼
   MySQL          Redis Cache      Kafka
      │               │               │
      └───────────────┼───────────────┘
                      ▼
               Background Services
```

---

# 📂 Project Structure

```text
linkedin-clone
│
├── backend
│   ├── config
│   ├── controller
│   ├── dto
│   ├── entity
│   ├── repository
│   ├── security
│   ├── service
│   ├── kafka
│   ├── redis
│   └── util
│
├── frontend
│   ├── src
│   ├── components
│   ├── pages
│   ├── hooks
│   ├── services
│   ├── context
│   ├── assets
│   └── layouts
│
└── docker
```

---

# 🛠 Tech Stack

| Category         | Technology                     |
| ---------------- | ------------------------------ |
| Frontend         | React 19, React Router, Axios  |
| Backend          | Spring Boot 3, Spring Security |
| Language         | Java 21                        |
| Database         | MySQL                          |
| Cache            | Redis                          |
| Messaging        | Apache Kafka                   |
| ORM              | Hibernate, Spring Data JPA     |
| Authentication   | JWT                            |
| API Docs         | Swagger / OpenAPI              |
| Build Tool       | Maven                          |
| Containerization | Docker                         |
| Version Control  | Git & GitHub                   |

---

# 🚀 Features at a Glance

| Module             | Status |
| ------------------ | ------ |
| Authentication     | ✅      |
| User Profiles      | ✅      |
| Posts              | ✅      |
| Comments           | ✅      |
| Likes              | ✅      |
| Connections        | ✅      |
| Followers          | ✅      |
| Groups             | ✅      |
| Notifications      | ✅      |
| Redis Cache        | ✅      |
| Kafka Events       | ✅      |
| File Upload        | ✅      |
| Swagger Docs       | ✅      |
| Docker             | ✅      |
| Chat               | 🚧     |
| AI Recommendations | 🚧     |

---

# 🚀 Quick Start

### Clone Repository

```bash
git clone https://github.com/ashrafkhanlive/Linkedin-Backend.git

cd Linkedin-Backend
```

---

### Configure Environment

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/linkedin_clone

spring.datasource.username=root

spring.datasource.password=password

spring.jpa.hibernate.ddl-auto=update

spring.redis.host=localhost

spring.kafka.bootstrap-servers=localhost:9092
```

---

### Run Backend

```bash
mvn clean install

mvn spring-boot:run
```

---

### Run Frontend

```bash
npm install

npm run dev
```

---

# 📚 API Documentation

| Service    | URL                                           |
| ---------- | --------------------------------------------- |
| Swagger UI | `http://localhost:8080/swagger-ui/index.html` |
| OpenAPI    | `http://localhost:8080/v3/api-docs`           |

---

# 🐳 Docker

```bash
docker compose up --build
```

---

# 🧪 Testing

```bash
mvn test
```

---

# 🚀 Roadmap

* AI Job Recommendations
* Resume Builder
* Resume Parsing
* Real-Time Chat
* Video Calling
* Elasticsearch
* Kubernetes Deployment
* AWS Deployment
* GitHub Actions CI/CD
* Microservices Architecture
* GraphQL API
* WebSockets

---

# 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push your branch
5. Open a Pull Request

---

# 👨‍💻 Author

**Ashraf Khan**

📧 [ashrafkhanconnect@gmail.com](mailto:ashrafkhanconnect@gmail.com)

💻 GitHub: [https://github.com/ashrafkhanlive](https://github.com/ashrafkhanlive)

💼 LinkedIn: [https://linkedin.com/in/ashraf-khan-code](https://linkedin.com/in/ashraf-khan-code)

---

<div align="center">

## ⭐ If you found this project useful, don't forget to leave a star!

### 🚀 Building scalable professional networking platforms with Java, Spring Boot & React.

</div>
