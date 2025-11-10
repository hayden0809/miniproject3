document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form');
    const imageInput = form.querySelector('#imageInput');
    const imagePreview = form.querySelector('#imagePreview');

    function previewImage() {
        const file = imageInput.files[0];
        if (file) {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = function(e) {
                imagePreview.src = e.target.result;
            }
        }
    }

    imageInput.addEventListener('change', previewImage);
});
