import { Component, ElementRef, ViewChild, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  selectedFile: File | null = null;
  imagePreviewUrl: string | null = null;
  results: any = null;
  isLoading = false;

  @ViewChild('imageCanvas') imageCanvas!: ElementRef<HTMLCanvasElement>;

  constructor(private cdr: ChangeDetectorRef) {}

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.imagePreviewUrl = e.target.result;
        this.results = null; 

        // 👻 GHOST CANVAS FIX: Crush the old canvas down to 0 pixels
        if (this.imageCanvas && this.imageCanvas.nativeElement) {
          const canvas = this.imageCanvas.nativeElement;
          canvas.width = 0;
          canvas.height = 0;
        }

        this.cdr.detectChanges(); // Wake up UI
      };
      reader.readAsDataURL(file);
    }
  }

  async analyzeLayout() {
    if (!this.selectedFile) return;

    this.isLoading = true;
    this.cdr.detectChanges(); 

    const formData = new FormData();
    formData.append('file', this.selectedFile);

    try {
      const response = await fetch('http://127.0.0.1:8000/analyze-layout/', {
        method: 'POST',
        body: formData,
      });
      
      this.results = await response.json();
      console.log("🕵️ BACKEND DATA RECEIVED:", this.results);
      
      // 🛠️ THE FIX: Force Angular to update the HTML and create the Canvas immediately
      this.cdr.detectChanges();
      
      // 🛠️ THE FIX: Wait 50 milliseconds to guarantee the canvas is ready, then draw
      setTimeout(() => {
        this.drawBoundingBoxes();
      }, 50);

    } catch (error) {
      console.error('Fetch/Drawing Error:', error);
      alert('An error occurred during analysis.');
    } finally {
      this.isLoading = false;
      this.cdr.detectChanges(); 
    }
  }

  drawBoundingBoxes() {
    if (!this.results || !this.results.detections || !this.imagePreviewUrl) return;

    const canvas = this.imageCanvas.nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Define our Confidence Constants here (No Magic Numbers!)
    const HIGH_CONFIDENCE = 0.75;
    const MEDIUM_CONFIDENCE = 0.50;

    const img = new Image();
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      this.results.detections.forEach((det: any) => {
        const [x1, y1, x2, y2] = det.bbox;
        const width = x2 - x1;
        const height = y2 - y1;

        // Determine color based on our constants
        let boxColor = '#FF4444'; // Red for Low
        if (det.confidence >= HIGH_CONFIDENCE) boxColor = '#00C851'; // Green for High
        else if (det.confidence >= MEDIUM_CONFIDENCE) boxColor = '#FFBB33'; // Yellow for Medium

        ctx.strokeStyle = boxColor;
        ctx.lineWidth = Math.max(2, img.width * 0.005);
        ctx.strokeRect(x1, y1, width, height);

        ctx.fillStyle = boxColor;
        const fontSize = Math.max(16, img.width * 0.02);
        ctx.font = `bold ${fontSize}px Arial`;
        const label = `${det.class} (${Math.round(det.confidence * 100)}%)`;
        const textWidth = ctx.measureText(label).width;
        ctx.fillRect(x1, y1 - fontSize - 4, textWidth + 8, fontSize + 4);

        ctx.fillStyle = '#000000';
        ctx.fillText(label, x1 + 4, y1 - 4);
      });
    };
    img.src = this.imagePreviewUrl;
  }
}