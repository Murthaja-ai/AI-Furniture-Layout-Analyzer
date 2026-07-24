# 🛋️ AI Residential Space & Furniture Layout Analyzer

![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![YOLO11](https://img.shields.io/badge/YOLO11-00FFFF?style=for-the-badge&logo=yolo&logoColor=black)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![Angular](https://img.shields.io/badge/Angular-DD0031?style=for-the-badge&logo=angular&logoColor=white)
![PyTorch](https://img.shields.io/badge/PyTorch-EE4C2C?style=for-the-badge&logo=pytorch&logoColor=white)
![OpenCV](https://img.shields.io/badge/OpenCV-5C3EE8?style=for-the-badge&logo=opencv&logoColor=white)
![Google Colab](https://img.shields.io/badge/Google_Colab-F9AB00?style=for-the-badge&logo=googlecolab&logoColor=white)

An end-to-end Computer Vision application for automated furniture detection and residential space analysis using YOLO11n, FastAPI, and Angular.


### 🚀 Live Demo Preview
![Real-Time Inference Demo](images/demo.gif)
*(Above: The Angular frontend transmitting an image to the FastAPI backend, which executes YOLO11n inference and returns dynamic HTML5 Canvas bounding boxes).*

---

## ⭐ Project Highlights
- **Custom-trained YOLO11n model** via transfer learning on MS COCO.
- **End-to-end AI pipeline** from dataset extraction to web deployment.
- **FastAPI REST backend** for high-speed inference.
- **Angular 19 frontend** for decoupled user interaction.
- **Interactive visualization** with confidence-based color coding for detected furniture objects.
- **Real-time furniture inventory** auto-generated per room.

---

## 🎯 Key Features & Real-World Applications

### Applications
- **Real Estate Property Analysis:** Automated room understanding and property tagging.
- **Hotel Room Inventory:** Scalable asset tracking and missing furniture detection.
- **Interior Design Planning:** Space optimization and layout analytics.
- **Smart Building Analytics:** AI-powered spatial awareness systems.

### Features
- **Automated Inventory:** Generates instant furniture counts.
- **High-Speed Inference:** Powered by a Python FastAPI backend and Uvicorn ASGI server.
- **Responsive UI:** Upload room images through an interactive web interface with an auto-scaling canvas architecture.

---

## 📸 Demo Gallery

<p align="center">
  <img src="images/landing_page.png" width="45%" alt="Landing Page">
  <img src="images/output3.png" width="45%" alt="Detection Result 1">
</p>
<p align="center">
  <img src="images/detection2.png" width="45%" alt="Detection Result 2">
  <img src="images/detection3.png" width="45%" alt="Detection Result 3">
</p>

---

## 🏗️ System Architecture & Workflow

    User Uploads Image 
          ↓ 
    Angular 19 Frontend (FormData)
          ↓ 
    FastAPI Backend API (REST)
          ↓ 
    YOLO11n Model (best.pt)
          ↓ 
    Bounding Boxes + Inventory JSON
          ↓ 
    Results Displayed in Browser (Canvas)

---

## 📊 Key Results & Evaluation (mAP50)

### Global Evaluation
| Metric | Value |
| :--- | :--- |
| **Precision** | 0.656 |
| **Recall** | 0.488 |
| **mAP50** | 0.540 |

### Class-wise Performance
| Class | mAP50 Score | Notes |
| :--- | :--- | :--- |
| 🛏️ Bed | 72.2% | Highest performance due to consistent visual structure and large pixel area. |
| 📺 TV | 69.8% | |
| 🛋️ Couch | 48.9% | |
| 🍽️ Dining Table | 47.3% | |
| 🪑 Chair | 31.6% | Most challenging due to severe occlusion, small size, and high shape variance. |

### Training Evidence
![Training Metrics](images/results.png)
*(Above: Training loss convergence showcasing stable model learning across 30 epochs).*

![Confusion Matrix](images/confusion_matrix_normalized.png)
*(Above: Normalized Confusion Matrix detailing class-conditional performance and background isolation).*

---

## 🛠️ Technology Stack
- **Computer Vision & AI:** Ultralytics YOLO11n, PyTorch, OpenCV, FiftyOne, NumPy, Pillow
- **Backend Engineering:** Python, FastAPI, Uvicorn (ASGI)
- **Frontend Engineering:** Angular 19, TypeScript, HTML5 Canvas, CSS Flexbox
- **Infrastructure:** Google Colab, Nvidia Tesla T4 GPU, Git

---

## 💻 Setup & Installation (For Developers)

To run this project locally, you will need to start both the FastAPI backend and the Angular frontend.

### 1. Backend Setup (FastAPI)
```bash
git clone https://github.com/Murthaja-ai/AI-Furniture-Layout-Analyzer.git
cd AI-Furniture-Layout-Analyzer/backend

# Create and activate a virtual environment
python -m venv venv
.\venv\Scripts\activate   # Windows
source venv/bin/activate # Mac/Linux

# Install dependencies & run server
pip install -r requirements.txt
python -m uvicorn main:app --reload
```
*The backend API will be available at http://127.0.0.1:8000*

### 2. Frontend Setup (Angular)
Open a **new, separate terminal**:
```bash
cd AI-Furniture-Layout-Analyzer/frontend

# Install Node modules & start server
npm install
ng serve --open
```

*The frontend application will automatically open in your browser at http://localhost:4200*

---

## 📁 Repository Structure

    AI_Furniture_Analyzer/
    │
    ├── backend/               # FastAPI server, inference logic, and best.pt
    ├── frontend/              # Angular 19 web application UI
    ├── images/                # Screenshots, GIFs, and evaluation metrics
    ├── .gitignore             # Git ignore rules
    └── README.md              # Project documentation

---

## 🚀 Future Improvements
- Expand the training footprint to 4,000+ images to boost target feature exposure.
- Integrate a custom interior layout recommendation engine based on bounding box proximity.
- Upgrade to the YOLO11m (Medium) model variant to improve low-confidence chair boundary tracking.
- Deploy the decoupled architecture to the cloud (AWS or Render/Vercel).

---

## 👨‍💻 Author
**Murthaja Afham**  
*AI Developer | Machine Learning & Computer Vision | MSc Statistics*  
[![GitHub](https://img.shields.io/badge/GitHub-Murthaja--ai-181717?style=for-the-badge&logo=github)](https://github.com/Murthaja-ai)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Murthaja%20Afham-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/murthaja-afham/)