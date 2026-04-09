function FaceFilter() {
    
}

//mode: 0=none, 1=grayscale, 2=pixelate, 3=invert
FaceFilter.prototype.apply = function (img, mode) {

    if (!img) return;

    if (mode === 1) {
        this.grayscale(img);
    } 
    else if (mode === 2) {
        this.pixelate(img);
    } 
    else if (mode === 3) {
        this.invert(img);
    }
    
};


FaceFilter.prototype.grayscale = function (img) {

    img.loadPixels();

    for (var i = 0; i < img.pixels.length; i += 4) {
        var r = img.pixels[i];
        var g = img.pixels[i + 1];
        var b = img.pixels[i + 2];
        var gray = (r + g + b) / 3;

        img.pixels[i]     = gray;
        img.pixels[i + 1] = gray;
        img.pixels[i + 2] = gray;
    }

    img.updatePixels();
};

FaceFilter.prototype.pixelate = function (img, drawX, drawY) {

    var blockSize = 5;
    var w = img.width;
    var h = img.height;

    // STEP i: grayscale first
    this.grayscale(img);
    img.loadPixels();

    noStroke();

    
    for (var y = 0; y < h; y += blockSize) {
        for (var x = 0; x < w; x += blockSize) {

            var sum = 0;
            var count = 0;

            
            for (var by = 0; by < blockSize; by++) {
                for (var bx = 0; bx < blockSize; bx++) {

                    var px = x + bx;
                    var py = y + by;

                    if (px < w && py < h) {
                        var idx = (py * w + px) * 4;
                        sum += img.pixels[idx];
                        count++;
                    }
                }
            }

            var avg = sum / count;

            
            fill(avg);
            circle(
                drawX + x + blockSize / 2,
                drawY + y + blockSize / 2,
                blockSize
            );
        }
    }
};





FaceFilter.prototype.invert = function (img) {

    img.loadPixels();

    for (var i = 0; i < img.pixels.length; i += 4) {
        img.pixels[i]     = 255 - img.pixels[i];
        img.pixels[i + 1] = 255 - img.pixels[i + 1];
        img.pixels[i + 2] = 255 - img.pixels[i + 2];
    }

    img.updatePixels();
};
