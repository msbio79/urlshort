// ============================================
// URL Shortener with QR Code Generator
// ============================================

class URLShortener {
    constructor() {
        this.baseURL = window.location.origin + window.location.pathname;
        this.links = this.loadLinks();
        this.init();
    }

    init() {
        // Check if accessing a shortened URL
        if (window.location.hash) {
            this.handleRedirect();
            return;
        }

        // Initialize UI
        this.initializeElements();
        this.attachEventListeners();
        this.updateManageTab();
    }

    initializeElements() {
        // Shorten tab elements
        this.longURLInput = document.getElementById('long-url');
        this.shortenBtn = document.getElementById('shorten-btn');
        this.useCustomCodeCheckbox = document.getElementById('use-custom-code');
        this.customCodeInput = document.getElementById('custom-code');
        this.customCodeSection = document.getElementById('custom-code-section');
        this.resultSection = document.getElementById('result-section');
        
        // Result elements
        this.originalURLDisplay = document.getElementById('original-url');
        this.shortURLDisplay = document.getElementById('short-url');
        this.qrCanvas = document.getElementById('qr-code');
        this.copyBtn = document.getElementById('copy-btn');
        this.visitBtn = document.getElementById('visit-btn');
        this.downloadQRBtn = document.getElementById('download-qr-btn');
        
        // Manage tab elements
        this.linksContainer = document.getElementById('links-container');
        this.emptyState = document.getElementById('empty-state');
        this.totalLinksDisplay = document.getElementById('total-links');
        
        // Navigation
        this.navBtns = document.querySelectorAll('.nav-btn');
        this.tabContents = document.querySelectorAll('.tab-content');
    }

    attachEventListeners() {
        // Navigation
        this.navBtns.forEach(btn => {
            btn.addEventListener('click', () => this.switchTab(btn.dataset.tab));
        });

        // Shorten button
        this.shortenBtn.addEventListener('click', () => this.shortenURL());
        
        // Enter key in URL input
        this.longURLInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.shortenURL();
        });

        // Custom code checkbox
        this.useCustomCodeCheckbox.addEventListener('change', (e) => {
            this.customCodeInput.classList.toggle('hidden', !e.target.checked);
            if (e.target.checked) {
                this.customCodeInput.focus();
            }
        });

        // Custom code input validation
        this.customCodeInput.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/[^a-zA-Z0-9-]/g, '');
        });

        // Result actions
        this.copyBtn.addEventListener('click', () => this.copyShortURL());
        this.visitBtn.addEventListener('click', () => this.visitShortURL());
        this.downloadQRBtn.addEventListener('click', () => this.downloadQR());

        // Auto-show custom code section when typing
        this.longURLInput.addEventListener('input', () => {
            if (this.longURLInput.value.trim()) {
                this.customCodeSection.classList.remove('hidden');
            }
        });
    }

    switchTab(tabName) {
        // Update nav buttons
        this.navBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tabName);
        });

        // Update tab contents
        this.tabContents.forEach(content => {
            content.classList.toggle('active', content.id === `${tabName}-tab`);
        });

        // Update manage tab if switching to it
        if (tabName === 'manage') {
            this.updateManageTab();
        }
    }

    generateCode(length = 6) {
        const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let code = '';
        for (let i = 0; i < length; i++) {
            code += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return code;
    }

    isValidURL(url) {
        try {
            const urlObj = new URL(url);
            return urlObj.protocol === 'http:' || urlObj.protocol === 'https:';
        } catch {
            return false;
        }
    }

    shortenURL() {
        const longURL = this.longURLInput.value.trim();

        // Validate URL
        if (!longURL) {
            this.showToast('URL을 입력해주세요', 'error');
            this.longURLInput.focus();
            return;
        }

        if (!this.isValidURL(longURL)) {
            this.showToast('올바른 URL을 입력해주세요 (http:// 또는 https:// 로 시작)', 'error');
            this.longURLInput.focus();
            return;
        }

        // Get or generate code
        let code;
        if (this.useCustomCodeCheckbox.checked) {
            code = this.customCodeInput.value.trim();
            if (!code) {
                this.showToast('사용자 정의 코드를 입력해주세요', 'error');
                this.customCodeInput.focus();
                return;
            }
            if (code.length < 3) {
                this.showToast('코드는 최소 3자 이상이어야 합니다', 'error');
                this.customCodeInput.focus();
                return;
            }
            if (this.links[code]) {
                this.showToast('이미 사용 중인 코드입니다', 'error');
                this.customCodeInput.focus();
                return;
            }
        } else {
            // Generate unique code
            do {
                code = this.generateCode();
            } while (this.links[code]);
        }

        // Save link
        this.links[code] = {
            longURL: longURL,
            code: code,
            createdAt: new Date().toISOString(),
            clicks: 0
        };
        this.saveLinks();

        // Show result
        this.displayResult(longURL, code);
        this.showToast('단축 URL이 생성되었습니다! 🎉', 'success');

        // Scroll to result
        setTimeout(() => {
            this.resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 100);
    }

    displayResult(longURL, code) {
        const shortURL = this.baseURL + '#' + code;

        // Display URLs
        this.originalURLDisplay.textContent = longURL;
        this.shortURLDisplay.querySelector('span').textContent = shortURL;

        // Generate QR code
        this.generateQRCode(shortURL);

        // Show result section
        this.resultSection.classList.remove('hidden');

        // Store current result for actions
        this.currentResult = { longURL, shortURL, code };
    }

    generateQRCode(url) {
        // Clear previous QR code
        this.qrCanvas.getContext('2d').clearRect(0, 0, this.qrCanvas.width, this.qrCanvas.height);

        // Generate new QR code
        QRCode.toCanvas(this.qrCanvas, url, {
            width: 200,
            margin: 2,
            color: {
                dark: '#667eea',
                light: '#ffffff'
            },
            errorCorrectionLevel: 'H'
        }, (error) => {
            if (error) {
                console.error('QR Code generation error:', error);
                this.showToast('QR 코드 생성 중 오류가 발생했습니다', 'error');
            }
        });
    }

    copyShortURL() {
        const shortURL = this.currentResult.shortURL;
        navigator.clipboard.writeText(shortURL).then(() => {
            this.showToast('클립보드에 복사되었습니다! 📋', 'success');
            
            // Visual feedback
            this.copyBtn.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M13.3333 4L6 11.3333L2.66667 8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            `;
            
            setTimeout(() => {
                this.copyBtn.innerHTML = `
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M5.33333 5.33333V3.46667C5.33333 2.72 5.33333 2.34667 5.48667 2.06133C5.62193 1.81038 5.83453 1.60846 6.08533 1.48C6.37067 1.33333 6.744 1.33333 7.49067 1.33333H12.5333C13.28 1.33333 13.6533 1.33333 13.9387 1.48C14.1895 1.60846 14.4021 1.81038 14.5373 2.06133C14.6667 2.34667 14.6667 2.72 14.6667 3.46667V8.50933C14.6667 9.256 14.6667 9.62933 14.5373 9.91467C14.4021 10.1655 14.1895 10.3781 13.9387 10.5133C13.6533 10.6667 13.28 10.6667 12.5333 10.6667H10.6667M3.46667 14.6667H8.50933C9.256 14.6667 9.62933 14.6667 9.91467 14.5373C10.1655 14.4021 10.3781 14.1895 10.5133 13.9387C10.6667 13.6533 10.6667 13.28 10.6667 12.5333V7.49067C10.6667 6.744 10.6667 6.37067 10.5133 6.08533C10.3781 5.83453 10.1655 5.62193 9.91467 5.48667C9.62933 5.33333 9.256 5.33333 8.50933 5.33333H3.46667C2.72 5.33333 2.34667 5.33333 2.06133 5.48667C1.81038 5.62193 1.60846 5.83453 1.48 6.08533C1.33333 6.37067 1.33333 6.744 1.33333 7.49067V12.5333C1.33333 13.28 1.33333 13.6533 1.48 13.9387C1.60846 14.1895 1.81038 14.4021 2.06133 14.5373C2.34667 14.6667 2.72 14.6667 3.46667 14.6667Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                `;
            }, 2000);
        }).catch(() => {
            this.showToast('복사에 실패했습니다', 'error');
        });
    }

    visitShortURL() {
        window.open(this.currentResult.shortURL, '_blank');
    }

    downloadQR() {
        const link = document.createElement('a');
        link.download = `qr-code-${this.currentResult.code}.png`;
        link.href = this.qrCanvas.toDataURL('image/png');
        link.click();
        this.showToast('QR 코드가 다운로드되었습니다! 💾', 'success');
    }

    updateManageTab() {
        const linksList = Object.values(this.links).sort((a, b) => 
            new Date(b.createdAt) - new Date(a.createdAt)
        );

        this.totalLinksDisplay.textContent = linksList.length;

        if (linksList.length === 0) {
            this.linksContainer.classList.add('hidden');
            this.emptyState.classList.remove('hidden');
            return;
        }

        this.linksContainer.classList.remove('hidden');
        this.emptyState.classList.add('hidden');

        this.linksContainer.innerHTML = linksList.map(link => {
            const shortURL = this.baseURL + '#' + link.code;
            const date = new Date(link.createdAt);
            const formattedDate = date.toLocaleDateString('ko-KR', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });

            return `
                <div class="link-card" data-code="${link.code}">
                    <div class="link-card-header">
                        <div class="link-card-info">
                            <div class="link-code">#${link.code}</div>
                            <div class="link-date">${formattedDate}</div>
                        </div>
                        <div class="link-actions">
                            <button class="btn-icon copy-link" data-url="${shortURL}" title="복사">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                    <path d="M5.33333 5.33333V3.46667C5.33333 2.72 5.33333 2.34667 5.48667 2.06133C5.62193 1.81038 5.83453 1.60846 6.08533 1.48C6.37067 1.33333 6.744 1.33333 7.49067 1.33333H12.5333C13.28 1.33333 13.6533 1.33333 13.9387 1.48C14.1895 1.60846 14.4021 1.81038 14.5373 2.06133C14.6667 2.34667 14.6667 2.72 14.6667 3.46667V8.50933C14.6667 9.256 14.6667 9.62933 14.5373 9.91467C14.4021 10.1655 14.1895 10.3781 13.9387 10.5133C13.6533 10.6667 13.28 10.6667 12.5333 10.6667H10.6667M3.46667 14.6667H8.50933C9.256 14.6667 9.62933 14.6667 9.91467 14.5373C10.1655 14.4021 10.3781 14.1895 10.5133 13.9387C10.6667 13.6533 10.6667 13.28 10.6667 12.5333V7.49067C10.6667 6.744 10.6667 6.37067 10.5133 6.08533C10.3781 5.83453 10.1655 5.62193 9.91467 5.48667C9.62933 5.33333 9.256 5.33333 8.50933 5.33333H3.46667C2.72 5.33333 2.34667 5.33333 2.06133 5.48667C1.81038 5.62193 1.60846 5.83453 1.48 6.08533C1.33333 6.37067 1.33333 6.744 1.33333 7.49067V12.5333C1.33333 13.28 1.33333 13.6533 1.48 13.9387C1.60846 14.1895 1.81038 14.4021 2.06133 14.5373C2.34667 14.6667 2.72 14.6667 3.46667 14.6667Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                </svg>
                            </button>
                            <button class="btn-icon view-qr" data-code="${link.code}" data-url="${shortURL}" title="QR 코드">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                    <rect x="2" y="2" width="5" height="5" rx="1" stroke="currentColor" stroke-width="1.5"/>
                                    <rect x="9" y="2" width="5" height="5" rx="1" stroke="currentColor" stroke-width="1.5"/>
                                    <rect x="2" y="9" width="5" height="5" rx="1" stroke="currentColor" stroke-width="1.5"/>
                                    <rect x="9" y="9" width="5" height="5" rx="1" stroke="currentColor" stroke-width="1.5"/>
                                </svg>
                            </button>
                            <button class="btn-icon delete" data-code="${link.code}" title="삭제">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                    <path d="M13.3333 4L6 11.3333L2.66667 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" transform="rotate(45 8 8)"/>
                                </svg>
                            </button>
                        </div>
                    </div>
                    <div class="link-urls">
                        <div class="link-url-item">
                            <label>단축 URL</label>
                            <div class="url-text">${shortURL}</div>
                        </div>
                        <div class="link-url-item">
                            <label>원본 URL</label>
                            <div class="url-text">${link.longURL}</div>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        // Attach event listeners to link cards
        this.attachLinkCardListeners();
    }

    attachLinkCardListeners() {
        // Copy buttons
        document.querySelectorAll('.copy-link').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const url = btn.dataset.url;
                navigator.clipboard.writeText(url).then(() => {
                    this.showToast('링크가 복사되었습니다! 📋', 'success');
                });
            });
        });

        // View QR buttons
        document.querySelectorAll('.view-qr').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.showQRModal(btn.dataset.code, btn.dataset.url);
            });
        });

        // Delete buttons
        document.querySelectorAll('.delete').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.deleteLink(btn.dataset.code);
            });
        });
    }

    showQRModal(code, url) {
        // Create modal
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.7);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            backdrop-filter: blur(4px);
            animation: fadeIn 0.25s;
        `;

        const modalContent = document.createElement('div');
        modalContent.style.cssText = `
            background: white;
            padding: 2rem;
            border-radius: 1.5rem;
            text-align: center;
            max-width: 90%;
            animation: slideUp 0.25s;
        `;

        const canvas = document.createElement('canvas');
        modalContent.appendChild(canvas);

        const downloadBtn = document.createElement('button');
        downloadBtn.className = 'btn-primary';
        downloadBtn.style.marginTop = '1rem';
        downloadBtn.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M14 10V12.5333C14 13.28 14 13.6533 13.8507 13.9387C13.7154 14.1895 13.5028 14.4021 13.252 14.5373C12.9667 14.6667 12.5933 14.6667 11.8467 14.6667H4.15333C3.40667 14.6667 3.03333 14.6667 2.748 14.5373C2.49719 14.4021 2.28459 14.1895 2.14933 13.9387C2 13.6533 2 13.28 2 12.5333V10M11.3333 6.66667L8 10M8 10L4.66667 6.66667M8 10V1.33333" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            다운로드
        `;
        downloadBtn.addEventListener('click', () => {
            const link = document.createElement('a');
            link.download = `qr-code-${code}.png`;
            link.href = canvas.toDataURL('image/png');
            link.click();
            this.showToast('QR 코드가 다운로드되었습니다! 💾', 'success');
        });

        modalContent.appendChild(downloadBtn);
        modal.appendChild(modalContent);
        document.body.appendChild(modal);

        // Generate QR code
        QRCode.toCanvas(canvas, url, {
            width: 300,
            margin: 2,
            color: {
                dark: '#667eea',
                light: '#ffffff'
            },
            errorCorrectionLevel: 'H'
        });

        // Close on click outside
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.animation = 'fadeOut 0.25s';
                setTimeout(() => modal.remove(), 250);
            }
        });
    }

    deleteLink(code) {
        if (confirm('이 링크를 삭제하시겠습니까?')) {
            delete this.links[code];
            this.saveLinks();
            this.updateManageTab();
            this.showToast('링크가 삭제되었습니다', 'success');
        }
    }

    handleRedirect() {
        const code = window.location.hash.substring(1);
        const link = this.links[code];

        if (!link) {
            this.showRedirectScreen('링크를 찾을 수 없습니다 😢', false);
            setTimeout(() => {
                window.location.hash = '';
                window.location.reload();
            }, 2000);
            return;
        }

        // Update click count
        link.clicks = (link.clicks || 0) + 1;
        this.saveLinks();

        // Show redirect screen
        this.showRedirectScreen(`${link.longURL}로 이동 중...`, true);

        // Redirect after delay
        setTimeout(() => {
            window.location.href = link.longURL;
        }, 1500);
    }

    showRedirectScreen(message, success = true) {
        const redirectScreen = document.getElementById('redirect-screen');
        const redirectMessage = document.getElementById('redirect-message');
        const mainApp = document.getElementById('main-app');

        redirectMessage.textContent = message;
        redirectScreen.classList.remove('hidden');
        mainApp.classList.add('hidden');

        if (!success) {
            redirectScreen.querySelector('.spinner').style.display = 'none';
        }
    }

    loadLinks() {
        try {
            const stored = localStorage.getItem('url-shortener-links');
            return stored ? JSON.parse(stored) : {};
        } catch {
            return {};
        }
    }

    saveLinks() {
        try {
            localStorage.setItem('url-shortener-links', JSON.stringify(this.links));
        } catch (error) {
            console.error('Failed to save links:', error);
            this.showToast('링크 저장에 실패했습니다', 'error');
        }
    }

    showToast(message, type = 'success') {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toast-message');

        toastMessage.textContent = message;
        toast.className = `toast ${type}`;
        toast.classList.remove('hidden');

        setTimeout(() => {
            toast.classList.add('hidden');
        }, 3000);
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new URLShortener();
});
