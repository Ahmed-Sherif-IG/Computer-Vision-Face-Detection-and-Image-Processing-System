function FaceProcessor(imgW, imgH) {

  this.w = imgW;
  this.h = imgH;

  this.detector = new objectdetect.detector(
    imgW,
    imgH,
    1.2,
    objectdetect.frontalface
  );

  this.faceImg = createImage(imgW, imgH);
  this.faces = [];
}

FaceProcessor.prototype.detectFaces = function (img) {

  // copy snapshot into internal image
  this.faceImg.copy(
    img,
    0, 0, img.width, img.height,
    0, 0, this.w, this.h
  );

  
  this.faces = this.detector.detect(this.faceImg.canvas);

  
  var validFaces = [];
  for (var i = 0; i < this.faces.length; i++) {
    if (this.faces[i][4] > 4) {
      validFaces.push(this.faces[i]);
    }
  }

  return validFaces;
};
