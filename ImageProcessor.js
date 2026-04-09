function ImageProcessor() {

}

// Convert image to grayscale and
// decrease brightness by 20%

ImageProcessor.prototype.toGrayAndDarken = function (imgIn) {

  var imgOut = createImage(imgIn.width, imgIn.height);

  imgIn.loadPixels();
  imgOut.loadPixels();

  for (var x = 0; x < imgIn.width; x++) {
    for (var y = 0; y < imgIn.height; y++) {

      var index = (x + y * imgIn.width) * 4;

      var r = imgIn.pixels[index + 0];
      var g = imgIn.pixels[index + 1];
      var b = imgIn.pixels[index + 2];

      // grayscale conversion
      var gray = (r + g + b) / 3;

      // reduce brightness by 20%
      gray = gray * 0.8;

      // clamp to avoid values < 0
      if (gray < 0) {
        gray = 0;
      }

      imgOut.pixels[index + 0] = gray;
      imgOut.pixels[index + 1] = gray;
      imgOut.pixels[index + 2] = gray;
      imgOut.pixels[index + 3] = 255;
    }
  }

  imgOut.updatePixels();
  return imgOut;
};


// Extract a single RGB channel
// channel: 'r', 'g', or 'b'
ImageProcessor.prototype.extractChannel = function (imgIn, channel) {

  var imgOut = createImage(imgIn.width, imgIn.height);

  imgIn.loadPixels();
  imgOut.loadPixels();

  for (var x = 0; x < imgIn.width; x++) {
    for (var y = 0; y < imgIn.height; y++) {

      var index = (x + y * imgIn.width) * 4;

      var r = imgIn.pixels[index + 0];
      var g = imgIn.pixels[index + 1];
      var b = imgIn.pixels[index + 2];

      var value = 0;

      if (channel === 'r') value = r;
      if (channel === 'g') value = g;
      if (channel === 'b') value = b;

      imgOut.pixels[index + 0] = value;
      imgOut.pixels[index + 1] = value;
      imgOut.pixels[index + 2] = value;
      imgOut.pixels[index + 3] = 255;
    }
  }

  imgOut.updatePixels();
  return imgOut;
};


// Threshold a single RGB channel
// channel: 'r', 'g', or 'b'
// threshold: 0–255
ImageProcessor.prototype.thresholdChannel = function (imgIn, channel, threshold) {

  var imgOut = createImage(imgIn.width, imgIn.height);

  imgIn.loadPixels();
  imgOut.loadPixels();

  for (var x = 0; x < imgIn.width; x++) {
    for (var y = 0; y < imgIn.height; y++) {

      var index = (x + y * imgIn.width) * 4;

      var r = imgIn.pixels[index + 0];
      var g = imgIn.pixels[index + 1];
      var b = imgIn.pixels[index + 2];

      var value = 0;

      if (channel === 'r') value = r;
      if (channel === 'g') value = g;
      if (channel === 'b') value = b;

      
      var out = (value > threshold) ? 255 : 0;

      imgOut.pixels[index + 0] = out;
      imgOut.pixels[index + 1] = out;
      imgOut.pixels[index + 2] = out;
      imgOut.pixels[index + 3] = 255;
    }
  }

  imgOut.updatePixels();
  return imgOut;
};

// RGB to HSV conversion (Travis)
// Returns object with h, s, v images
ImageProcessor.prototype.rgbToHSV = function (imgIn) {

  var hImg = createImage(imgIn.width, imgIn.height);
  var sImg = createImage(imgIn.width, imgIn.height);
  var vImg = createImage(imgIn.width, imgIn.height);

  imgIn.loadPixels();
  hImg.loadPixels();
  sImg.loadPixels();
  vImg.loadPixels();

  for (var x = 0; x < imgIn.width; x++) {
    for (var y = 0; y < imgIn.height; y++) {

      var index = (x + y * imgIn.width) * 4;

      
      var r = imgIn.pixels[index + 0] / 255;
      var g = imgIn.pixels[index + 1] / 255;
      var b = imgIn.pixels[index + 2] / 255;

      var maxVal = Math.max(r, g, b);
      var minVal = Math.min(r, g, b);
      var delta = maxVal - minVal;

      // VALUE
      var v = maxVal;

      // SATURATION
      var s = (maxVal === 0) ? 0 : delta / maxVal;

      // HUE
      var h = 0;

      if (delta !== 0) {
        if (maxVal === r) {
          h = ((g - b) / delta) % 6;
        } else if (maxVal === g) {
          h = ((b - r) / delta) + 2;
        } else {
          h = ((r - g) / delta) + 4;
        }
        h = h * 60;
        if (h < 0) h += 360;
      }

      // map to 0–255 for display
      var hOut = (h / 360) * 255;
      var sOut = s * 255;
      var vOut = v * 255;

      // write pixels
      hImg.pixels[index + 0] = hOut;
      hImg.pixels[index + 1] = hOut;
      hImg.pixels[index + 2] = hOut;
      hImg.pixels[index + 3] = 255;

      sImg.pixels[index + 0] = sOut;
      sImg.pixels[index + 1] = sOut;
      sImg.pixels[index + 2] = sOut;
      sImg.pixels[index + 3] = 255;

      vImg.pixels[index + 0] = vOut;
      vImg.pixels[index + 1] = vOut;
      vImg.pixels[index + 2] = vOut;
      vImg.pixels[index + 3] = 255;
    }
  }

  hImg.updatePixels();
  sImg.updatePixels();
  vImg.updatePixels();

  return { h: hImg, s: sImg, v: vImg };
};

// RGB to YCbCr conversion 
// Returns Y channel as grayscale image
ImageProcessor.prototype.rgbToYCbCrY = function (imgIn) {

  var yImg = createImage(imgIn.width, imgIn.height);

  imgIn.loadPixels();
  yImg.loadPixels();

  for (var x = 0; x < imgIn.width; x++) {
    for (var y = 0; y < imgIn.height; y++) {

      var index = (x + y * imgIn.width) * 4;

      var r = imgIn.pixels[index + 0];
      var g = imgIn.pixels[index + 1];
      var b = imgIn.pixels[index + 2];

      // ITU BT.601 luminance formula
      var Y = 0.299 * r + 0.587 * g + 0.114 * b;

      yImg.pixels[index + 0] = Y;
      yImg.pixels[index + 1] = Y;
      yImg.pixels[index + 2] = Y;
      yImg.pixels[index + 3] = 255;
    }
  }

  yImg.updatePixels();
  return yImg;
};

