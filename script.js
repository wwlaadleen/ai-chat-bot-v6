class AstrologyBot {
  constructor() {
    this.currentScreen = "gender"
    this.userData = {
      gender: null,
      name: "",
      birthDate: "",
    }
    this.loadingProgress = 0
    this.showPurchaseModal = false
    this.loadingTexts = [
      "Analyzing your cosmic energy...",
      "Consulting the stars...",
      "Reading your natal chart...",
      "Connecting with celestial wisdom...",
      "Preparing your personalized insights...",
    ]
    this.currentLoadingText = this.loadingTexts[0]

    this.init()
  }

  init() {
    this.render()
    this.attachEventListeners()
  }

  render() {
    const app = document.getElementById("app")

    switch (this.currentScreen) {
      case "gender":
        app.innerHTML = this.renderGenderScreen()
        break
      case "info":
        app.innerHTML = this.renderInfoScreen()
        break
      case "loading":
        app.innerHTML = this.renderLoadingScreen()
        this.startLoadingAnimation()
        break
      case "results":
        app.innerHTML = this.renderResultsScreen()
        break
    }

    this.attachEventListeners()
  }

  renderGenderScreen() {
    const genderOptions = [
      { value: "male", emoji: "👨", label: "Male" },
      { value: "female", emoji: "👩", label: "Female" },
      { value: "other", emoji: "🌈", label: "Other" },
    ]

    return `
            <div class="container">
                <div class="mobile-container">
                    <div class="glass-card card ios-shadow-lg">
                        <div class="app-icon ios-shadow">
                            ${this.getSvgIcon("sparkles")}
                        </div>
                        
                        <h1 class="title">Choose your gender</h1>
                        <p class="subtitle">Help us personalize your cosmic reading</p>
                        
                        <div class="gender-options">
                            ${genderOptions
                              .map(
                                (option) => `
                                <div class="gender-option glass-card ${this.userData.gender === option.value ? "selected" : ""}" 
                                     data-gender="${option.value}">
                                    <div class="gender-content">
                                        <span class="gender-emoji">${option.emoji}</span>
                                        <span class="gender-label">${option.label}</span>
                                    </div>
                                    ${
                                      this.userData.gender === option.value
                                        ? `
                                        <div class="selection-indicator">
                                            <div class="selection-dot"></div>
                                        </div>
                                    `
                                        : ""
                                    }
                                </div>
                            `,
                              )
                              .join("")}
                        </div>
                        
                        <button class="btn btn-primary" id="continue-gender" ${!this.userData.gender ? "disabled" : ""}>
                            Continue
                            ${this.getSvgIcon("chevron-right")}
                        </button>
                    </div>
                </div>
            </div>
        `
  }

  renderInfoScreen() {
    return `
            <div class="container">
                <div class="mobile-container">
                    <div class="glass-card card ios-shadow-lg">
                        <div class="app-icon ios-shadow">
                            ${this.getSvgIcon("user")}
                        </div>
                        
                        <h1 class="title">Tell us about yourself</h1>
                        <p class="subtitle">We need these details for your personalized reading</p>
                        
                        <div class="form-group">
                            <label class="form-label">Full Name</label>
                            <div class="glass-card input-container">
                                <input type="text" class="form-input" placeholder="Enter your full name" 
                                       id="name-input" value="${this.userData.name}">
                            </div>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Date of Birth</label>
                            <div class="glass-card input-container">
                                <input type="date" class="form-input" id="date-input" value="${this.userData.birthDate}">
                                <div class="calendar-icon">${this.getSvgIcon("calendar")}</div>
                            </div>
                        </div>
                        
                        <button class="btn btn-primary" id="continue-info" 
                                ${!this.userData.name.trim() || !this.userData.birthDate ? "disabled" : ""}>
                            Continue
                            ${this.getSvgIcon("chevron-right")}
                        </button>
                    </div>
                </div>
            </div>
        `
  }

  renderLoadingScreen() {
    return `
            <div class="container">
                <div class="mobile-container">
                    <div class="glass-card card ios-shadow-lg loading-container">
                        <div class="loading-icon">
                            <div class="loading-icon-bg ios-shadow">
                                ${this.getSvgIcon("sparkles")}
                            </div>
                            <div class="thinking-dots">
                                <div class="thinking-dot"></div>
                                <div class="thinking-dot"></div>
                                <div class="thinking-dot"></div>
                            </div>
                        </div>
                        
                        <h2 class="loading-text" id="loading-text">${this.currentLoadingText}</h2>
                        
                        <div class="progress-container">
                            <div class="progress-bar">
                                <div class="progress-fill" id="progress-fill" style="width: ${this.loadingProgress}%"></div>
                            </div>
                        </div>
                        <p class="progress-text" id="progress-text">${Math.round(this.loadingProgress)}% complete</p>
                    </div>
                </div>
            </div>
        `
  }

  renderResultsScreen() {
    const cards = [
      {
        icon: "user",
        iconClass: "icon-purple",
        title: "Your AI Avatar",
        description: "Personalized cosmic representation",
      },
      {
        icon: "star",
        iconClass: "icon-blue",
        title: "Natal Chart",
        description: "Your complete astrological blueprint",
      },
      {
        icon: "heart",
        iconClass: "icon-pink",
        title: "Love Predictions",
        description: "Romance insights for next month",
      },
      {
        icon: "briefcase",
        iconClass: "icon-green",
        title: "Career Predictions",
        description: "Professional insights for next month",
      },
    ]

    return `
            <div class="container">
                <div class="mobile-container">
                    <div class="results-header">
                        <h1 class="title">Your Cosmic Profile</h1>
                        <p class="subtitle">Unlock the secrets of your celestial blueprint</p>
                    </div>
                    
                    <div class="results-cards">
                        ${cards
                          .map(
                            (card) => `
                            <div class="result-card glass-card ios-shadow-lg" data-card="${card.title}">
                                <div class="card-content">
                                    <div class="card-icon ${card.iconClass} ios-shadow">
                                        ${this.getSvgIcon(card.icon)}
                                    </div>
                                    <div class="card-info">
                                        <h3 class="card-title">${card.title}</h3>
                                        <p class="card-description">${card.description}</p>
                                    </div>
                                    <div class="card-arrow">
                                        ${this.getSvgIcon("chevron-right")}
                                    </div>
                                </div>
                                <div class="learn-more">
                                    <span class="learn-more-text">Learn more</span>
                                </div>
                            </div>
                        `,
                          )
                          .join("")}
                    </div>
                </div>
            </div>
            
            ${this.showPurchaseModal ? this.renderModal() : ""}
        `
  }

  renderModal() {
    return `
            <div class="modal-overlay" id="modal-overlay">
                <div class="modal-content glass-card ios-shadow-lg">
                    <button class="close-btn" id="close-modal">×</button>
                    
                    <div class="modal-header">
                        <div class="modal-icon ios-shadow">
                            ${this.getSvgIcon("sparkles")}
                        </div>
                        <h2 class="modal-title">Unlock Premium Access</h2>
                        <p class="modal-description">
                            Get unlimited access to personalized readings, AI chat sessions, and daily cosmic insights.
                        </p>
                    </div>
                    
                    <div class="pricing-card glass-card">
                        <div class="pricing-header">
                            <h4 class="pricing-title">Premium Access</h4>
                            <div>
                                <span class="pricing-amount">$9.99</span>
                                <span class="pricing-period">/month</span>
                            </div>
                        </div>
                        
                        <ul class="features-list">
                            <li class="feature-item">
                                <div class="feature-dot"></div>
                                <span>Unlimited AI chat sessions</span>
                            </li>
                            <li class="feature-item">
                                <div class="feature-dot"></div>
                                <span>Daily personalized predictions</span>
                            </li>
                            <li class="feature-item">
                                <div class="feature-dot"></div>
                                <span>Complete natal chart analysis</span>
                            </li>
                            <li class="feature-item">
                                <div class="feature-dot"></div>
                                <span>Compatibility readings</span>
                            </li>
                        </ul>
                    </div>
                    
                    <div class="modal-buttons">
                        <button class="btn btn-primary" id="get-premium">Get Premium Access</button>
                        <button class="btn btn-outline" id="maybe-later">Maybe Later</button>
                    </div>
                </div>
            </div>
        `
  }

  attachEventListeners() {
    // Gender selection
    document.querySelectorAll(".gender-option").forEach((option) => {
      option.addEventListener("click", (e) => {
        const gender = e.currentTarget.dataset.gender
        this.userData.gender = gender
        this.render()
      })
    })

    // Continue buttons
    const continueGender = document.getElementById("continue-gender")
    if (continueGender) {
      continueGender.addEventListener("click", () => {
        if (this.userData.gender) {
          this.currentScreen = "info"
          this.render()
        }
      })
    }

    const continueInfo = document.getElementById("continue-info")
    if (continueInfo) {
      continueInfo.addEventListener("click", () => {
        if (this.userData.name.trim() && this.userData.birthDate) {
          this.currentScreen = "loading"
          this.loadingProgress = 0
          this.render()
        }
      })
    }

    // Form inputs
    const nameInput = document.getElementById("name-input")
    if (nameInput) {
      nameInput.addEventListener("input", (e) => {
        this.userData.name = e.target.value
        this.updateContinueButton()
      })
    }

    const dateInput = document.getElementById("date-input")
    if (dateInput) {
      dateInput.addEventListener("change", (e) => {
        this.userData.birthDate = e.target.value
        this.updateContinueButton()
      })
    }

    // Result cards
    document.querySelectorAll(".result-card").forEach((card) => {
      card.addEventListener("click", () => {
        this.showPurchaseModal = true
        this.render()
      })
    })

    // Modal events
    const closeModal = document.getElementById("close-modal")
    if (closeModal) {
      closeModal.addEventListener("click", () => {
        this.showPurchaseModal = false
        this.render()
      })
    }

    const modalOverlay = document.getElementById("modal-overlay")
    if (modalOverlay) {
      modalOverlay.addEventListener("click", (e) => {
        if (e.target === modalOverlay) {
          this.showPurchaseModal = false
          this.render()
        }
      })
    }

    const maybeLater = document.getElementById("maybe-later")
    if (maybeLater) {
      maybeLater.addEventListener("click", () => {
        this.showPurchaseModal = false
        this.render()
      })
    }

    const getPremium = document.getElementById("get-premium")
    if (getPremium) {
      getPremium.addEventListener("click", () => {
        alert("Premium access would be activated here!")
      })
    }
  }

  updateContinueButton() {
    const continueBtn = document.getElementById("continue-info")
    if (continueBtn) {
      const canContinue = this.userData.name.trim() && this.userData.birthDate
      continueBtn.disabled = !canContinue
    }
  }

  startLoadingAnimation() {
    const progressFill = document.getElementById("progress-fill")
    const progressText = document.getElementById("progress-text")
    const loadingText = document.getElementById("loading-text")

    const progressInterval = setInterval(() => {
      this.loadingProgress += 1.5
      if (progressFill) progressFill.style.width = `${this.loadingProgress}%`
      if (progressText) progressText.textContent = `${Math.round(this.loadingProgress)}% complete`

      if (this.loadingProgress >= 100) {
        clearInterval(progressInterval)
        setTimeout(() => {
          this.currentScreen = "results"
          this.render()
        }, 800)
      }
    }, 80)

    const textInterval = setInterval(() => {
      const randomText = this.loadingTexts[Math.floor(Math.random() * this.loadingTexts.length)]
      this.currentLoadingText = randomText
      if (loadingText) loadingText.textContent = randomText
    }, 2000)

    // Clean up intervals when leaving loading screen
    setTimeout(() => {
      clearInterval(textInterval)
    }, 8000)
  }

  getSvgIcon(name) {
    const icons = {
      sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
                <path d="M5 3v4"/>
                <path d="M19 17v4"/>
                <path d="M3 5h4"/>
                <path d="M17 19h4"/>
            </svg>`,
      user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
            </svg>`,
      calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/>
                <line x1="16" x2="16" y1="2" y2="6"/>
                <line x1="8" x2="8" y1="2" y2="6"/>
                <line x1="3" x2="21" y1="10" y2="10"/>
                <path d="m9 16 2 2 4-4"/>
            </svg>`,
      "chevron-right": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="m9 18 6-6-6-6"/>
            </svg>`,
      star: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
            </svg>`,
      heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.51 4.04 3 5.5l7 7Z"/>
            </svg>`,
      briefcase: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect width="20" height="14" x="2" y="7" rx="2" ry="2"/>
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
            </svg>`,
    }
    return icons[name] || ""
  }
}

// Initialize the app when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new AstrologyBot()
})
