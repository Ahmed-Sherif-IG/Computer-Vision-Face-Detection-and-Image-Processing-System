# Computer Vision Face Detection & Image Processing System

## Overview
This project is a real-time computer vision application that captures a live webcam feed and applies a range of image processing techniques alongside face detection and privacy filters. Developed as part of the CM2030 Graphics Programming module, the system demonstrates core concepts in image manipulation, colour space transformations, and object detection using JavaScript and the p5.js framework.

The application captures a fixed-resolution snapshot (160×120) from the webcam and uses it as a consistent input for all processing operations. This ensures that all transformations are applied uniformly and can be compared visually across different outputs.

---

## Features

- 📷 Real-time webcam capture and snapshot processing  
- 🎨 Grayscale conversion with brightness adjustment  
- 🌈 RGB channel extraction (Red, Green, Blue)  
- 🎚 Interactive thresholding using sliders (0–255 range)  
- 🔄 Colour space conversions:
  - HSV (Value channel extraction)
  - YCbCr (Luminance channel extraction)  
- 🧠 Face detection using Viola-Jones framework  
- 🔒 Face privacy filters:
  - Grayscale filter  
  - Pixelation (block-based rendering)  
  - Colour inversion  

---

## Technologies Used

- **JavaScript (ES6)**
- **p5.js** for rendering and image processing 
- **objectdetect.js** for face detection 
- HTML5 Canvas  
- Webcam API  

---

## How It Works

The system is structured using an object-oriented design, separating responsibilities into dedicated components:

- `WebcamManager` handles video capture and snapshot creation 
- `ImageProcessor` performs pixel-level transformations such as grayscale conversion, channel extraction, and thresholding  
- `FaceProcessor` detects faces using a pre-trained frontal face classifier and filters detections based on confidence 
- `FaceFilter` applies privacy effects like grayscale, pixelation, and inversion directly to detected face regions 

Face detection is implemented using a Haar cascade classifier, allowing the system to identify and track faces in real time. Once detected, filters can be applied dynamically using keyboard controls.

---

## How to Run

1. Download or clone the project  
2. Ensure all library files (p5.js, objectdetect.js) are included  
3. Open `index.html` in a browser (preferably Chrome) 
4. Allow webcam access when prompted  
5. Use the interface and sliders to interact with image processing features  

---

## Key Learnings

- Implemented pixel-level image manipulation using raw RGBA arrays  
- Gained practical experience with computer vision concepts such as face detection and filtering  
- Learned how to structure a modular application using object-oriented JavaScript  
- Understood limitations of rendering in p5.js and adapted by separating processing from drawing logic  
- Explored the impact of different colour spaces (RGB, HSV, YCbCr) on image segmentation  

---

## Known Issues

- Face detection may be inconsistent in low lighting  
- Performance may vary depending on device  
- Limited accuracy compared to modern deep learning models  

---

## Future Improvements

- Add adjustable pixelation block sizes for more flexible filtering  
- Improve face detection accuracy using modern deep learning models  
- Enhance UI with better layout and controls  
- Support multiple face tracking and performance optimization  

---