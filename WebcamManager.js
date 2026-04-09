function WebcamManager(w, h) {
  this.w = w;
  this.h = h;

  // webcam stream
  this.video = createCapture(VIDEO);
  this.video.size(w, h);
  this.video.hide();

  // snapshot buffer
  this.snapshot = createImage(w, h);
}

// take snapshot from webcam
WebcamManager.prototype.takeSnapshot = function () {
  this.snapshot.copy(
    this.video,
    0, 0, this.video.width, this.video.height,
    0, 0, this.w, this.h
  );
  this.snapshot.loadPixels();
};

// display snapshot at given position
WebcamManager.prototype.display = function (x, y) {
  image(this.snapshot, x, y);
};
