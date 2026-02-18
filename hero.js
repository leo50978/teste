/**
 * hero.js - Component Hero Veltrixa
 * VERSION AVEC ANIME.JS - Animation au scroll optimisée
 */

import { db } from './firebase-init.js';
import { 
  doc, 
  onSnapshot,
  getDoc
} from 'https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js';
import theme from './theme-root.js';
import anime from 'https://cdn.skypack.dev/animejs@3.2.1';

// ============================================
// CONSTANTES
// ============================================
const VELTRIXA_HERO_COLLECTION = "heroSectionControlMatrix9472";
const VELTRIXA_HERO_DOC_ID = "heroPrimaryBlock8391";

class SierraHero {
  constructor(containerId, options = {}) {
    console.log(`🏗️ [HERO] Initialisation avec container: ${containerId}`);
    
    this.container = document.getElementById(containerId);
    if (!this.container) {
      console.error(`❌ [HERO] Container #${containerId} non trouvé`);
      return;
    }
    
    this.options = {
      collectionName: options.collectionName || VELTRIXA_HERO_COLLECTION,
      docId: options.docId || VELTRIXA_HERO_DOC_ID,
      productsCollection: options.productsCollection || 'products',
      ...options
    };
    
    this.data = null;
    this.currentModal = null;
    this.ProductModalClass = null;
    this.observer = null;
    this.isAnimating = false;
    this.hasAnimated = false; // Pour la première animation
    
    // S'abonner aux changements de thème
    this.unsubscribeTheme = theme.subscribe((newTheme) => {
      console.log(`🎨 [HERO] Thème mis à jour`);
      this.injectStyles();
      if (this.data) {
        this.renderHero(this.data);
      }
    });
    
    this.init();
  }
  
  // ============================================
  // STYLES
  // ============================================
  injectStyles() {
    if (document.getElementById('veltrixaHeroStyles728')) {
      document.getElementById('veltrixaHeroStyles728').remove();
    }
    
    const colors = theme.getColors();
    const fonts = theme.getFonts();
    const typography = theme.getTypography();
    
    // Couleurs hero dédiées (contraste garanti desktop/mobile)
    const titleColor = '#F8F5EF';
    const subtitleColor = '#D6B985';
    const buttonTextColor = '#1C1917';
    const buttonBgColor = colors?.background?.button || '#C6A75E';
    const bgGeneralColor = '#1C1917';
    
    // Polices
    const primaryFont = typography?.family || fonts?.primary || "'Cormorant Garamond', serif";
    const secondaryFont = fonts?.secondary || "'Manrope', sans-serif";
    
    const styleEl = document.createElement('style');
    styleEl.id = 'veltrixaHeroStyles728';
    styleEl.textContent = `
      :root {
        --hero-title-color: ${titleColor};
        --hero-subtitle-color: ${subtitleColor};
        --hero-button-text: ${buttonTextColor};
        --hero-button-bg: ${buttonBgColor};
        --hero-bg: ${bgGeneralColor};
        --hero-font-primary: ${primaryFont};
        --hero-font-secondary: ${secondaryFont};
      }
      
      .veltrixaHeroViewport992 {
        height: 100vh;
        width: 100%;
        position: relative;
        overflow: hidden;
        background: var(--hero-bg);
        opacity: 1;
        visibility: visible;
      }
      
      /* Desktop Layout */
      .veltrixaHeroDesktop847 {
        display: flex;
        width: 100%;
        height: 100vh;
      }
      
      .veltrixaHeroImageBanner683 {
        flex: 0 0 70%;
        height: 100vh;
        overflow: hidden;
      }
      
      .veltrixaHeroImageAsset511 {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center;
        transform: scale(1);
      }
      
      .veltrixaHeroPanel294 {
        flex: 0 0 30%;
        height: 100vh;
        display: flex;
        flex-direction: column;
        justify-content: center;
        padding: 4rem 3rem;
        background: var(--hero-bg);
        color: white;
      }
      
      .veltrixaHeroTitle773 {
        font-family: var(--hero-font-primary);
        font-size: clamp(2rem, 4vw, 3.5rem);
        font-weight: 600;
        margin-bottom: 1.5rem;
        color: var(--hero-title-color);
        opacity: 1;
        transform: translateY(0);
      }
      
      .veltrixaHeroSubtitle881 {
        font-family: var(--hero-font-secondary);
        font-size: clamp(0.875rem, 1.2vw, 1rem);
        font-weight: 300;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        margin-bottom: 2rem;
        color: var(--hero-subtitle-color);
        opacity: 1;
        transform: translateY(0);
      }
      
      .veltrixaHeroButton562 {
        display: inline-flex;
        background: var(--hero-button-bg);
        color: var(--hero-button-text);
        font-family: var(--hero-font-secondary);
        font-size: 0.75rem;
        font-weight: 600;
        letter-spacing: 0.15em;
        text-transform: uppercase;
        padding: 1rem 2.5rem;
        border: none;
        border-radius: 2px;
        text-decoration: none;
        width: fit-content;
        cursor: pointer;
        transition: all 0.3s ease;
      }
      
      .veltrixaHeroButton562:hover {
        opacity: 0.9;
        transform: translateY(-2px);
        background: var(--hero-button-bg);
        filter: brightness(1.1);
      }
      
      /* MOBILE */
      @media (max-width: 768px) {
        .veltrixaHeroDesktop847 { 
          display: none; 
        }
        
        .veltrixaHeroMobile615 {
          display: flex;
          flex-direction: column;
          height: 100vh;
          width: 100%;
          position: relative;
          overflow: hidden;
        }
        
        .veltrixaHeroMobileImageWrapper326 {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 1;
        }
        
        .veltrixaHeroMobileImage448 {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
        }
        
        .veltrixaHeroMobileOverlay279 {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.2) 50%, transparent 100%);
          z-index: 2;
        }
        
        .veltrixaHeroMobileContent528 {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          z-index: 3;
          padding: 2rem 1.5rem;
          width: 100%;
          text-align: left;
          color: white;
          background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
        }
        
        .veltrixaHeroMobileTitle663 {
          font-family: var(--hero-font-primary);
          font-size: clamp(1.8rem, 7vw, 2.5rem);
          font-weight: 600;
          margin: 0 0 0.25rem 0;
          text-shadow: 0 2px 4px rgba(0,0,0,0.3);
          line-height: 1.1;
          color: var(--hero-title-color);
        }
        
        .veltrixaHeroMobileSubtitle741 {
          font-family: var(--hero-font-secondary);
          font-size: 0.8rem;
          font-weight: 300;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          margin: 0 0 1rem 0;
          text-shadow: 0 1px 2px rgba(0,0,0,0.3);
          color: var(--hero-subtitle-color);
        }
        
        .veltrixaHeroMobileButton892 {
          display: inline-block;
          background: var(--hero-button-bg);
          color: var(--hero-button-text);
          font-family: var(--hero-font-secondary);
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 0.8rem 1.8rem;
          border: none;
          border-radius: 2px;
          text-decoration: none;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .veltrixaHeroMobileButton892:hover {
          opacity: 0.9;
          transform: translateY(-2px);
          filter: brightness(1.1);
        }
        
        .veltrixaHeroMobileButton892:active {
          transform: scale(0.95);
        }
      }
      
      @media (min-width: 769px) { 
        .veltrixaHeroMobile615 { 
          display: none; 
        } 
      }
      
      .veltrixaHeroLoading403 {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100vh;
        background: var(--hero-bg);
        color: var(--hero-button-bg);
        font-family: var(--hero-font-primary);
        font-size: 1.5rem;
      }
      
      .veltrixaHeroInactive771 {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100vh;
        background: var(--hero-bg);
        color: var(--hero-subtitle-color);
        font-family: var(--hero-font-secondary);
        font-size: 0.875rem;
        letter-spacing: 0.1em;
      }
    `;
    
    document.head.appendChild(styleEl);
  }
  
  // ============================================
  // ANIMATION AVEC ANIME.JS
  // ============================================
  animateHero() {
    // Animation one-shot: évite les resets d'opacité invisibles sur mobile
    if (this.isAnimating || this.hasAnimated) return;
    
    this.isAnimating = true;
    
    const isMobile = window.innerWidth <= 768;
    const desktopEl = this.container.querySelector('.veltrixaHeroDesktop847');
    const mobileEl = this.container.querySelector('.veltrixaHeroMobile615');
    
    // Lancer l'animation
    if (desktopEl && !isMobile) {
      // Animation desktop
      anime.timeline({
        easing: 'easeOutExpo',
        complete: () => {
          this.isAnimating = false;
        }
      })
      .add({
        targets: desktopEl.querySelector('.veltrixaHeroImageAsset511'),
        scale: [1.1, 1],
        opacity: [0, 1],
        duration: 1200
      })
      .add({
        targets: desktopEl.querySelector('.veltrixaHeroPanel294'),
        translateX: [30, 0],
        opacity: [0, 1],
        duration: 800
      }, '-=800')
      .add({
        targets: desktopEl.querySelector('.veltrixaHeroTitle773'),
        translateY: [20, 0],
        opacity: [0, 1],
        duration: 600
      }, '-=600')
      .add({
        targets: desktopEl.querySelector('.veltrixaHeroSubtitle881'),
        translateY: [20, 0],
        opacity: [0, 1],
        duration: 600
      }, '-=400')
      .add({
        targets: desktopEl.querySelector('.veltrixaHeroButton562'),
        translateY: [20, 0],
        opacity: [0, 1],
        duration: 600
      }, '-=400');
    }
    
    if (mobileEl && isMobile) {
      // Animation mobile
      anime.timeline({
        easing: 'easeOutExpo',
        complete: () => {
          this.isAnimating = false;
        }
      })
      .add({
        targets: mobileEl,
        opacity: [0, 1],
        scale: [1, 1],
        duration: 800
      })
      .add({
        targets: mobileEl.querySelector('.veltrixaHeroMobileImage448'),
        scale: [1.1, 1],
        duration: 1200
      }, '-=600')
      .add({
        targets: mobileEl.querySelector('.veltrixaHeroMobileContent528'),
        translateY: [30, 0],
        duration: 800
      }, '-=400')
      .add({
        targets: mobileEl.querySelector('.veltrixaHeroMobileTitle663'),
        translateY: [20, 0],
        opacity: [0, 1],
        duration: 600
      }, '-=600')
      .add({
        targets: mobileEl.querySelector('.veltrixaHeroMobileSubtitle741'),
        translateY: [20, 0],
        opacity: [0, 1],
        duration: 600
      }, '-=400')
      .add({
        targets: mobileEl.querySelector('.veltrixaHeroMobileButton892'),
        translateY: [20, 0],
        opacity: [0, 1],
        duration: 600
      }, '-=400');
    }
    
    this.hasAnimated = true;

    // Stopper l'observer après première animation pour éviter les regressions
    if (this.observer) {
      this.observer.disconnect();
    }
  }
  
  // ============================================
  // GESTION DU SCROLL AVEC INTERSECTION OBSERVER
  // ============================================
  setupScrollObserver() {
    if (this.observer) {
      this.observer.disconnect();
    }
    
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Le composant est visible
          this.animateHero();
        }
      });
    }, {
      threshold: 0.2,
      rootMargin: "0px"
    });
    
    const heroViewport = this.container.querySelector('.veltrixaHeroViewport992');
    if (heroViewport) {
      this.observer.observe(heroViewport);
    }
  }
  
  // ============================================
  // FONCTION IMAGE
  // ============================================
  resolveImage(imageName) {
    if (!imageName) return 'https://placehold.co/1600x1200/1F1E1C/C6A75E?text=NO+IMAGE';
    if (imageName.startsWith('http')) return imageName;
    if (imageName.startsWith('/')) return imageName;
    return `${imageName}`;
  }
  
  // ============================================
  // OUVERTURE DU PRODUCT MODAL
  // ============================================
  async openProductModal() {
    try {
      if (!this.ProductModalClass) {
        const module = await import('./product-modal.js');
        this.ProductModalClass = module.default;
      }
      
      if (this.currentModal) {
        await this.currentModal.close();
      }
      
      const { collection, getDocs, query, limit } = await import('https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js');
      const productsRef = collection(db, this.options.productsCollection);
      const q = query(productsRef, limit(1));
      const snapshot = await getDocs(q);
      
      if (!snapshot.empty) {
        const firstProduct = snapshot.docs[0];
        
        this.currentModal = new this.ProductModalClass({
          productId: firstProduct.id,
          collectionName: this.options.productsCollection,
          imageBasePath: './',
          onClose: () => {
            this.currentModal = null;
            document.body.style.overflow = '';
          }
        });
      }
      
    } catch (error) {
      console.error('❌ [HERO] Erreur ouverture modal:', error);
    }
  }
  
  // ============================================
  // RENDU
  // ============================================
  renderHero(data) {
    this.data = data;
    
    if (!data) {
      this.container.innerHTML = `
        <div class="veltrixaHeroViewport992">
          <div class="veltrixaHeroInactive771">
            <span>• aucune donnée •</span>
          </div>
        </div>
      `;
      return;
    }
    
    if (data.heroIsActiveToggle321 !== true) {
      this.container.innerHTML = `
        <div class="veltrixaHeroViewport992">
          <div class="veltrixaHeroInactive771">
            <span>• section inactive •</span>
          </div>
        </div>
      `;
      return;
    }
    
    const title = data.heroTitleText552 || 'Collection';
    const subtitle = data.heroSubtitleText662 || 'timeless';
    const buttonText = data.heroButtonText728 || 'découvrir';
    const imageUrl = this.resolveImage(data.heroImageURL839);
    
    const html = `
      <div class="veltrixaHeroViewport992">
        <!-- Desktop -->
        <div class="veltrixaHeroDesktop847">
          <div class="veltrixaHeroImageBanner683">
            <img class="veltrixaHeroImageAsset511" 
                 src="${imageUrl}" 
                 alt="${title}" 
                 loading="eager"
                 onerror="this.onerror=null; this.src='https://placehold.co/1600x1200/1F1E1C/C6A75E?text=IMAGE';">
          </div>
          <div class="veltrixaHeroPanel294">
            <h1 class="veltrixaHeroTitle773">${title}</h1>
            <p class="veltrixaHeroSubtitle881">${subtitle}</p>
            <button class="veltrixaHeroButton562" id="heroDesktopShopBtn">${buttonText}</button>
          </div>
        </div>
        
        <!-- Mobile -->
        <div class="veltrixaHeroMobile615">
          <div class="veltrixaHeroMobileImageWrapper326">
            <img class="veltrixaHeroMobileImage448" 
                 src="${imageUrl}" 
                 alt="${title}"
                 loading="eager"
                 onerror="this.onerror=null; this.src='https://placehold.co/1600x1200/1F1E1C/C6A75E?text=IMAGE';">
            <div class="veltrixaHeroMobileOverlay279"></div>
          </div>
          <div class="veltrixaHeroMobileContent528">
            <h1 class="veltrixaHeroMobileTitle663">${title}</h1>
            <p class="veltrixaHeroMobileSubtitle741">${subtitle}</p>
            <button class="veltrixaHeroMobileButton892" id="heroMobileShopBtn">${buttonText}</button>
          </div>
        </div>
      </div>
    `;
    
    this.container.innerHTML = html;
    
    // Réinitialiser l'état d'animation
    this.hasAnimated = false;
    this.isAnimating = false;
    
    // Forcer un petit délai pour s'assurer que le DOM est prêt
    setTimeout(() => {
      // Animer immédiatement si le composant est visible au chargement
      const rect = this.container.getBoundingClientRect();
      const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
      
      if (isVisible) {
        this.animateHero();
      }
      
      // Configurer l'observer pour les futurs scrolls
      this.setupScrollObserver();
    }, 100);
    
    // Attacher les événements des boutons
    setTimeout(() => {
      const desktopBtn = document.getElementById('heroDesktopShopBtn');
      const mobileBtn = document.getElementById('heroMobileShopBtn');
      
      if (desktopBtn) {
        desktopBtn.addEventListener('click', (e) => {
          e.preventDefault();
          this.openProductModal();
        });
      }
      
      if (mobileBtn) {
        mobileBtn.addEventListener('click', (e) => {
          e.preventDefault();
          this.openProductModal();
        });
      }
    }, 200);
  }
  
  // ============================================
  // LOADING
  // ============================================
  showLoading() {
    this.injectStyles();
    
    this.container.innerHTML = `
      <div class="veltrixaHeroViewport992">
        <div class="veltrixaHeroLoading403">
          <span>• chargement •</span>
        </div>
      </div>
    `;
  }
  
  // ============================================
  // INITIALISATION
  // ============================================
  async init() {
    this.showLoading();
    
    if (!db) {
      this.container.innerHTML = '<div class="veltrixaHeroInactive771">• erreur firebase •</div>';
      return;
    }
    
    if (!theme.isLoaded()) {
      setTimeout(() => {
        this.injectStyles();
      }, 500);
    } else {
      this.injectStyles();
    }
    
    const heroDocRef = doc(db, this.options.collectionName, this.options.docId);
    
    // Chargement initial
    try {
      const snap = await getDoc(heroDocRef);
      if (snap.exists()) {
        this.renderHero(snap.data());
      }
    } catch (error) {
      console.error('❌ [HERO] Erreur chargement:', error);
    }
    
    // Écouter les changements en temps réel
    onSnapshot(heroDocRef, (snap) => {
      if (snap.exists()) {
        this.renderHero(snap.data());
      }
    });
  }
  
  destroy() {
    if (this.unsubscribeTheme) {
      this.unsubscribeTheme();
    }
    
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}

export default SierraHero;
