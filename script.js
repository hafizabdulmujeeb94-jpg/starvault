const uploadArea = document.getElementById('uploadArea');
const imageInput = document.getElementById('imageInput');
const preview = document.getElementById('preview');

const beforeImage = document.getElementById('beforeImage');
const afterCanvas = document.getElementById('afterCanvas');
const slider = document.getElementById('slider');
const downloadBtn = document.getElementById('downloadBtn');

// 👉 PUT YOUR API KEY HERE
const API_KEY = "PASTE_YOUR_HUGGINGFACE_KEY";

// upload click
uploadArea.addEventListener('click', () => imageInput.click());

// file select
imageInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) handleImage(file);
});

// drag drop
uploadArea.addEventListener('dragover', (e) => e.preventDefault());

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleImage(file);
});

async function handleImage(file) {
    preview.classList.remove('hidden');
    beforeImage.src = URL.createObjectURL(file);

    ```
try {
    const res = await fetch(
        "https://api-inference.huggingface.co/models/briaai/RMBG-1.4",
        {
            method: "POST",
            headers: {
                "Authorization": "Bearer " + API_KEY
            },
            body: file
        }
    );

    const blob = await res.blob();
    const img = new Image();

    img.onload = () => {
        afterCanvas.width = img.width;
        afterCanvas.height = img.height;

        const ctx = afterCanvas.getContext('2d');
        ctx.drawImage(img, 0, 0);

        updateSlider();
    };

    img.src = URL.createObjectURL(blob);

    downloadBtn.onclick = () => {
        const link = document.createElement('a');
        link.download = "no-bg.png";
        link.href = afterCanvas.toDataURL();
        link.click();
    };

} catch (err) {
    showToast("API failed");
}
```

}

// slider
function updateSlider() {
    const val = slider.value;
    afterCanvas.style.clipPath = `inset(0 ${100 - val}% 0 0)`;
}

slider.addEventListener('input', updateSlider);

// toast
function showToast(msg) {
    const t = document.getElementById('toast');
    t.innerText = msg;
    t.style.opacity = "1";
    t.style.transform = "translateY(0)";

    ```
setTimeout(() => {
    t.style.opacity = "0";
    t.style.transform = "translateY(-20px)";
}, 2000);
```

}
