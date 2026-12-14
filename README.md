ResearchGPT – AI-Powered Research Assistant

An intelligent research assistant that helps users explore, understand, and analyze research papers using Retrieval-Augmented Generation (RAG) and Large Language Models (LLMs).

ResearchGPT combines a React Native mobile application with a FastAPI backend to provide AI-powered research paper analysis, contextual question answering, insights, and report generation.

✨ Features

* User Authentication: Secure user registration and login.
* Research Library: Upload and manage research papers.
* Paper Viewer: View uploaded research documents.
* AI Chat: Ask questions about research papers and receive context-grounded answers.
* RAG Pipeline: Retrieve relevant document content using semantic search.
* AI Insights: Generate research insights, including objectives, methodology, results, limitations, and future scope.
* Research Reports: Generate structured research reports.
* PDF Export: Export generated reports.

📱 Application Screenshots

Application Interface
<img width="1179" height="2556" alt="IMG_8247" src="https://github.com/user-attachments/assets/653ba4db-518e-4352-b850-e62060216185" />
<img width="1179" height="2556" alt="IMG_8246" src="https://github.com/user-attachments/assets/c15d9ad9-ad10-4606-8b75-ad798d58f865" />
<img width="1179" height="2556" alt="IMG_8245" src="https://github.com/user-attachments/assets/4675c459-9556-42d4-b3e8-40091451cc9d" />
<img width="1179" height="2556" alt="IMG_8244 2" src="https://github.com/user-attachments/assets/06600956-0e5a-4e81-96a1-a0cef51c741a" />
<img width="1179" height="2556" alt="IMG_8237" src="https://github.com/user-attachments/assets/dae5cc45-e461-4748-a291-643b50fbadec" />
<img width="1179" height="2556" alt="IMG_8236 2" src="https://github.com/user-attachments/assets/aa8a1242-0573-4ae6-99b4-f7a64559a2b4" />
<img width="1179" height="2556" alt="IMG_8235" src="https://github.com/user-attachments/assets/24035d00-eb6f-4e0e-9a40-930fc532e91a" />
<img width="1179" height="2556" alt="IMG_8234 2" src="https://github.com/user-attachments/assets/95cedb4b-7f88-400e-a76d-70f808d499d3" />
<img width="1179" height="2556" alt="IMG_8233 2" src="https://github.com/user-attachments/assets/4466406c-6f57-4e81-9ed8-f561ff66635d" />
<img width="1179" height="2556" alt="IMG_8232" src="https://github.com/user-attachments/assets/2d61decd-37ba-40c5-8130-4613af06d980" />
<img width="1179" height="2556" alt="IMG_8231" src="https://github.com/user-attachments/assets/b3cd0ac9-4642-4313-a698-a2393ad75a67" />
<img width="1179" height="2556" alt="IMG_8230 4" src="https://github.com/user-attachments/assets/684489f2-083f-49ed-981f-294b4ed691a7" />
<img width="1179" height="2556" alt="IMG_8229 2" src="https://github.com/user-attachments/assets/1a5c29f6-4415-4b88-b35a-52c9720d9822" />
<img width="1179" height="2556" alt="IMG_8228 2" src="https://github.com/user-attachments/assets/198d04b3-50f1-499d-88d2-3be8c92300e3" />
<img width="1179" height="2556" alt="IMG_8227" src="https://github.com/user-attachments/assets/a7291125-a0ee-4316-8521-b254055a96f9" />
<img width="1179" height="2556" alt="IMG_8226 2" src="https://github.com/user-attachments/assets/b94787d3-91f2-4697-b907-0c2b840ba8a3" />
<img width="1179" height="2556" alt="IMG_8225" src="https://github.com/user-attachments/assets/45a4a1f1-794d-466e-bb6b-916f97bc6f0c" />
<img width="1179" height="2556" alt="IMG_8224" src="https://github.com/user-attachments/assets/75353dcf-0a82-4000-a10a-87663feac796" />
<img width="1179" height="2556" alt="IMG_8223 2" src="https://github.com/user-attachments/assets/c788db0c-8058-4d7b-a7d5-9cb067953047" />
<img width="1179" height="2556" alt="IMG_8222 2" src="https://github.com/user-attachments/assets/e875a27a-960b-4a92-ab0a-434d7fab24bc" />


🛠️ Technology Stack

Frontend

* React Native
* TypeScript
* React Navigation
* Axios
* AsyncStorage

Backend

* Python
* FastAPI
* REST APIs

AI and RAG

* LangChain
* ChromaDB
* Ollama
* Llama 3.2 (3B)

🧠 RAG Architecture

Research Paper Upload
↓
PDF Text Extraction
↓
Document Chunking
↓
Embedding Generation
↓
ChromaDB Vector Storage
↓
User Query
↓
Semantic Retrieval of Relevant Chunks
↓
Context Construction
↓
LLM Processing using Llama 3.2
↓
Context-Grounded Response

📂 Project Structure

ResearchGPT/
│
├── backend/
│   ├── auth/
│   ├── database/
│   ├── rag/
│   ├── reports/
│   ├── security.py
│   ├── config.py
│   └── app.py
│
├── ResearchGPTMobile/
│   ├── src/
│   ├── App.tsx
│   ├── package.json
│   └── ...
│
├── screenshots/
├── .gitignore
└── README.md

🚀 Getting Started

Prerequisites

* Python
* Node.js and npm
* Ollama
* Expo Go or an Expo development build

1. Clone the repository

git clone https://github.com/Lavanya792/ResearchGPT.git
cd ResearchGPT

2. Backend Setup

cd backend

Create and activate a virtual environment:

python -m venv .venv
source .venv/bin/activate

Install backend dependencies:

pip install -r requirements.txt

Configure the required environment variables in a .env file.

Start FastAPI:

uvicorn app:app --host 0.0.0.0 --port 8000 --reload

API documentation:

http://localhost:8000/docs

3. Ollama Setup

Install Ollama and download the model:

ollama pull llama3.2:3b

Start Ollama:

ollama serve

4. Frontend Setup

Open another terminal:

cd ResearchGPT/ResearchGPTMobile
npm install

Start Expo:

npx expo start

Scan the QR code using Expo Go.

Configure the frontend API base URL to point to your backend’s accessible network address.

🔮 Future Scope

* Advanced multi-paper comparison.
* Research gap identification.
* Improved research recommendation system.
* Multi-agent research assistance.
* Enhanced citation and reference analysis.
* Personalized research recommendations.

👩‍💻 Author

Lavanya

B.Tech – Computer Science and Engineering (Data Science)

GitHub: Lavanya792

⸻

⭐ If you find this project interesting, consider giving the repository a star!
