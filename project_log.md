# Project Development Log

### Day 1: Foundation & Setup
* Created the project folder structure.
* Initialized the Python virtual environment and installed core libraries (PyTorch, Ultralytics).
* Configured Git version control and created the project documentation files.

### Day 2: AI Model Training
* Sourced and filtered the MS COCO 2017 dataset for residential furniture classes using FiftyOne.
* Converted dataset annotations to YOLO format.
* Trained YOLO11n on Google Colab using transfer learning.
* Evaluated model metrics (Precision, Recall, mAP50) and exported `best.pt` weights.

### Day 3: Backend & Frontend Integration
* Developed a FastAPI backend to handle image uploads and execute YOLO model inference.
* Set up an Angular 19 frontend workspace.
* Built the file upload UI and connected the frontend to the backend API.

### Day 4: UI/UX Polish & GitHub Preparation
* Implemented dynamic HTML5 Canvas rendering to draw bounding boxes over the original image.
* Added custom confidence-based color coding (Green > 75%, Yellow > 50%, Red < 50%) for better user readability.
* Fixed CSS layout shifts by creating a strict "Fixed Stage" layout for varying aspect ratios.
* Finalized repository structure, `.gitignore`, and README documentation for GitHub release.