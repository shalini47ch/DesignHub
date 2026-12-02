<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/Material%20UI-6-007FFF?style=for-the-badge&logo=mui&logoColor=white" alt="Material UI" />
  <img src="https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Vercel-Deployed-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
</p>

<h1 align="center">DesignHub</h1>

<p align="center">
  <strong>A practical, visual learning platform for mastering software design patterns and low-level system design.</strong>
</p>

<p align="center">
  <a href="https://design-hub-fronten-d-theta.vercel.app/">Live Demo</a> ·
  <a href="#features">Features</a> ·
  <a href="#screenshots">Screenshots</a> ·
  <a href="#run-locally">Run Locally</a>
</p>

---

## About

**DesignHub** helps developers learn object-oriented design through a 23-day pattern journey, real-world implementations, interactive learning tools, and guided low-level design case studies.

Instead of presenting isolated definitions, the platform connects each concept to:

- A clear explanation
- Python implementation examples
- UML-style class diagrams
- Real-world use cases
- Favorites and learning progress tracking
- Low-level design interview practice

## Live Application

Visit the deployed project:

**https://design-hub-fronten-d-theta.vercel.app/**

## Features

### Design Pattern Journey

- Explore 23 Gang of Four design patterns
- Organized into Creational, Structural, and Behavioral categories
- Search patterns by name
- Filter by category
- Track completed patterns
- Save patterns to a favorites list
- View source code, class diagrams, and implementation examples

### Low-Level Design Case Studies

Study complete system-design challenges in a guided format:

1. Understand the problem
2. Identify the important entities
3. Explore design decisions
4. Review a starter implementation

The redesigned case-study experience includes:

- **Parking Lot**
- **Amazon Locker**
- **Ride Sharing**

### Additional Learning Tools

- Interactive quiz
- Learning progress tracking
- Real-world implementation examples
- Centralized navigation for all learning resources

## Technology Stack

| Area | Technology |
| --- | --- |
| Frontend | React 18, Material UI 6, Emotion |
| Routing | React Router DOM |
| HTTP requests | Axios |
| Icons | Material UI Icons, Lucide React |
| Backend | Node.js, Express |
| Database | MongoDB |
| Hosting | Vercel |

## Project Structure

```text
DesignHub/
├── backend/
│   ├── controller/
│   ├── db/
│   ├── model/
│   ├── routes/
│   └── server.js
├── design-patternsapp/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── classdiagram/
│       ├── implementation/
│       └── images/
├── LICENSE
└── README.md
```

## Screenshots

### Home

> Add a screenshot of the redesigned home page here.

### 23-Day Pattern Journey

> Add a screenshot of the pattern journey page here.

### Pattern Details

> Add screenshots showing code, class diagram, and implementation views.

### Case Studies

> Add screenshots of Parking Lot, Amazon Locker, and Ride Sharing case studies.

> Tip: save images inside `docs/screenshots/` and replace the placeholders above with Markdown image links.

## Run Locally

### Prerequisites

- Node.js 18 or newer
- npm
- MongoDB instance for backend features

### 1. Clone the repository

```bash
git clone https://github.com/shalini47ch/DesignHub.git
cd DesignHub
```

### 2. Start the frontend

```bash
cd design-patternsapp
npm install
npm start
```

Open **http://localhost:3000**.

### 3. Start the backend

In a separate terminal:

```bash
cd backend
npm install
npm start
```

Create the required backend environment configuration before starting the server, including your MongoDB connection string.

## Available Frontend Scripts

From `design-patternsapp/`:

```bash
npm start      # Start the development server
npm run build  # Create an optimized production build
npm test       # Run the test suite
```

## Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Open a pull request

## License

This project is licensed under the [MIT License](LICENSE).

## Author

**Shalini Choudhary**

- GitHub: [@shalini47ch](https://github.com/shalini47ch)
