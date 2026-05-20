# TalentStream: AI-Powered Full-Stack Job Portal & Automated Resume Screening System

An intelligent, full-stack recruitment platform designed to automate the initial candidate screening phase. The system pairs a high-throughput Node.js transactional backend with a Python-based Natural Language Processing (NLP) sub-layer to parse unstructured PDF resumes and rank applicants dynamically based on a calculated semantic similarity index.

## 🎓 Academic Blueprint Information
* [cite_start]**Course:** Major Project [cite: 8, 74, 120]
* [cite_start]**Subject Code:** 23ONMCR-753 
* [cite_start]**Academic Weight:** 12 Credits [cite: 120, 121]
* [cite_start]**Target Focus Areas:** Database Management Systems, Software Engineering, and Machine Learning [cite: 69, 72, 73]

---

## 🛠️ System Architecture & Technology Stack

The application uses a decoupled, three-tier architectural layout to separate presentation states, orchestrate server APIs, and run mathematical operations:

* **Frontend (Presentation Tier):** Built using React.js and styled with Tailwind CSS. It handles dynamic pipeline views and real-time score badges.
* **Backend Router (Logic Tier):** Powered by Node.js and Express.js. Orchestrates multi-part file uploads (via Multer), maps API endpoints, and handles communication with the underlying machine learning layers.
* **Core Machine Learning Engine:** Run using Python 3.x. Leverages `pypdf` for text extraction along with `scikit-learn` to transform text into numerical arrays using TF-IDF vectorization.
* **Database Layer (Data Tier):** Utilizes a relational schema (MySQL/PostgreSQL) to store structured profiles, job specifications, and ranked applicant records.

---

## 🧬 Core Screening Algorithm

The platform evaluates applicant compatibility mathematically. The text from a job description ($\mathbf{A}$) and a candidate's parsed resume ($\mathbf{B}$) are tokenized, stripped of English stopwords, and mapped as multidimensional vectors. The matching percentage is calculated instantly via the Cosine Similarity formula:

$$\text{Similarity Score} = \frac{\mathbf{A} \cdot \mathbf{B}}{\|\mathbf{A}\| \|\mathbf{B}\|} = \frac{\sum_{i=1}^{n} A_i B_i}{\sqrt{\sum_{i=1}^{n} A_i^2} \sqrt{\sum_{i=1}^{n} B_i^2}}$$

The final scalar score ($0.00$ to $100.00\%$) is saved directly to the database tracking ledger, allowing recruiters to instantly filter out lower-matching profiles.

---

## 📂 Project Repository Structure

```text
talentstream-ai-job-portal/
├── server.js              # Node.js Express server handling API routing & database pooling
├── screen_engine.py       # Python NLP engine running text cleaning and TF-IDF similarity
├── RecruiterDashboard.jsx # React client-side pipeline displaying ranked applicants
└── uploads/               # Local server folder where uploaded PDF files are temporarily stored
