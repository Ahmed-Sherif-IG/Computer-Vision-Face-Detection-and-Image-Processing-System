/*
=====================================================
CM2030 – Graphics Programming
=====================================================

This application is an image processing system that uses a live webcam feed to perform a range of pixel-based image manipulations and face privacy filters. 
The program captures a snapshot from the webcam at a fixed resolution of 160×120 pixels, which is then reused as the input for all subsequent image processing 
tasks to ensure consistency across outputs.

Once a snapshot is taken, the image is converted to grayscale while simultaneously reducing brightness by 20%. This operation is performed using direct access to the pixel 
array and includes clamping to prevent pixel intensity values from dropping below zero. The original image is also separated into its red, green, and blue colour channels, 
each displayed as a grayscale representation of the selected channel.

Interactive thresholding is implemented for each RGB channel using sliders with values ranging from 0 to 255. 
Thresholding is applied by comparing each pixel’s channel value to the selected threshold and producing a binary image. In addition, 
two colour space conversions are implemented: HSV and YCbCr. For HSV, only the Value (V) channel is used, 
while for YCbCr, the luminance (Y) channel is extracted using the ITU BT.601 standard. 
Thresholding is then applied to these channels to demonstrate how colour space selection affects segmentation results.

Face detection is implemented using the objectdetect frontal face detector, following the approach demonstrated in the lecture materials. 
Detected faces are highlighted with bounding boxes, and privacy filters can be applied using keyboard input. Three privacy filters are supported: grayscale, 
inverted colours, and pixelation. The pixelation filter first converts the detected face region to grayscale, then divides it into fixed 5×5 pixel blocks. 
For each block, the average pixel intensity is calculated using the pixel array, and a filled circle with no stroke is drawn at the centre of the block using the p5.js circle function. 

During development, several challenges were encountered, particularly when implementing the pixelation filter. 
Drawing shapes directly into a p5.Image is not supported by p5.js, which required the pixelated face to be rendered at draw time instead of modifying the image buffer directly. 
Another challenge was managing rendering order to prevent processed faces from being overwritten during each frame. 
These issues were resolved by restructuring the drawing logic and separating image processing from rendering responsibilities.

Overall, the project successfully meets the requirements of the coursework. The code is structured using an object-oriented approach, 
with separate classes handling webcam input, image processing, face detection, and face filters. This separation improves readability, 
maintainability, and reuse. Given more time, the project could be extended by adding adjustable pixelation block sizes or additional colour space–based filters to 
further enhance interactivity and creativity.
=====================================================
*/



var webcam;
var processor;
var hasSnapshot = false;

// fixed resolution 
var IMG_W = 160;
var IMG_H = 120;

// processed images
var grayImage;
var redImg;
var greenImg;
var blueImg;

// thresholded images
var redThresh;
var greenThresh;
var blueThresh;

// HSV 
var hsvVImg;
// YCbCr 
var ycbcrYImg;

// HSV threshold
var hsvThreshImg;
var hsvSlider;
// YCbCr threshold
var ycbcrThreshImg;
var ycbcrSlider;

// face detection
var faceProcessor;
var faces;

// face privacy mode
// 0=none, 1=gray, 2=pixel, 3=invert
var faceMode = 0;
var faceFilter;

// sliders
var redSlider;
var greenSlider;
var blueSlider;

function setup() {
    createCanvas(800, 1000);
    pixelDensity(1);

    webcam = new WebcamManager(IMG_W, IMG_H);
    processor = new ImageProcessor();

    faceProcessor = new FaceProcessor(IMG_W, IMG_H);
    

    faceFilter = new FaceFilter();



    grayImage = null;
    redImg = null;
    greenImg = null;
    blueImg = null;

    redThresh = null;
    greenThresh = null;
    blueThresh = null;

    hsvVImg = null;
    ycbcrYImg = null;

    // sliders (0–255) — top right
    redSlider = createSlider(0, 255, 128);
    redSlider.position(width - 140, 320);

    greenSlider = createSlider(0, 255, 128);
    greenSlider.position(width - 140, 350);

    blueSlider = createSlider(0, 255, 128);
    blueSlider.position(width - 140, 380);

    // HSV threshold slider (0–255)
    hsvSlider = createSlider(0, 255, 128);
    hsvSlider.position(width - 140, 640);
    // YCbCr Y threshold slider (0–255)
    ycbcrSlider = createSlider(0, 255, 128);
    ycbcrSlider.position(width - 140, 660);


}

function draw() {
    background(220);

    // slider labels + values
    fill(0);
    noStroke();
    text("Red Threshold: " + redSlider.value(), width - 270, 335);
    text("Green Threshold: " + greenSlider.value(), width - 270, 365);
    text("Blue Threshold: " + blueSlider.value(), width - 270, 395);
    text("HSV V Threshold: " + hsvSlider.value(), width - 270, 655);
    text("YCbCr Y Threshold: " + ycbcrSlider.value(), width - 270, 675);



    // webcam snapshot
    webcam.display(0, 0);
    label("Webcam image", 0, IMG_H);

    // grayscale image
    if (grayImage) {
        image(grayImage, IMG_W + 20, 0);
        label("Grayscale -20%", IMG_W + 20, IMG_H);
    }

    // RGB channels
    if (redImg) {
        image(redImg, 0, IMG_H + 40);
        label("Red channel", 0, IMG_H * 2 + 40);
    }

    if (greenImg) {
        image(greenImg, IMG_W + 20, IMG_H + 40);
        label("Green channel", IMG_W + 20, IMG_H * 2 + 40);
    }

    if (blueImg) {
        image(blueImg, (IMG_W + 20) * 2, IMG_H + 40);
        label("Blue channel", (IMG_W + 20) * 2, IMG_H * 2 + 40);
    }

    // LIVE thresholding 
    if (hasSnapshot) {

        redThresh = processor.thresholdChannel(
            webcam.snapshot, 'r', redSlider.value()
        );

        greenThresh = processor.thresholdChannel(
            webcam.snapshot, 'g', greenSlider.value()
        );

        blueThresh = processor.thresholdChannel(
            webcam.snapshot, 'b', blueSlider.value()
        );
        hsvThreshImg = processor.thresholdChannel(
            hsvVImg, 'r', hsvSlider.value()
        );
        ycbcrThreshImg = processor.thresholdChannel(
            ycbcrYImg, 'r', ycbcrSlider.value()
        );
    }

    if (hasSnapshot) {

        var faceX = 0;
        var faceY = IMG_H * 4 + 160;

        // draw webcam snapshot
        image(webcam.snapshot, faceX, faceY);
        label("Face detection", faceX, IMG_H * 5 + 160);

        // draw face bounding boxes with OFFSET
        if (faces && faces.length > 0) {

            noFill();
            stroke(255, 0, 0);
            strokeWeight(2);

            for (var i = 0; i < faces.length; i++) {

                var f = faces[i];
                var fx = f[0];
                var fy = f[1];
                var fw = f[2];
                var fh = f[3];

                // extract face region
                var faceRegion = webcam.snapshot.get(fx, fy, fw, fh);

                if (faceMode === 2) {
                    faceFilter.pixelate(
                        faceRegion,
                        fx + faceX,
                        fy + faceY
                    );
                } else {
                    faceFilter.apply(faceRegion, faceMode);
                    image(faceRegion, fx + faceX, fy + faceY, fw, fh);
                }


                // draw red bounding box
                noFill();
                stroke(255, 0, 0);
                rect(fx + faceX, fy + faceY, fw, fh);
            }

        }
    }

    // thresholded images
    if (redThresh) {
        image(redThresh, 0, IMG_H * 2 + 80);
        label("Red threshold", 0, IMG_H * 3 + 80);
    }

    if (greenThresh) {
        image(greenThresh, IMG_W + 20, IMG_H * 2 + 80);
        label("Green threshold", IMG_W + 20, IMG_H * 3 + 80);
    }

    if (blueThresh) {
        image(blueThresh, (IMG_W + 20) * 2, IMG_H * 2 + 80);
        label("Blue threshold", (IMG_W + 20) * 2, IMG_H * 3 + 80);
    }
    if (hsvThreshImg) {
        image(hsvThreshImg, IMG_W + 20, IMG_H * 4 + 160);
        label("HSV V Threshold", IMG_W + 20, IMG_H * 5 + 160);
    }
    if (ycbcrThreshImg) {
        image(ycbcrThreshImg, (IMG_W + 20) * 2, IMG_H * 4 + 160);
        label("YCbCr Y Threshold", (IMG_W + 20) * 2, IMG_H * 5 + 160);
    }

     
    if (hasSnapshot && ycbcrYImg && hsvVImg) {

        
        image(webcam.snapshot, 0, IMG_H * 3 + 120);
        label("Webcam image", 0, IMG_H * 4 + 120);

        
        image(hsvVImg, IMG_W + 20, IMG_H * 3 + 120);
        label("HSV Value (V)", IMG_W + 20, IMG_H * 4 + 120);

        image(ycbcrYImg, (IMG_W + 20) * 2, IMG_H * 3 + 120);
        label("YCbCr Y", (IMG_W + 20) * 2, IMG_H * 4 + 120);


    }
}

function keyPressed() {
    if (key === 's' || key === 'S') {

        //snapshot
        webcam.takeSnapshot();
        

        faces = faceProcessor.detectFaces(webcam.snapshot);
        console.log("Faces detected:", faces.length, faces);

        //grayscale + brightness
        grayImage = processor.toGrayAndDarken(webcam.snapshot);

        //RGB channels
        redImg = processor.extractChannel(webcam.snapshot, 'r');
        greenImg = processor.extractChannel(webcam.snapshot, 'g');
        blueImg = processor.extractChannel(webcam.snapshot, 'b');

        //HSV conversion (V channel)
        var hsv = processor.rgbToHSV(webcam.snapshot);
        hsvVImg = hsv.v;
        //YCbCr conversion (Y channel)
        ycbcrYImg = processor.rgbToYCbCrY(webcam.snapshot);


        hasSnapshot = true;

        console.log("Snapshot + processing complete");
    }
    // privacy filter controls
    if (key === '0') faceMode = 0;
    if (key === '1') faceMode = 1;
    if (key === '2') faceMode = 2; console.log("Pixelation mode ON");
    if (key === '3') faceMode = 3;

}

//helper function for labels
function label(txt, x, y) {
    fill(0);
    noStroke();
    text(txt, x + 10, y + 15);
}
