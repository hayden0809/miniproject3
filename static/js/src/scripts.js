const path = require('path');

const express = require('express');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static('static'));

const uploadFolder = path.join(__dirname, '../../uploads/');

const templateFolder = path.join(__dirname, '../../../templates');

const cssFolder = path.join(__dirname, '../css');

const fs = require('fs');

const multer = require('multer');
const upload = multer({dest: uploadFolder});
const validatePayment = require('./validation');


const PORT = 3000;

// Starts Express server and listens.
app.listen(PORT, () => console.log(`Server listening on port: ${PORT}`));



app.post('/mp3/send', upload.single('imageInput'), (req, res) => {
    console.log(req.body);
    console.log(req.file);
    if (!validateImage(req.file)) {
        res.status(400).sendFile(path.join(templateFolder, 'error.html'));
        fs.unlink(req.file.path, (err) => {
            if (err) {
                console.error("Failed to delete file.");
            } else {
                console.log("File deleted.");
            }
        });
    } else if (!validatePayment(req.body)) {
        res.status(400).sendFile(path.join(templateFolder, 'error.html'));
        fs.unlink(req.file.path, (err) => {
            if (err) {
                console.error("Failed to delete file.");
            } else {
                console.log("File deleted.");
            }
        });
    } else {
        res.sendFile(path.join(templateFolder, 'success.html'));
    }
});

// Sends form.html when URL is accessed. 
app.get('/', (req, res) => {
    res.sendFile(path.join(templateFolder, 'form.html'));
});


function validateImage (file) {
    const errors = [];
    const sizeLimit = 200000;
    let valid = true;

    if (!file) {
        errors.push('No file uploaded.');
        valid = false;
    } else if (file.size > sizeLimit) {
        errors.push("File size must be 200KB or smaller.");
        valid = false;
    }

    if (!valid) {
        console.log(errors);
        return false;
    }
    return true;
}
