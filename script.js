const dropZone = document.getElementById('drop-zone');
const fileInput = document.getElementById('file-input');
const dropText = document.getElementById('drop-text');
const errorMessage = document.getElementById('error-message');
const progressContainer = document.getElementById('progress-container');
const progressBar = document.getElementById('progress-bar');
const previewContainer = document.getElementById('preview-container');

const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];

// Click drop zone to open file dialog
dropZone.addEventListener('click', () => fileInput.click());

// Handle file chosen via click
fileInput.addEventListener('change', (e) => {
  if (e.target.files.length) {
    handleFile(e.target.files[0]);
  }
});

// Drag events
dropZone.addEventListener('dragover', (e) => {
  e.preventDefault();
  dropZone.classList.add('dragover');
});

dropZone.addEventListener('dragleave', () => {
  dropZone.classList.remove('dragover');
});

dropZone.addEventListener('drop', (e) => {
  e.preventDefault();
  dropZone.classList.remove('dragover');

  const file = e.dataTransfer.files[0];
  if (file) {
    handleFile(file);
  }
});

function handleFile(file) {
  errorMessage.textContent = '';

  // Validate file type
  if (!allowedTypes.includes(file.type)) {
    errorMessage.textContent = 'Invalid file type. Please upload a JPG, PNG, or GIF.';
    return;
  }

  simulateUpload(file);
}

function simulateUpload(file) {
  progressContainer.style.display = 'block';
  progressBar.style.width = '0%';

  let progress = 0;

  const interval = setInterval(() => {
    progress += 10;
    progressBar.style.width = progress + '%';

    if (progress >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        progressContainer.style.display = 'none';
        previewImage(file);
      }, 300);
    }
  }, 150);
}

function previewImage(file) {
  const reader = new FileReader();

  reader.onload = (e) => {
    const imageDataUrl = e.target.result;
    showPreview(imageDataUrl);
    saveToLocalStorage(imageDataUrl); // bonus challenge
  };

  reader.readAsDataURL(file);
}

function showPreview(dataUrl) {
  previewContainer.innerHTML = `<img src="${dataUrl}" alt="Uploaded preview">`;
}

// ----- Bonus: localStorage persistence -----

function saveToLocalStorage(dataUrl) {
  localStorage.setItem('uploadedImage', dataUrl);
}

function loadFromLocalStorage() {
  const savedImage = localStorage.getItem('uploadedImage');
  if (savedImage) {
    showPreview(savedImage);
  }
}

// Load saved image on page load
window.addEventListener('DOMContentLoaded', loadFromLocalStorage);