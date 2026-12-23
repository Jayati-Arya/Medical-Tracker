\# 🏥 MedTracker – AI-Powered Medical Records Manager



<p align="center">

&#x20; A Full-Stack Digital Healthcare Management Platform

</p>



<p align="center">

&#x20; <b>Next.js · React · Node.js · Express.js · MongoDB · AI · RAG</b>

</p>



\---



\## 📌 About the Project



\*\*MedTracker – Medical Records Manager\*\* is a full-stack digital healthcare management platform designed to help patients securely manage their medical information, reports, prescriptions, appointments, and health records through a centralized application.



The platform combines modern web technologies with AI-powered capabilities to simplify medical document management and provide intelligent assistance for understanding healthcare information.



Users can upload medical reports, access AI-generated medical summaries, manage medications and appointments, and interact with an AI healthcare assistant.



The project follows a modular architecture with a Next.js frontend, Node.js and Express backend, MongoDB database, and supporting AI services.



\## ✨ Key Features



\### 1. User Authentication \& Profile Management

\- Secure user registration and login.

\- JWT-based authentication.

\- Google OAuth 2.0 login integration.

\- Protected application routes.

\- Password recovery functionality.

\- User profile creation and management.

\- Secure logout and session management.



\### 2. Interactive Healthcare Dashboard

\- Centralized health overview.

\- Quick statistics for reports, appointments, medications, and check-ups.

\- Recent activity tracking.

\- Quick navigation to healthcare modules.

\- Integrated contact and support functionality.



\### 3. Medical Reports Management

\- Upload and manage medical reports.

\- Organize reports by category, date, and doctor.

\- View and access uploaded medical documents.

\- Secure PDF viewing through authenticated proxy routes.

\- Download and manage medical reports.

\- AI-powered extraction of clinical information.

\- Structured medical summaries with Markdown formatting.



\### 4. AI-Powered Medical Assistant

\- AI-based medical report summarization.

\- Integration with LLaMA and Google Gemini.

\- AI-generated structured responses.

\- Natural-language interaction through a healthcare chatbot.

\- Document-based question answering through the RAG subsystem.

\- Retrieval, relevance reranking, and evidence-grounded responses when configured.



\### 5. Medication \& Prescription Management

\- Maintain active and past medication records.

\- Track medication names, dosage, and frequency.

\- Manage medication schedules.

\- Mark medications as taken.

\- Monitor refill information.



\### 6. Appointment Management

\- Create and manage appointments.

\- View upcoming and past appointments.

\- Track appointment status.

\- Maintain doctor, hospital, and specialty information.

\- Cancel or delete appointments.



\### 7. Health Profile \& Activity Monitoring

\- Manage personal information.

\- Access health metrics.

\- View recent account activities.

\- Maintain organized healthcare information.



\### 8. Contact \& Support

\- Integrated contact form.

\- Submit support requests.

\- Email-based communication support.



\---



\## 🛠️ Technology Stack



| Category | Technologies |

|---|---|

| Frontend Framework | Next.js 16 |

| UI Library | React |

| Programming Language | JavaScript |

| Styling | Tailwind CSS |

| Backend Runtime | Node.js |

| Backend Framework | Express.js |

| Database | MongoDB |

| ODM | Mongoose |

| Authentication | JWT, Google OAuth 2.0 |

| AI Integration | Google Gemini, LLaMA |

| AI Service | FastAPI, Python |

| Retrieval Database | PostgreSQL, pgvector |

| Caching | Redis |

| File Upload | Multer, Cloudinary |

| Email Service | Nodemailer |

| Logging | Winston |

| Testing | Vitest, Pytest |

| Version Control | Git and GitHub |



\---



\## 🏗️ System Architecture



MedTracker uses a modular full-stack architecture in which the frontend communicates with the Express backend through REST APIs.



```text

&#x20;                  USER

&#x20;                    |

&#x20;                    v

&#x20;            NEXT.JS FRONTEND

&#x20;              React + UI

&#x20;                    |

&#x20;                    v

&#x20;             REST API REQUEST

&#x20;                    |

&#x20;                    v

&#x20;           NODE.JS + EXPRESS

&#x20;               BACKEND

&#x20;                    |

&#x20;         +----------+----------+

&#x20;         |          |          |

&#x20;         v          v          v

&#x20;      MongoDB   Cloudinary   JWT Auth

&#x20;         |

&#x20;         v

&#x20;    HEALTHCARE DATA

&#x20;         |

&#x20;         v

&#x20;      AI / RAG LAYER

&#x20;         |

&#x20;         v

&#x20;      FASTAPI SERVICE

&#x20;         |

&#x20;         v

&#x20;   DOCUMENT RETRIEVAL

&#x20;         |

&#x20;         v

&#x20;     VECTOR SEARCH

&#x20;         |

&#x20;         v

&#x20;      RERANKING

&#x20;         |

&#x20;         v

&#x20;    LLM GENERATION

&#x20;         |

&#x20;         v

&#x20;   GROUNDED RESPONSE

&#x20;         |

&#x20;         v

&#x20;     FRONTEND CHATBOT

```



\### Architecture Overview



\- \*\*Frontend:\*\* Provides the user interface, navigation, forms, dashboard, and medical record management.

\- \*\*Backend:\*\* Handles authentication, business logic, API requests, and database operations.

\- \*\*MongoDB:\*\* Stores user accounts, appointments, medication records, medical reports, and other application data.

\- \*\*Cloudinary:\*\* Supports cloud-based file storage.

\- \*\*AI Services:\*\* Support medical report summarization and intelligent responses.

\- \*\*RAG Service:\*\* Provides document ingestion, retrieval, reranking, and evidence-grounded querying.



\---



\## 📂 Project Structure



```text

Medical-Tracker/

│

├── medtracker-frontend/

│   ├── public/

│   ├── src/

│   │   ├── app/

│   │   │   ├── (protected)/

│   │   │   │   ├── dashboard/

│   │   │   │   ├── appointments/

│   │   │   │   ├── medications/

│   │   │   │   ├── reports/

│   │   │   │   └── profile/

│   │   │   ├── api/

│   │   │   ├── components/

│   │   │   ├── login/

│   │   │   └── resetpassword/

│   │   ├── context/

│   │   └── lib/

│   ├── package.json

│   └── .env.example

│

├── medtracker-backend/

│   ├── config/

│   ├── controllers/

│   ├── middleware/

│   ├── models/

│   ├── routes/

│   ├── services/

│   ├── rag-service/

│   │   ├── app/

│   │   ├── eval/

│   │   └── tests/

│   ├── aws-embedding/

│   ├── aws-rerank/

│   ├── scripts/

│   ├── tests/

│   ├── utils/

│   ├── index.js

│   ├── package.json

│   └── .env.example

│

└── README.md

```



\---



\## ⚙️ Prerequisites



Before running the project, install:



\- Node.js 18 or higher.

\- npm.

\- Git.

\- MongoDB local installation or MongoDB Atlas account.

\- Python 3.10 or compatible version for the RAG service.

\- PostgreSQL with pgvector if using the vector retrieval subsystem.

\- Redis if using Redis-based caching.



You also need the appropriate credentials for the external services enabled in your configuration.



\---



\## 🚀 Installation \& Setup



\### Step 1: Clone the Repository



```bash

git clone https://github.com/Jayati-Arya/Medical-Tracker.git



cd Medical-Tracker

```



\### Step 2: Configure the Backend



Open a terminal in the project root:



```bash

cd medtracker-backend

npm install

```



Create a `.env` file inside `medtracker-backend` using `.env.example` as a reference.



Example configuration:



```env

PORT=5000

NODE\_ENV=development



MONGO\_URI=mongodb://localhost:27017/medtracker



JWT\_SECRET=your\_jwt\_secret

JWT\_EXPIRE=7d



CLOUDINARY\_CLOUD\_NAME=your\_cloud\_name

CLOUDINARY\_API\_KEY=your\_api\_key

CLOUDINARY\_API\_SECRET=your\_api\_secret



HF\_TOKEN=your\_hugging\_face\_token

GEMINI\_API\_KEY=your\_gemini\_api\_key



GOOGLE\_CLIENT\_ID=your\_google\_client\_id



CLIENT\_URL=http://localhost:3000

ALLOWED\_ORIGINS=http://localhost:3000



REDIS\_URL=redis://localhost:6379



RAG\_SERVICE\_URL=http://localhost:8000

RAG\_SERVICE\_SECRET=your\_rag\_service\_secret

```



Add any other required variables from the backend `.env.example` file.



Start the backend:



```bash

npm run dev

```



The backend API will run at:



`http://localhost:5000`



\### Step 3: Configure the Frontend



Open a separate terminal:



```bash

cd medtracker-frontend

npm install

```



Create a `.env.local` file in the frontend directory.



```env

NEXT\_PUBLIC\_API\_URL=http://localhost:5000/api

```



Start the frontend:



```bash

npm run dev

```



Open the application:



`http://localhost:3000`



\### Step 4: Configure the RAG Service



If you want to run the document retrieval subsystem, open another terminal:



```bash

cd medtracker-backend/rag-service

```



Create and activate a Python virtual environment:



```bash

python -m venv venv

```



Windows PowerShell:



```powershell

.\\venv\\Scripts\\Activate.ps1

```



Install dependencies:



```bash

pip install -r requirements.txt

```



Start the FastAPI application:



```bash

uvicorn app.main:app --reload --port 8000

```



Configure the required database, embedding, and service credentials before enabling RAG functionality.



\---



\## 🔐 Environment Variables



The application uses environment variables to manage sensitive configuration.



Important variables include:



| Variable | Purpose |

|---|---|

| PORT | Backend server port |

| MONGO\_URI | MongoDB database connection |

| JWT\_SECRET | JWT signing secret |

| JWT\_EXPIRE | Token expiration |

| CLOUDINARY\_CLOUD\_NAME | Cloudinary account |

| CLOUDINARY\_API\_KEY | Cloudinary API access |

| CLOUDINARY\_API\_SECRET | Cloudinary secret |

| GEMINI\_API\_KEY | Google Gemini integration |

| HF\_TOKEN | Hugging Face access |

| GOOGLE\_CLIENT\_ID | Google OAuth configuration |

| REDIS\_URL | Redis connection |

| RAG\_SERVICE\_URL | FastAPI service address |

| PG\_RAG\_DATABASE\_URL | PostgreSQL RAG database |



\*\*Security:\*\* Never commit `.env`, `.env.local`, API credentials, access tokens, or passwords to GitHub. Use the `.env.example` files as templates.



\---



\## 🔗 API Endpoints



The backend exposes REST API endpoints for the main application modules.



\### Authentication – `/api/auth`



| Method | Endpoint | Description |

|---|---|---|

| POST | `/api/auth/register` | Register a new user |

| POST | `/api/auth/login` | User login |

| POST | `/api/auth/google` | Google authentication |

| GET | `/api/auth/me` | Get current user |

| POST | `/api/auth/logout` | Logout |



\### Profile – `/api/profile`



| Method | Endpoint | Description |

|---|---|---|

| GET | `/api/profile` | Get user profile |

| PUT | `/api/profile` | Update profile |

| GET | `/api/profile/summary` | Get health summary |

| PUT | `/api/profile/change-password` | Change password |



\### Appointments – `/api/appointments`



| Method | Endpoint | Description |

|---|---|---|

| GET | `/api/appointments` | Get appointments |

| GET | `/api/appointments/upcoming` | Upcoming appointments |

| GET | `/api/appointments/past` | Past appointments |

| POST | `/api/appointments` | Create appointment |

| PUT | `/api/appointments/:id/cancel` | Cancel appointment |

| DELETE | `/api/appointments/:id` | Delete appointment |



\### Medications – `/api/medications`



| Method | Endpoint | Description |

|---|---|---|

| GET | `/api/medications` | Get medications |

| GET | `/api/medications/schedule` | Get medication schedule |

| POST | `/api/medications` | Add medication |

| POST | `/api/medications/:id/take` | Mark medication as taken |

| POST | `/api/medications/:id/refill` | Process refill |

| DELETE | `/api/medications/:id` | Delete medication |



\### Medical Reports – `/api/reports`



| Method | Endpoint | Description |

|---|---|---|

| GET | `/api/reports/my` | Get user reports |

| POST | `/api/reports/upload` | Upload medical report |

| DELETE | `/api/reports/:id` | Delete report |



\### Tests – `/api/tests`



| Method | Endpoint | Description |

|---|---|---|

| GET | `/api/tests/my` | Get user test records |

| POST | `/api/tests` | Create test record |

| DELETE | `/api/tests/:id` | Delete test record |



\### Activity – `/api/activity`



| Method | Endpoint | Description |

|---|---|---|

| GET | `/api/activity` | Get recent activity |



\### AI Chatbot – `/api/chatbot`



| Method | Endpoint | Description |

|---|---|---|

| POST | `/api/chatbot/chat` | Send message to AI assistant |



\*Note: Protected endpoints require valid authentication. Refer to the backend route definitions for the complete API contract.\*



\---



\## 🔑 Authentication



MedTracker uses JSON Web Tokens (JWT) to secure protected API routes.



Include the token in the Authorization header:



```http

Authorization: Bearer <your\_jwt\_token>

```



Google OAuth 2.0 is also integrated for Google-based login.



\---



\## 🗄️ Database Models



The backend uses Mongoose models to organize application data.



| Model | Purpose |

|---|---|

| User | User accounts and profile information |

| Appointment | Doctor appointment records |

| Medication | Medication and prescription details |

| Report | Uploaded medical reports |

| Test | Medical test information |

| Healthmetric | Health measurements |

| ContactMessage | Contact and support messages |



\---



\## 🧠 AI \& RAG Architecture



MedTracker integrates AI services for medical report understanding and intelligent user interaction.



\### AI Medical Summarization

\- LLaMA-based medical report extraction.

\- Google Gemini integration.

\- Structured Markdown response formatting.

\- AI-assisted document understanding.



\### Retrieval-Augmented Generation (RAG)

The RAG subsystem is designed to retrieve relevant information from a user's historical healthcare records.



Its architecture includes:



\- FastAPI-based document ingestion and retrieval.

\- PostgreSQL with pgvector for vector storage.

\- Hybrid retrieval using vector and full-text search.

\- CrossEncoder-based reranking.

\- Evidence grounding and citation support.

\- User-level data isolation.



MongoDB remains the primary application data store, while the RAG index is designed to be rebuildable from the source records.



\*\*Healthcare Safety Boundary:\*\* The AI assistant is intended to help retrieve, summarize, and organize medical information. It is not a replacement for qualified medical professionals and should not be used as a substitute for diagnosis or treatment.



\---



\## 🧪 Testing



\### Backend Testing



```bash

cd medtracker-backend

npm test

```



Run syntax validation if the configured script is available:



```bash

npm run check

```



\### RAG Service Testing



```bash

cd medtracker-backend/rag-service

pytest

```



\---



\## 🔄 CI/CD Pipeline



The backend repository includes a GitHub Actions workflow.



The CI workflow supports:



\- Clean dependency installation using `npm ci`.

\- JavaScript syntax checks.

\- Unit and integration testing.

\- Conditional Render deployment after successful tests.



To enable Render deployment, configure the `RENDER\_DEPLOY\_HOOK` GitHub Actions secret in repository settings and configure the required production environment variables in Render.



\---



\## 🔮 Future Enhancements



\- Advanced healthcare analytics and visualizations.

\- Improved medical document understanding.

\- Medication reminder notifications.

\- Real-time doctor-patient communication.

\- Family health record sharing.

\- Enhanced AI-based document retrieval.

\- Improved mobile experience.

\- Additional privacy and security enhancements.



\---



\## 🤝 Contributing



Contributions are welcome!



1\. Fork the repository.

2\. Create a feature branch.



```bash

git checkout -b feature/YourFeature

```



3\. Commit your changes.



```bash

git commit -m "Add YourFeature"

```



4\. Push your branch.



```bash

git push origin feature/YourFeature

```



5\. Open a Pull Request.



\---



\## 👩‍💻 Developer



\*\*Jayati Arya\*\*



\- GitHub: \[Jayati-Arya](https://github.com/Jayati-Arya)

\- Project Repository: \[Medical-Tracker](https://github.com/Jayati-Arya/Medical-Tracker)



\---



\## 📜 License



This project is developed for educational and development purposes. A formal license can be added if the project is distributed as open-source software.



\---



<p align="center">

&#x20; <b>MedTracker – Making Healthcare Information More Organized, Accessible, and Intelligent.</b>

</p>

