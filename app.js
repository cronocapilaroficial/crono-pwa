// Service Worker Registration
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/service-worker.js')
      .then(registration => {
        console.log('Service Worker registered successfully:', registration);
      })
      .catch(error => {
        console.log('Service Worker registration failed:', error);
      });
  });
}

// PWA Install Prompt
let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  showInstallPromotion();
});

function showInstallPromotion() {
  const installPrompt = document.createElement('div');
  installPrompt.className = 'install-prompt show';
  installPrompt.innerHTML = `
    <div>
      <strong>Instalar CRONO</strong>
      <p style="margin: 5px 0 0 0; font-size: 0.9rem; color: #666;">
        Adicione o app na tela inicial
      </p>
    </div>
    <button id="install-button">Instalar</button>
    <button id="dismiss-button" style="background: #ddd; color: #333;">Agora não</button>
  `;
  
  document.body.appendChild(installPrompt);
  
  document.getElementById('install-button').addEventListener('click', async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      console.log(`User response to the install prompt: ${outcome}`);
      deferredPrompt = null;
    }
    installPrompt.remove();
  });
  
  document.getElementById('dismiss-button').addEventListener('click', () => {
    installPrompt.remove();
  });
}

// App Logic
class CronoApp {
  constructor() {
    this.history = this.loadHistory();
    this.init();
  }

  init() {
    this.renderHistory();
    this.attachEventListeners();
  }

  attachEventListeners() {
    const buttons = document.querySelectorAll('.btn-action');
    buttons.forEach(button => {
      button.addEventListener('click', (e) => {
        const type = e.target.getAttribute('data-type');
        this.addTreatment(type);
      });
    });
  }

  addTreatment(type) {
    const typeNames = {
      'hidratacao': 'Hidratação',
      'nutricao': 'Nutrição',
      'reconstrucao': 'Reconstrução'
    };

    const treatment = {
      id: Date.now(),
      type: type,
      typeName: typeNames[type],
      date: new Date().toISOString()
    };

    this.history.unshift(treatment);
    this.saveHistory();
    this.renderHistory();
    
    // Show confirmation
    this.showNotification(`${typeNames[type]} adicionada com sucesso! 🎉`);
  }

  deleteTreatment(id) {
    this.history = this.history.filter(item => item.id !== id);
    this.saveHistory();
    this.renderHistory();
    this.showNotification('Tratamento removido');
  }

  renderHistory() {
    const historyList = document.getElementById('history-list');
    
    if (this.history.length === 0) {
      historyList.innerHTML = '<p class="empty-message">Nenhum tratamento registrado ainda</p>';
      return;
    }

    historyList.innerHTML = this.history
      .map(item => {
        const date = new Date(item.date);
        const formattedDate = date.toLocaleDateString('pt-BR', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        });

        return `
          <div class="history-item">
            <div class="history-item-info">
              <div class="history-item-type">${this.getIcon(item.type)} ${item.typeName}</div>
              <div class="history-item-date">${formattedDate}</div>
            </div>
            <button class="btn-delete" onclick="app.deleteTreatment(${item.id})">Remover</button>
          </div>
        `;
      })
      .join('');
  }

  getIcon(type) {
    const icons = {
      'hidratacao': '💧',
      'nutricao': '🥥',
      'reconstrucao': '💪'
    };
    return icons[type] || '✨';
  }

  showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #FB7185;
      color: white;
      padding: 15px 25px;
      border-radius: 10px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
      z-index: 1000;
      animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    // Add animation
    const style = document.createElement('style');
    style.textContent = `
      @keyframes slideIn {
        from {
          transform: translateX(100%);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }
      @keyframes slideOut {
        from {
          transform: translateX(0);
          opacity: 1;
        }
        to {
          transform: translateX(100%);
          opacity: 0;
        }
      }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.animation = 'slideOut 0.3s ease';
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }

  loadHistory() {
    try {
      const saved = localStorage.getItem('crono-history');
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error('Error loading history:', error);
      return [];
    }
  }

  saveHistory() {
    try {
      localStorage.setItem('crono-history', JSON.stringify(this.history));
    } catch (error) {
      console.error('Error saving history:', error);
    }
  }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.app = new CronoApp();
});
