# Rohan Chakraborty — AI & Full-Stack Software Engineer

> Production-grade LLM architecture, multi-agent orchestration (LangGraph), and high-throughput async backends (FastAPI, Node.js, TypeScript).

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![AWS](https://img.shields.io/badge/AWS-232F3E?style=flat-square&logo=amazon-aws&logoColor=white)](https://aws.amazon.com/)

---

## ⚡ Overview

This repository contains the source code for my interactive portfolio and developer console. Built with a modern terminal-inspired aesthetic, high-density system metrics, interactive DAG workflow evaluation engines, and automated ATS-optimized DOCX/PDF resume generation.

### Key Capabilities
- **Node-Based AI Pipeline Validation Engine**: Interactive visual DAG workflow builder with real-time cycle detection ($O(V+E)$ complexity DFS) for AI pipeline authors.
- **Aegis + Vanguard Defense Gateway**: Zero-trust AI security validation platform intercepting prompt injections and adversarial inputs.
- **Interactive Resume Console**: Fully responsive ATS resume inspector with live print-to-PDF rendering and Microsoft Word (`.docx`) document synthesis.
- **GitHub Telemetry**: Live activity feed showcasing open-source contributions and development activity.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Motion (Framer Motion), Lucide Icons
- **Backend & Document Engine**: Node.js, Express, Vite, `docx` synthesis library
- **AI & Systems Integration**: FastAPI, Pydantic, NetworkX, LangChain / LangGraph, Gemini API

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: v18.0.0 or higher
- **npm** or **pnpm** or **bun**

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/rjc2106/rohan-ai-portfolio.git
   cd rohan-ai-portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
   Optionally add `GEMINI_API_KEY` in `.env` if utilizing AI evaluation endpoints.

4. Start the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Build & Deployment

To generate the production build:

```bash
npm run build
```

To preview the built assets locally:

```bash
npm run preview
```

---

## 📄 License

MIT © [Rohan Chakraborty](https://github.com/rjc2106)
