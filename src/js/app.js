// Main application logic
class DogBreedScannerApp {
  constructor() {
    this.currentPage = 'home';
    this.history = this.loadHistory();
    this.settings = this.loadSettings();
    this.camera = null;
    this.videoStream = null;
    
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.applyTheme();
    this.renderHistory();
    this.updateSettingsUI();
  }

  setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', (e) => {
        const page = e.currentTarget.dataset.page;
        this.navigateTo(page);
      });
    });

    // Home page actions
    document.getElementById('take-photo-btn').addEventListener('click', () => {
      this.navigateTo('camera');
    });

    document.getElementById('upload-photo-btn').addEventListener('click', () => {
      document.getElementById('file-input').click();
    });

    document.getElementById('file-input').addEventListener('change', (e) => {
      this.handleFileUpload(e.target.files[0]);
    });

    // Camera controls
    document.getElementById('camera-back-btn').addEventListener('click', () => {
      this.stopCamera();
      this.navigateTo('home');
    });

    document.getElementById('capture-btn').addEventListener('click', () => {
      this.capturePhoto();
    });

    // Settings
    document.getElementById('theme-toggle').addEventListener('change', (e) => {
      this.toggleTheme(e.target.checked);
    });

    document.getElementById('notifications-toggle').addEventListener('change', (e) => {
      this.updateSetting('notifications', e.target.checked);
    });

    document.getElementById('clear-data-btn').addEventListener('click', () => {
      this.clearAllData();
    });

    document.getElementById('clear-history-btn').addEventListener('click', () => {
      this.clearHistory();
    });

    // Modal controls
    document.getElementById('close-results').addEventListener('click', () => {
      this.closeModal();
    });

    // Click outside modal to close
    document.getElementById('results-modal').addEventListener('click', (e) => {
      if (e.target.id === 'results-modal') {
        this.closeModal();
      }
    });
  }

  navigateTo(page) {
    console.log('Navigating to:', page);
    
    // Stop camera if switching away from camera page
    if (this.currentPage === 'camera' && page !== 'camera' && this.videoStream) {
      this.stopCamera();
    }

    // Update navigation
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.remove('active');
    });
    
    const navItem = document.querySelector(`[data-page="${page}"]`);
    if (navItem) {
      navItem.classList.add('active');
    }

    // Update pages
    document.querySelectorAll('.page').forEach(p => {
      p.classList.remove('active');
    });
    
    const targetPage = document.getElementById(`${page}-page`);
    if (targetPage) {
      targetPage.classList.add('active');
    }

    this.currentPage = page;

    // Handle page-specific logic
    if (page === 'camera') {
      setTimeout(() => this.startCamera(), 100);
    }

    if (page === 'history') {
      this.renderHistory();
    }

    if (page === 'settings') {
      this.updateSettingsUI();
    }
  }

  async startCamera() {
    try {
      console.log('Starting camera...');
      const constraints = {
        video: {
          facingMode: 'environment', // Use back camera on mobile
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      };

      this.videoStream = await navigator.mediaDevices.getUserMedia(constraints);
      const video = document.getElementById('camera-video');
      video.srcObject = this.videoStream;
      
      console.log('Camera started successfully');
    } catch (error) {
      console.error('Error accessing camera:', error);
      this.showToast('Unable to access camera. Please check permissions.');
      this.navigateTo('home');
    }
  }

  stopCamera() {
    if (this.videoStream) {
      console.log('Stopping camera...');
      this.videoStream.getTracks().forEach(track => track.stop());
      this.videoStream = null;
    }
  }

  capturePhoto() {
    const video = document.getElementById('camera-video');
    const canvas = document.getElementById('camera-canvas');
    const context = canvas.getContext('2d');

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    context.drawImage(video, 0, 0);

    canvas.toBlob((blob) => {
      this.processImage(blob);
    }, 'image/jpeg', 0.9);

    this.stopCamera();
  }

  handleFileUpload(file) {
    if (!file || !file.type.startsWith('image/')) {
      this.showToast('Please select a valid image file.');
      return;
    }

    this.processImage(file);
  }

  async processImage(imageFile) {
    try {
      this.showLoading();

      // Convert to data URL for display
      const imageDataUrl = await this.fileToDataUrl(imageFile);
      
      // Simulate breed recognition
      const result = await breedRecognitionService.recognizeBreed(imageDataUrl);
      
      // Show results
      this.showResults(result, imageDataUrl);
      
      // Save to history
      this.saveToHistory(result, imageDataUrl);

    } catch (error) {
      console.error('Error processing image:', error);
      this.showToast('Error analyzing image. Please try again.');
    } finally {
      this.hideLoading();
    }
  }

  fileToDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  showResults(result, imageDataUrl) {
    const modal = document.getElementById('results-modal');
    const content = document.getElementById('results-content');
    
    content.innerHTML = this.generateResultsHTML(result, imageDataUrl);
    
    // Add event listeners for result actions
    this.setupResultActions(result, imageDataUrl);
    
    modal.classList.add('active');
  }

  generateResultsHTML(result, imageDataUrl) {
    const primaryBreed = result.primaryBreed;
    
    let breedsHTML = '';
    if (result.type === 'mixed' && result.mixName) {
      breedsHTML = `
        <div class="result-breed">
          <span class="result-breed-name">${result.mixName}</span>
          <span class="result-confidence">Mixed Breed</span>
        </div>
      `;
    }
    
    result.breeds.forEach(breed => {
      breedsHTML += `
        <div class="result-breed">
          <span class="result-breed-name">${breed.name}</span>
          <span class="result-confidence">${breed.confidence}% (${breed.percentage}%)</span>
        </div>
      `;
    });

    return `
      <img src="${imageDataUrl}" alt="Scanned dog" class="result-image">
      
      <div class="result-breeds">
        <h3>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
          Breed Identification
        </h3>
        ${breedsHTML}
      </div>

      <div class="result-info">
        <h3>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="16" x2="12" y2="12"/>
            <line x1="12" y1="8" x2="12.01" y2="8"/>
          </svg>
          ${primaryBreed.name} Information
        </h3>
        
        <div class="info-grid">
          <div class="info-item">
            <div class="info-label">Origin</div>
            <div class="info-value">${primaryBreed.origin}</div>
          </div>
          <div class="info-item">
            <div class="info-label">Size</div>
            <div class="info-value">${primaryBreed.size}</div>
          </div>
          <div class="info-item">
            <div class="info-label">Weight</div>
            <div class="info-value">${primaryBreed.weight}</div>
          </div>
          <div class="info-item">
            <div class="info-label">Lifespan</div>
            <div class="info-value">${primaryBreed.lifespan}</div>
          </div>
        </div>

        <p style="margin-top: 16px; color: var(--text-secondary); line-height: 1.6;">
          <strong>Temperament:</strong> ${primaryBreed.temperament}
        </p>
        
        <p style="margin-top: 12px; color: var(--text-secondary); line-height: 1.6;">
          ${primaryBreed.description}
        </p>
      </div>

      <div class="result-facts">
        <h3>Interesting Facts</h3>
        ${primaryBreed.facts.map(fact => `
          <div class="fact-item">
            <svg class="fact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M9 11l3 3l8-8"/>
              <path d="M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9s4.03-9 9-9"/>
            </svg>
            <span class="fact-text">${fact}</span>
          </div>
        `).join('')}
      </div>

      <div class="result-actions">
        <button class="btn-action btn-save" id="save-result">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
          </svg>
          Save
        </button>
        <button class="btn-action btn-share" id="share-result">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="18" cy="5" r="3"/>
            <circle cx="6" cy="12" r="3"/>
            <circle cx="18" cy="19" r="3"/>
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
          </svg>
          Share
        </button>
        <button class="btn-action btn-scan-again" id="scan-again">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
            <circle cx="12" cy="13" r="4"/>
          </svg>
          Scan Again
        </button>
      </div>
    `;
  }

  setupResultActions(result, imageDataUrl) {
    document.getElementById('save-result').addEventListener('click', () => {
      // Already saved to history in processImage
      this.showToast('Result saved to history!');
    });

    document.getElementById('share-result').addEventListener('click', () => {
      this.shareResult(result, imageDataUrl);
    });

    document.getElementById('scan-again').addEventListener('click', () => {
      this.closeModal();
      this.navigateTo('home');
    });
  }

  shareResult(result, imageDataUrl) {
    const primaryBreed = result.primaryBreed;
    const shareText = `Check out my dog breed scan result! My dog is ${result.breeds.map(b => `${b.percentage}% ${b.name}`).join(', ')}. ${primaryBreed.facts[0]}`;
    
    if (navigator.share) {
      navigator.share({
        title: 'Dog Breed Scan Result',
        text: shareText,
        url: window.location.href
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(shareText).then(() => {
        this.showToast('Result copied to clipboard!');
      });
    }
  }

  saveToHistory(result, imageDataUrl) {
    const historyItem = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      result: result,
      image: imageDataUrl
    };

    this.history.unshift(historyItem);
    
    // Keep only last 50 items
    if (this.history.length > 50) {
      this.history = this.history.slice(0, 50);
    }

    localStorage.setItem('dogScanHistory', JSON.stringify(this.history));
  }

  renderHistory() {
    const container = document.getElementById('history-content');
    
    if (this.history.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12,6 12,12 16,14"/>
          </svg>
          <h3>No scan history yet</h3>
          <p>Start scanning some dogs to see your history here!</p>
        </div>
      `;
      return;
    }

    const historyHTML = this.history.map(item => {
      const date = new Date(item.timestamp);
      const primaryBreed = item.result.breeds[0];
      
      return `
        <div class="history-item" data-id="${item.id}">
          <div class="history-item-header">
            <div class="history-item-image">
              <img src="${item.image}" alt="Scanned dog">
            </div>
            <div class="history-item-info">
              <div class="history-item-breed">${primaryBreed.name}</div>
              <div class="history-item-confidence">${primaryBreed.confidence}% confidence</div>
              <div class="history-item-date">${date.toLocaleDateString()} at ${date.toLocaleTimeString()}</div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = historyHTML;

    // Add click listeners
    container.querySelectorAll('.history-item').forEach(item => {
      item.addEventListener('click', () => {
        const id = parseInt(item.dataset.id);
        const historyItem = this.history.find(h => h.id === id);
        if (historyItem) {
          this.showResults(historyItem.result, historyItem.image);
        }
      });
    });
  }

  clearHistory() {
    if (window.confirm('Are you sure you want to clear all scan history?')) {
      this.history = [];
      localStorage.removeItem('dogScanHistory');
      this.renderHistory();
      this.showToast('History cleared!');
    }
  }

  updateSettingsUI() {
    // Update toggle states based on current settings
    document.getElementById('theme-toggle').checked = this.settings.darkTheme;
    document.getElementById('notifications-toggle').checked = this.settings.notifications;
  }

  loadHistory() {
    try {
      const stored = localStorage.getItem('dogScanHistory');
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error loading history:', error);
      return [];
    }
  }

  loadSettings() {
    try {
      const stored = localStorage.getItem('dogScanSettings');
      return stored ? JSON.parse(stored) : {
        darkTheme: false,
        notifications: true
      };
    } catch (error) {
      console.error('Error loading settings:', error);
      return { darkTheme: false, notifications: true };
    }
  }

  updateSetting(key, value) {
    this.settings[key] = value;
    localStorage.setItem('dogScanSettings', JSON.stringify(this.settings));
  }

  toggleTheme(isDark) {
    this.updateSetting('darkTheme', isDark);
    this.applyTheme();
  }

  applyTheme() {
    const isDark = this.settings.darkTheme;
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    document.getElementById('theme-toggle').checked = isDark;
  }

  clearAllData() {
    if (window.confirm('Are you sure you want to clear all data? This will remove your scan history and reset settings.')) {
      localStorage.removeItem('dogScanHistory');
      localStorage.removeItem('dogScanSettings');
      this.history = [];
      this.settings = { darkTheme: false, notifications: true };
      this.renderHistory();
      this.applyTheme();
      this.showToast('All data cleared!');
    }
  }

  closeModal() {
    document.getElementById('results-modal').classList.remove('active');
  }

  showLoading() {
    document.getElementById('loading-overlay').classList.add('active');
  }

  hideLoading() {
    document.getElementById('loading-overlay').classList.remove('active');
  }

  showToast(message) {
    // Simple toast notification
    const toast = document.createElement('div');
    toast.style.cssText = `
      position: fixed;
      bottom: 100px;
      left: 50%;
      transform: translateX(-50%);
      background: var(--primary-color);
      color: white;
      padding: 12px 24px;
      border-radius: 25px;
      font-weight: 500;
      z-index: 500;
      animation: slideUp 0.3s ease-out;
    `;
    toast.textContent = message;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.style.animation = 'fadeOut 0.3s ease-out forwards';
      setTimeout(() => document.body.removeChild(toast), 300);
    }, 2000);
  }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new DogBreedScannerApp();
});

// Add CSS animations for toast
const style = document.createElement('style');
style.textContent = `
  @keyframes slideUp {
    from { opacity: 0; transform: translateX(-50%) translateY(20px); }
    to { opacity: 1; transform: translateX(-50%) translateY(0); }
  }
  
  @keyframes fadeOut {
    from { opacity: 1; }
    to { opacity: 0; }
  }
`;
document.head.appendChild(style);