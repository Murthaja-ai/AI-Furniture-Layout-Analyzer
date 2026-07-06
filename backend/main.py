from fastapi.middleware.cors import CORSMiddleware
import io
from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from PIL import Image
from ultralytics import YOLO

app = FastAPI(title="AI Residential Space & Furniture Layout Analyzer")

# Enable CORS so your Angular 19 frontend can communicate with the backend safely
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust this to your Angular port (e.g., ["http://localhost:4200"]) later
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load your custom weights trained during Phase 2
try:
    model = YOLO("best.pt")
except Exception as e:
    print(f"Error loading best.pt. Make sure the file is in the backend folder: {e}")

# Class names exactly matching your target metrics
CLASS_NAMES = ["chair", "couch", "bed", "dining table", "tv"]

@app.get("/")
def home():
    return {"status": "Backend running successfully", "framework": "FastAPI", "model": "YOLO11n"}

@app.post("/analyze-layout/")
async def analyze_layout(file: UploadFile = File(...)):
    try:
        # Read the uploaded image bytes
        image_bytes = await file.read()
        image = Image.open(io.BytesIO(image_bytes))

        # Run inference using the custom weights
        results = model.predict(source=image, conf=0.25)
        result = results[0]

        detections = []
        inventory_count = {name: 0 for name in CLASS_NAMES}

        # Parse bounding boxes, confidence scores, and classes
        for box in result.boxes:
            coords = box.xyxy[0].tolist()  # [xmin, ymin, xmax, ymax]
            conf = float(box.conf[0])
            cls_id = int(box.cls[0])
            class_name = CLASS_NAMES[cls_id]

            # Track inventory
            inventory_count[class_name] += 1

            detections.append({
                "class": class_name,
                "confidence": round(conf, 2),
                "bbox": [round(c, 1) for c in coords]
            })

        return JSONResponse(content={
            "success": True,
            "detections": detections,
            "inventory_count": inventory_count
        })

    except Exception as e:
        return JSONResponse(status_code=500, content={"success": False, "error": str(e)})