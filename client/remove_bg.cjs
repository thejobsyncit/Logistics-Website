const { Jimp } = require('jimp');

async function removeBackground() {
    try {
        const image = await Jimp.read('public/logisticlogo.png');
        
        image.scan((x, y, idx) => {
            const red = image.bitmap.data[idx + 0];
            const green = image.bitmap.data[idx + 1];
            const blue = image.bitmap.data[idx + 2];
            
            // If the pixel is white or very close to white
            if (red > 240 && green > 240 && blue > 240) {
                // Set alpha to 0 (transparent)
                image.bitmap.data[idx + 3] = 0;
            }
        });
        
        await image.write('public/logisticlogo_transparent.png');
        console.log('Background removed successfully!');
    } catch (err) {
        console.error('Error:', err);
        // Fallback for older jimp versions
        try {
            const jimpOld = require('jimp');
            jimpOld.read('public/logisticlogo.png')
            .then(img => {
                img.scan(0, 0, img.bitmap.width, img.bitmap.height, function(x, y, idx) {
                    const r = this.bitmap.data[idx + 0];
                    const g = this.bitmap.data[idx + 1];
                    const b = this.bitmap.data[idx + 2];
                    if (r > 240 && g > 240 && b > 240) {
                        this.bitmap.data[idx + 3] = 0;
                    }
                });
                return img.writeAsync('public/logisticlogo_transparent.png');
            })
            .then(() => console.log('Background removed (fallback)'))
            .catch(console.error);
        } catch (e) {
            console.error('Fallback error:', e);
        }
    }
}

removeBackground();
