<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta
      name="description"
      content="High performance Bitcoin Cash (BCH) development platform - Full node and libraries in 7 languages"
    />
    <title>Knuth | Bitcoin Cash Full Node and Development Platform</title>

    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://kth.cash/" />
    <meta property="og:title" content="Knuth | Bitcoin Cash Full Node and Development Platform" />
    <meta property="og:description" content="High performance Bitcoin Cash full node and development libraries in C++, C, JavaScript, TypeScript, Python, C#, and WebAssembly." />
    <meta property="og:image" content="https://kth.cash/img/kth-2025.png" />

    <!-- Twitter -->
    <meta property="twitter:card" content="summary_large_image" />
    <meta property="twitter:url" content="https://kth.cash/" />
    <meta property="twitter:title" content="Knuth | Bitcoin Cash Full Node and Development Platform" />
    <meta property="twitter:description" content="High performance Bitcoin Cash full node and development libraries in C++, C, JavaScript, TypeScript, Python, C#, and WebAssembly." />
    <meta property="twitter:image" content="https://kth.cash/img/kth-2025.png" />

    <link rel="icon" href="./img/logo-white.svg" />

    <link rel="stylesheet" href="./css/splash.css" />
    <link rel="preload" href="./js/splash.js" as="script" />
    <link rel="preload" href="./img/logo-white.svg" as="image" />

    <!-- CodeMirror for syntax highlighting -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.2/codemirror.min.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.2/theme/dracula.min.css">
    <script src="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.2/codemirror.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.2/mode/javascript/javascript.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.2/addon/edit/closebrackets.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.2/addon/edit/matchbrackets.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.2/addon/selection/active-line.min.js"></script>

    <script>
      // Apply the saved appearance before the first paint.
      try { document.documentElement.classList.toggle('dark', (localStorage.getItem('darkMode') || 'dark') === 'dark'); } catch (_) { document.documentElement.classList.add('dark'); }
    </script>
    <!-- Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
      tailwind.config = {
        darkMode: 'class',
        theme: {
          extend: {
            colors: {
              primary: {
                DEFAULT: '#3b009b',
                dark: '#2d0075',
                light: '#5200cc'
              },
              dark: {
                DEFAULT: '#0e1419',
                lighter: '#1a1f26',
                text: '#4d4d4d'
              }
            },
            fontFamily: {
              'cairo': ['"DM Sans"', 'sans-serif'],
              'mono': ['"Ubuntu Mono"', 'monospace']
            },
            animation: {
              'fade-in': 'fadeIn 1s ease-in',
              'slide-up': 'slideUp 0.5s ease-out',
              'scale-in': 'scaleIn 0.3s ease-out'
            },
            keyframes: {
              fadeIn: {
                '0%': { opacity: '0' },
                '100%': { opacity: '1' }
              },
              slideUp: {
                '0%': { transform: 'translateY(20px)', opacity: '0' },
                '100%': { transform: 'translateY(0)', opacity: '1' }
              },
              scaleIn: {
                '0%': { transform: 'scale(0.9)', opacity: '0' },
                '100%': { transform: 'scale(1)', opacity: '1' }
              }
            }
          }
        }
      }
    </script>

    <!-- Cairo font -->
    <link
      href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
      rel="stylesheet"
    />

    <!-- Ubuntu Mono font -->
    <link
      href="https://fonts.googleapis.com/css2?family=Ubuntu+Mono&display=swap"
      rel="stylesheet"
    />

    <!-- Fontawesome icons -->
    <script
      src="https://kit.fontawesome.com/086597c03d.js"
      crossorigin="anonymous"
    ></script>

    <!-- ClipboardJs -->
    <script src="https://cdn.jsdelivr.net/npm/clipboard@2/dist/clipboard.min.js"></script>

    <link rel="stylesheet" href="./css/site.css?v=20261215-campaign-banner" />
    <script defer src="./js/logo-spark.js"></script>
  </head>

  <body class="font-cairo antialiased transition-colors duration-300 m-0 p-0">

    <script src="./js/splash.js"></script>
    <a class="skip-link" href="#main-content">Skip to content</a>

    <!-- Funding campaign banner (filled in and shown by js/campaign-banner.js) -->
    <a id="campaign-banner" class="campaign-banner" href="https://fund.kth.cash" hidden>
      <span class="campaign-banner-tag">Campaign active</span>
      <span class="campaign-banner-title"></span>
      <span class="campaign-banner-stats"></span>
      <span class="campaign-banner-arrow" aria-hidden="true">&rarr;</span>
    </a>

    <!-- Initial Menu (visible at top only) -->
    <nav id="initial-menu" class="fixed top-0 left-0 right-0 z-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <a class="nav-brand" href="#home" aria-label="Knuth home"><img src="./img/logo-white.svg" width="76" height="46" alt="Knuth" /></a>
          <!-- Desktop Navigation -->
          <div class="hidden lg:flex lg:items-center lg:space-x-4 xl:space-x-7">
            <a href="#home" class="text-white font-semibold hover:text-gray-200 transition-all duration-200 hover:scale-105">Overview</a>
            <a href="#architecture" class="nav-architecture">Architecture</a>
            <a href="#wasm-demo" class="text-white font-semibold hover:text-gray-200 transition-all duration-200 hover:scale-105">Live Demo</a>
            <a href="/webnode/" class="text-white font-semibold hover:text-gray-200 transition-all duration-200 hover:scale-105">Web Node</a>
            <a href="/ide/" class="text-white font-semibold hover:text-gray-200 transition-all duration-200 hover:scale-105">Script IDE</a>
            <a href="#performance" class="text-white font-semibold hover:text-gray-200 transition-all duration-200 hover:scale-105">Performance</a>
            <a href="https://fund.kth.cash" class="text-white font-semibold hover:text-gray-200 transition-all duration-200 hover:scale-105">Funding</a>

            <a href="#download" class="nav-start">Get started <span aria-hidden="true">↗</span></a>
            <!-- Dark Mode Toggle Button -->
            <button id="dark-mode-toggle-initial" class="text-white hover:text-gray-200 focus:outline-none transition-all duration-200 hover:scale-110" aria-label="Toggle dark mode">
              <svg id="sun-icon-initial" class="h-6 w-6 hidden" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              <svg id="moon-icon-initial" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            </button>
          </div>

          <!-- Mobile menu button and dark mode toggle -->
          <div class="lg:hidden flex items-center space-x-4">
            <button id="dark-mode-toggle-mobile-initial" class="text-white hover:text-gray-200 focus:outline-none transition-all duration-200" aria-label="Toggle dark mode">
              <svg id="sun-icon-mobile-initial" class="h-6 w-6 hidden" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              <svg id="moon-icon-mobile-initial" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            </button>

            <button id="mobile-menu-button-initial" type="button" class="text-white hover:text-gray-200 focus:outline-none" aria-label="Toggle menu">
              <svg id="menu-icon-open-initial" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <svg id="menu-icon-close-initial" class="h-6 w-6 hidden" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>

    </nav>

    <!-- Floating Navbar (visible when scrolling) -->
    <nav id="floating-navbar" class="fixed top-0 left-0 right-0 z-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <!-- Logo (visible when scrolled) -->
          <div class="flex-shrink-0">
            <img id="navbar-logo" class="h-8 transition-opacity duration-300" src="./img/logo-white.svg" alt="Knuth" />
          </div>

          <!-- Desktop Navigation -->
          <div class="hidden lg:flex lg:items-center lg:space-x-4 xl:space-x-7">
            <a href="#home" class="text-white font-semibold hover:text-gray-200 transition-all duration-200 hover:scale-105">Overview</a>
            <a href="#architecture" class="nav-architecture">Architecture</a>
            <a href="#wasm-demo" class="text-white font-semibold hover:text-gray-200 transition-all duration-200 hover:scale-105">Live Demo</a>
            <a href="/webnode/" class="text-white font-semibold hover:text-gray-200 transition-all duration-200 hover:scale-105">Web Node</a>
            <a href="/ide/" class="text-white font-semibold hover:text-gray-200 transition-all duration-200 hover:scale-105">Script IDE</a>
            <a href="#performance" class="text-white font-semibold hover:text-gray-200 transition-all duration-200 hover:scale-105">Performance</a>
            <a href="https://fund.kth.cash" class="text-white font-semibold hover:text-gray-200 transition-all duration-200 hover:scale-105">Funding</a>

            <a href="#download" class="nav-start">Get started <span aria-hidden="true">↗</span></a>
            <!-- Dark Mode Toggle Button -->
            <button id="dark-mode-toggle" class="text-white hover:text-gray-200 focus:outline-none transition-all duration-200 hover:scale-110" aria-label="Toggle dark mode">
              <!-- Sun Icon (shown in dark mode) -->
              <svg id="sun-icon" class="h-6 w-6 hidden" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              <!-- Moon Icon (shown in light mode) -->
              <svg id="moon-icon" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            </button>
          </div>

          <!-- Mobile menu button and dark mode toggle -->
          <div class="lg:hidden flex items-center space-x-4">
            <!-- Dark Mode Toggle (Mobile) -->
            <button id="dark-mode-toggle-mobile" class="text-white hover:text-gray-200 focus:outline-none transition-all duration-200" aria-label="Toggle dark mode">
              <svg id="sun-icon-mobile" class="h-6 w-6 hidden" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              <svg id="moon-icon-mobile" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            </button>

            <!-- Hamburger Menu Button -->
            <div>
            <button id="mobile-menu-button" type="button" class="text-white hover:text-gray-200 focus:outline-none" aria-label="Toggle menu">
              <svg id="menu-icon-open" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <svg id="menu-icon-close" class="h-6 w-6 hidden" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>

    </nav>

    <!-- Mobile Menu Overlay (Fullscreen) -->
    <div id="mobile-menu-overlay" class="fixed inset-0 z-[60] hidden lg:hidden">
      <!-- Backdrop -->
      <div id="mobile-menu-backdrop" class="absolute inset-0 bg-black/50 backdrop-blur-sm opacity-0 transition-opacity duration-300"></div>

      <!-- Menu Panel -->
      <div id="mobile-menu-panel" class="absolute top-0 right-0 h-full w-72 overflow-y-auto bg-white dark:bg-gray-900 shadow-2xl transform translate-x-full transition-transform duration-300">
        <!-- Header with close button -->
        <div class="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <span class="text-lg font-bold text-gray-900 dark:text-white">Menu</span>
          <button id="mobile-menu-close" aria-label="Close menu" class="p-2 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Navigation Links -->
        <nav class="p-4 space-y-1">
          <a href="#download" class="mobile-menu-link flex items-center px-4 py-3 text-purple-600 dark:text-purple-300 font-semibold rounded-xl">Get started</a>
          <a href="#architecture" class="mobile-menu-link flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-200 font-semibold rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            Architecture
          </a>
          <a href="#home" class="mobile-menu-link flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-200 font-semibold rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            Home
          </a>
          <a href="#wasm-demo" class="mobile-menu-link flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-200 font-semibold rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            Live Demo
          </a>
          <a href="/webnode/" class="mobile-menu-link flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-200 font-semibold rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">Web Node</a>
          <a href="/ide/" class="mobile-menu-link flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-200 font-semibold rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">Script IDE</a>
          <a href="#performance" class="mobile-menu-link flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-200 font-semibold rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            Performance
          </a>
          <a href="https://fund.kth.cash" class="mobile-menu-link flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-200 font-semibold rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            Funding
          </a>
        </nav>
      </div>
    </div>

    <header class="site-hero" id="home">
      <div class="hero-layout page-width">
        <div class="hero-copy">
          <p class="eyebrow"><span class="status-dot"></span> OPEN SOURCE. BUILT FOR BITCOIN CASH.</p>
          <img class="hero-wordmark" src="./img/logo-white.svg" alt="Knuth" width="280" height="170" />
          <h1>Bitcoin Cash.<br /><span>Build without limits.</span></h1>
          <p class="hero-description">A high-performance full node and development toolkit. One C++ core. Seven languages. From your server to the browser.</p>
          <div class="hero-actions">
            <a class="action-primary" href="#download">Get started <span aria-hidden="true">↗</span></a>
            <a class="action-secondary" href="#wasm-demo"><span class="play-icon" aria-hidden="true">▷</span> Try live demo</a>
          </div>
          <a class="hero-source" href="https://github.com/k-nuth" target="_blank" rel="noopener noreferrer">Explore the code on GitHub <span aria-hidden="true">↗</span></a>
        </div>
        <div class="hero-terminal" aria-label="Example: convert a Bitcoin Cash address with Knuth">
          <div class="terminal-top"><span class="terminal-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>address.js</span><span class="terminal-language">JavaScript / WASM</span></div>
          <div class="terminal-code"><div class="code-gutter" aria-hidden="true">01<br />02<br />03<br />04<br />05<br />06<br />07<br />08</div><pre><code><span class="code-comment">// Bitcoin Cash, in your browser.</span>
<span class="code-keyword">const</span> address = PaymentAddress
  .fromString(
    <span class="code-string">"bitcoincash:qpm2qsznhks23z7629mms6s4cwef74vcwvy22gdx6a"</span>
  );

console.log(address.encodedLegacy());
console.log(address.encodedCashTokens());</code></pre></div>
          <div class="terminal-result"><p class="code-comment">↳ OUTPUT</p><p>1BpEi6DfDAUFd7GtittLSdBeYJvcoaVggu</p><p class="result-note"><span class="status-dot"></span> Same C++ core. Running in WebAssembly.</p></div>
          <div class="terminal-footer"><span>Native code. Browser possibilities.</span><a href="#wasm-demo">Run it yourself <span aria-hidden="true">→</span></a></div>
        </div>
      </div>
      <div class="hero-meta page-width"><span>ONE CORE. EVERY ENVIRONMENT.</span><div><span>C++23</span><span>C</span><span>JavaScript</span><span>TypeScript</span><span>Python</span><span>C#</span><span>WebAssembly</span><span class="language-planned">Rust <small>PLANNED</small></span></div></div>
    </header>




    <!-- Wallet product announcement retained but hidden; product is not planned. -->
    <section id="wallet-announcement" hidden class="relative py-16 bg-gradient-to-br from-purple-50 via-white to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300 overflow-hidden">
      <!-- Decorative elements -->
      <div class="absolute top-0 left-0 w-72 h-72 bg-purple-200 dark:bg-purple-900/30 rounded-full blur-3xl opacity-50 -translate-x-1/2 -translate-y-1/2"></div>
      <div class="absolute bottom-0 right-0 w-72 h-72 bg-pink-200 dark:bg-pink-900/30 rounded-full blur-3xl opacity-50 translate-x-1/2 translate-y-1/2"></div>

      <div class="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <!-- Icon -->
          <div class="flex-shrink-0">
            <div class="w-24 h-24 md:w-32 md:h-32 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 flex items-center justify-center">
              <svg class="w-12 h-12 md:w-16 md:h-16 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21 12a2.25 2.25 0 00-2.25-2.25H15a3 3 0 11-6 0H5.25A2.25 2.25 0 003 12m18 0v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 9m18 0V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v3" />
              </svg>
            </div>
          </div>

          <!-- Content -->
          <div class="flex-1 text-center md:text-left">
            <span class="inline-block px-3 py-1 text-xs font-bold text-purple-700 dark:text-purple-300 bg-purple-100 dark:bg-purple-900/50 rounded-full uppercase tracking-wider mb-4">Coming 2026</span>
            <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              <span class="bg-gradient-to-r from-primary via-purple-600 to-pink-600 dark:from-purple-400 dark:via-pink-400 dark:to-purple-400 bg-clip-text text-transparent"># The Best BCH Wallet</span>
            </h2>
            <p class="text-lg text-gray-600 dark:text-gray-300 mb-6 max-w-xl">
              A new wallet experience powered by Knuth's battle-tested C++ core. Fast transactions, modern interface, and rock-solid security.
            </p>
            <div class="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-gray-500 dark:text-gray-400">
              <span class="flex items-center gap-1.5">
                <svg class="w-4 h-4 text-purple-500" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>
                Web & Mobile
              </span>
              <span class="flex items-center gap-1.5">
                <svg class="w-4 h-4 text-purple-500" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>
                WebAssembly Powered
              </span>
              <span class="flex items-center gap-1.5">
                <svg class="w-4 h-4 text-purple-500" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>
                CashTokens Ready
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <main id="main-content" class="bg-white dark:bg-gray-900">

    <section id="wasm-demo" class="relative py-12 bg-white dark:bg-gray-900 transition-colors duration-300 overflow-hidden">
      <!-- Decorative background -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-0 left-1/3 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
        <div class="absolute bottom-0 right-1/3 w-96 h-96 bg-pink-500 rounded-full blur-3xl"></div>
      </div>

      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <div class="text-center mb-16">
          <div class="inline-flex items-center gap-2 bg-purple-500/10 dark:bg-purple-500/30 px-4 py-2 rounded-full mb-6 animate-fade-in">
            <svg class="w-5 h-5 text-purple-600 dark:text-purple-400" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clip-rule="evenodd" />
            </svg>
            <span class="text-sm font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wider">Live Demo</span>
          </div>
          <h2 class="text-4xl lg:text-5xl font-black text-gray-900 dark:text-white mb-4">
            <span class="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 dark:from-purple-400 dark:via-pink-400 dark:to-red-400 bg-clip-text text-transparent">Less explaining. More running.</span>
          </h2>
          <p class="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Real Knuth code, running in your browser. Pick an example, edit it, and see what happens.
          </p>
          <p id="wasm-runtime-version" role="status" class="mt-3 text-sm font-mono text-purple-700 dark:text-purple-300">Loading JS-WASM 4.5.0…</p>
        </div>

        <!-- Example Selector -->
        <div class="mb-8">
          <h3 class="text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">Choose an example:</h3>
          <div class="flex flex-wrap gap-2">
            <button onclick="loadExample('address-converter', this)" class="example-btn active bg-purple-600 text-white shadow-md px-4 py-2 rounded-lg font-semibold text-sm hover:bg-purple-500 transition-all">Address Converter</button>
            <button onclick="loadExample('address-validator', this)" class="example-btn bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg font-semibold text-sm hover:bg-purple-500 transition-all">Address Validator</button>
            <button onclick="loadExample('wallet-generator', this)" class="example-btn bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg font-semibold text-sm hover:bg-purple-500 transition-all">HD Wallet</button>
            <button onclick="loadExample('sha256-hash', this)" class="example-btn bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg font-semibold text-sm hover:bg-purple-500 transition-all">SHA256 Hash</button>
            <button onclick="loadExample('transaction-inspector', this)" class="example-btn bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg font-semibold text-sm hover:bg-purple-500 transition-all">Transaction Inspector</button>
            <button onclick="loadExample('script-assembly', this)" class="example-btn bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg font-semibold text-sm hover:bg-purple-500 transition-all">Script Assembly</button>
            <button onclick="loadExample('script-execution', this)" class="example-btn bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg font-semibold text-sm hover:bg-purple-500 transition-all">Script Execution</button>
            <button onclick="loadExample('script-debugger', this)" class="example-btn bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg font-semibold text-sm hover:bg-purple-500 transition-all">Script Debugger</button>
            <button onclick="loadExample('cashtokens-data', this)" class="example-btn bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg font-semibold text-sm hover:bg-purple-500 transition-all">CashTokens Data</button>
            <button onclick="loadExample('libconfig', this)" class="example-btn bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg font-semibold text-sm hover:bg-purple-500 transition-all">Library Config</button>
          </div>
        </div>

        <!-- Demo Content -->
        <div class="grid lg:grid-cols-2 gap-8">
          <!-- Code Example -->
          <div class="bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 border-2 border-gray-200 dark:border-gray-700 shadow-xl">
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <svg class="w-5 h-5 text-purple-600 dark:text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clip-rule="evenodd"/>
                </svg>
                <span id="example-title">Address Converter</span>
              </h3>
              <button id="run-example-btn" disabled class="disabled:opacity-50 disabled:cursor-wait px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg transition-all duration-300 hover:scale-105 shadow-lg text-sm">
                ▶ Run
              </button>
            </div>
            <div id="demo-code-wrapper" class="rounded-xl overflow-hidden border-2 border-gray-700"></div>
          </div>

          <!-- Output Window -->
          <div class="bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 border-2 border-gray-200 dark:border-gray-700 shadow-xl">
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <svg class="w-5 h-5 text-purple-600 dark:text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M2 5a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm3.293 1.293a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 01-1.414-1.414L7.586 10 5.293 7.707a1 1 0 010-1.414zM11 12a1 1 0 100 2h3a1 1 0 100-2h-3z" clip-rule="evenodd"/>
                </svg>
                Output
              </h3>
              <button id="clear-output-btn" class="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg transition-all duration-300 hover:scale-105 shadow-lg text-sm">
                Clear
              </button>
            </div>
            <div id="demo-output" role="log" aria-live="polite" aria-label="Demo output" class="matrix-container bg-gray-900 dark:bg-black rounded-xl p-4 font-mono text-sm h-[450px] overflow-y-auto text-gray-300">
              <div class="matrix-content">
                <div class="text-gray-500 italic">// Output will appear here...</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Loading Indicator -->
        <!-- Loading indicator (floating, non-modal) -->
        <div id="wasm-loader" class="fixed bottom-8 right-8 z-50 animate-fade-in">
          <div class="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-2xl border-2 border-purple-500/50 dark:border-purple-400/50">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 border-3 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
              <div>
                <p class="text-gray-900 dark:text-white font-semibold text-sm">Loading WASM...</p>
                <p class="text-xs text-gray-600 dark:text-gray-400">Please wait</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="performance" class="sync-section" aria-labelledby="sync-title">
      <div class="page-width sync-layout">
        <div class="sync-story">
          <p class="eyebrow">FULL MAINNET SYNC</p>
          <h2 id="sync-title">Full history.<br /><span>Under one hour.</span></h2>
          <p>Knuth syncs Bitcoin Cash mainnet from genesis to tip by downloading and processing the complete block history. No fast sync or UTXO commitments.</p>
          <p class="sync-conditions">On a home computer with a fast <strong>1 Gbps internet connection.</strong></p>
        </div>
        <div class="sync-engine">
          <div class="sync-metric"><strong>&lt; 1 <span>hour</span></strong><span>GENESIS → MAINNET TIP</span></div>
          <div class="sync-engine-description">
            <h3>Powered by UTXO-Z.</h3>
            <p>Knuth integrates UTXO-Z, a purpose-built database for Bitcoin Cash's unspent transaction outputs. Its cache-efficient storage and optimized UTXO lookups help remove a key bottleneck in block processing.</p>
            <a href="https://github.com/utxo-z/utxo-z" target="_blank" rel="noopener noreferrer">Explore UTXO-Z <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
    </section>

    <!-- Info Section -->
    <section id="info" class="relative py-12 bg-gradient-to-br from-white via-gray-50/50 to-purple-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 transition-colors duration-300">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <div class="text-center mb-16 animate-fade-in">
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            <span class="bg-gradient-to-r from-primary via-purple-600 to-pink-600 dark:from-purple-400 dark:via-pink-400 dark:to-purple-400 bg-clip-text text-transparent">Built for the people building Bitcoin Cash.</span>
          </h2>
          <p class="text-xl lg:text-2xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto">
            From mining infrastructure to your first application, Knuth gives you direct access to Bitcoin Cash. Choose the tools that fit your work.
          </p>
        </div>

        <!-- Cards Grid -->
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <!-- Card 1 -->
          <div class="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
            <div class="flex items-start space-x-4">
              <div class="flex-shrink-0">
                <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center shadow-lg">
                  <svg class="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M6.672 1.911a1 1 0 10-1.932.518l.259.966a1 1 0 001.932-.518l-.26-.966zM2.429 4.74a1 1 0 10-.517 1.932l.966.259a1 1 0 00.517-1.932l-.966-.26zm8.814-.569a1 1 0 00-1.415-1.414l-.707.707a1 1 0 101.415 1.415l.707-.708zm-7.071 7.072l.707-.707A1 1 0 003.465 9.12l-.708.707a1 1 0 001.415 1.415zm3.2-5.171a1 1 0 00-1.3 1.3l4 10a1 1 0 001.823.075l1.38-2.759 3.018 3.02a1 1 0 001.414-1.415l-3.019-3.02 2.76-1.379a1 1 0 00-.076-1.822l-10-4z" clip-rule="evenodd" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-2">Miners & Pools</h3>
                <p class="text-gray-600 dark:text-gray-400 text-sm">Running competitive operations at scale</p>
              </div>
            </div>
          </div>

          <!-- Card 2 -->
          <div class="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700" style="animation-delay: 0.1s;">
            <div class="flex items-start space-x-4">
              <div class="flex-shrink-0">
                <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center shadow-lg">
                  <svg class="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clip-rule="evenodd" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-2">Exchanges</h3>
                <p class="text-gray-600 dark:text-gray-400 text-sm">Dependable full indexation & high throughput</p>
              </div>
            </div>
          </div>

          <!-- Card 3 -->
          <div class="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700" style="animation-delay: 0.2s;">
            <div class="flex items-start space-x-4">
              <div class="flex-shrink-0">
                <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center shadow-lg">
                  <svg class="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-2">Enterprises</h3>
                <p class="text-gray-600 dark:text-gray-400 text-sm">Building production-grade applications</p>
              </div>
            </div>
          </div>

          <!-- Card 4 -->
          <div class="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700" style="animation-delay: 0.3s;">
            <div class="flex items-start space-x-4">
              <div class="flex-shrink-0">
                <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center shadow-lg">
                  <svg class="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clip-rule="evenodd" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-2">Developers</h3>
                <p class="text-gray-600 dark:text-gray-400 text-sm">Taking projects to the next level</p>
              </div>
            </div>
          </div>

          <!-- Card 5 -->
          <div class="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700" style="animation-delay: 0.4s;">
            <div class="flex items-start space-x-4">
              <div class="flex-shrink-0">
                <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center shadow-lg">
                  <svg class="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zm5.99 7.176A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-2">Researchers</h3>
                <p class="text-gray-600 dark:text-gray-400 text-sm">Exploring blockchain innovation</p>
              </div>
            </div>
          </div>

          <!-- Card 6 -->
          <div class="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700" style="animation-delay: 0.5s;">
            <div class="flex items-start space-x-4">
              <div class="flex-shrink-0">
                <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center shadow-lg">
                  <svg class="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clip-rule="evenodd" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-2">Newcomers</h3>
                <p class="text-gray-600 dark:text-gray-400 text-sm">First steps in the blockchain ecosystem</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Architecture Section -->
    <section id="architecture" class="relative py-12 bg-white dark:bg-gray-900 transition-colors duration-300 overflow-hidden">
      <!-- Decorative background -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-1/4 left-0 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
        <div class="absolute bottom-1/4 right-0 w-96 h-96 bg-pink-500 rounded-full blur-3xl"></div>
      </div>

      <div class="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <div class="text-center mb-16">
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            <span class="bg-gradient-to-r from-primary via-purple-600 to-pink-600 dark:from-purple-400 dark:via-pink-400 dark:to-purple-400 bg-clip-text text-transparent">One core. Many ways to build.</span>
          </h2>
          <p class="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            All language bindings share the same high-performance C++23 core. Universal Bitcoin Cash API across all platforms.
          </p>
        </div>

        <!-- Architecture Diagram -->
        <div class="max-w-4xl mx-auto">
          <!-- Layer 1: High-Level Languages -->
          <div class="mb-8 animate-slide-up">
            <div class="text-center mb-4">
              <span class="inline-block bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-bold px-4 py-2 rounded-full">
                High-Level Language Bindings
              </span>
            </div>
            <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <a href="https://github.com/k-nuth/py-api" target="_blank" class="group bg-gradient-to-br from-purple-100 to-pink-50 dark:from-purple-900/30 dark:to-pink-900/30 rounded-xl p-6 border-2 border-purple-200 dark:border-purple-700 hover:scale-105 transition-transform duration-300 hover:shadow-lg">
                <img src="./images/libraries/python.svg" alt="Python" class="w-12 h-12 mx-auto mb-2" />
                <p class="text-sm font-bold text-gray-700 dark:text-gray-300 text-center">Python</p>
              </a>
              <a href="https://github.com/k-nuth/js-api" target="_blank" class="group bg-gradient-to-br from-purple-100 to-pink-50 dark:from-purple-900/30 dark:to-pink-900/30 rounded-xl p-6 border-2 border-purple-200 dark:border-purple-700 hover:scale-105 transition-transform duration-300 hover:shadow-lg">
                <img src="./images/libraries/javascript.svg" alt="JavaScript" class="w-12 h-12 mx-auto mb-2" />
                <p class="text-sm font-bold text-gray-700 dark:text-gray-300 text-center">JavaScript</p>
              </a>
              <a href="https://github.com/k-nuth/js-api" target="_blank" class="group bg-gradient-to-br from-purple-100 to-pink-50 dark:from-purple-900/30 dark:to-pink-900/30 rounded-xl p-6 border-2 border-purple-200 dark:border-purple-700 hover:scale-105 transition-transform duration-300 hover:shadow-lg">
                <img src="./images/libraries/typescript.svg" alt="TypeScript" class="w-12 h-12 mx-auto mb-2" />
                <p class="text-sm font-bold text-gray-700 dark:text-gray-300 text-center">TypeScript</p>
              </a>
              <a href="https://github.com/k-nuth/cs-api" target="_blank" class="group bg-gradient-to-br from-purple-100 to-pink-50 dark:from-purple-900/30 dark:to-pink-900/30 rounded-xl p-6 border-2 border-purple-200 dark:border-purple-700 hover:scale-105 transition-transform duration-300 hover:shadow-lg">
                <img src="./images/libraries/csharp.svg" alt="C#" class="w-12 h-12 mx-auto mb-2" />
                <p class="text-sm font-bold text-gray-700 dark:text-gray-300 text-center">C#</p>
              </a>
              <a href="https://github.com/k-nuth/js-wasm" target="_blank" class="group relative bg-gradient-to-br from-purple-100 to-pink-50 dark:from-purple-900/30 dark:to-pink-900/30 rounded-xl p-6 border-2 border-purple-200 dark:border-purple-700 hover:scale-105 transition-transform duration-300 hover:shadow-lg">
                <div class="absolute -top-2 -right-2 bg-purple-600 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
                  NEW
                </div>
                <img src="./images/libraries/wasm.svg" alt="WebAssembly" class="w-12 h-12 mx-auto mb-2" />
                <p class="text-sm font-bold text-gray-700 dark:text-gray-300 text-center">WASM</p>
              </a>
              <div class="planned-api-card p-6 text-center" aria-label="Rust API, planned">
                <img src="./images/libraries/rust.svg" alt="" class="w-12 h-12 mx-auto mb-2" />
                <p class="text-sm font-bold">Rust</p>
                <span class="planned-api-badge">Planned</span>
              </div>
            </div>
            <p class="api-roadmap">Next up: <strong>Rust API.</strong> We plan to implement a Rust binding for the Knuth C++ core.</p>
          </div>

          <!-- Arrows Down -->
          <div class="flex justify-center mb-6">
            <svg class="w-8 h-8 text-primary dark:text-purple-400" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M16.707 10.293a1 1 0 010 1.414l-6 6a1 1 0 01-1.414 0l-6-6a1 1 0 111.414-1.414L9 14.586V3a1 1 0 012 0v11.586l4.293-4.293a1 1 0 011.414 0z" clip-rule="evenodd" />
            </svg>
          </div>

          <!-- Layer 2: C Language Binding -->
          <div class="mb-6 animate-slide-up" style="animation-delay: 0.1s;">
            <div class="text-center mb-4">
              <span class="inline-block bg-gradient-to-r from-primary to-primary-dark text-white text-sm font-bold px-4 py-2 rounded-full">
                Universal C Bindings
              </span>
            </div>
            <a href="https://github.com/k-nuth/kth/tree/master/src/c-api" target="_blank" class="block bg-gradient-to-br from-primary/10 to-purple-500/10 dark:from-primary/20 dark:to-purple-500/20 rounded-2xl p-8 border-4 border-primary dark:border-purple-500 shadow-2xl hover:scale-105 transition-transform duration-300">
              <div class="flex items-center justify-center gap-4">
                <img src="./images/libraries/c.svg" alt="C" class="w-16 h-16" />
                <div class="text-left">
                  <h3 class="text-2xl font-bold text-gray-900 dark:text-white">C Language Binding</h3>
                  <p class="text-gray-600 dark:text-gray-300">The universal interlingua that connects all programming languages to the C++ core</p>
                </div>
              </div>
            </a>
          </div>

          <!-- Arrows Down -->
          <div class="flex justify-center mb-6">
            <svg class="w-8 h-8 text-primary dark:text-purple-400" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M16.707 10.293a1 1 0 010 1.414l-6 6a1 1 0 01-1.414 0l-6-6a1 1 0 111.414-1.414L9 14.586V3a1 1 0 012 0v11.586l4.293-4.293a1 1 0 011.414 0z" clip-rule="evenodd" />
            </svg>
          </div>

          <!-- Layer 3: C++ Core -->
          <div class="mb-6">
            <div class="text-center mb-4">
              <span class="inline-block bg-gradient-to-r from-primary to-primary-dark text-white text-sm font-bold px-4 py-2 rounded-full">
                High-Performance Core
              </span>
            </div>
            <a href="https://github.com/k-nuth/kth" target="_blank" class="block bg-gradient-to-br from-purple-100 to-pink-50 dark:from-purple-900/30 dark:to-pink-900/30 rounded-2xl p-8 border-4 border-primary dark:border-purple-600 shadow-2xl hover:scale-105 transition-transform duration-300">
              <div class="flex items-center justify-center gap-4">
                <img src="./images/libraries/cpp.svg" alt="C++" class="w-20 h-20" />
                <div class="text-left">
                  <h3 class="text-3xl font-bold text-gray-900 dark:text-white">C++23 Core Implementation</h3>
                  <p class="text-lg text-gray-600 dark:text-gray-300">Optimized for modern CPUs (Haswell+ baseline)</p>
                </div>
              </div>
            </a>
          </div>

          <!-- Info boxes -->
          <div class="architecture-notes grid md:grid-cols-3 gap-4 mt-8">
            <div class="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
              <div class="flex items-start gap-3">
                <svg class="w-6 h-6 text-primary dark:text-purple-400 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/><path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd"/>
                </svg>
                <div>
                  <h4 class="font-bold text-gray-900 dark:text-white mb-1">Libraries</h4>
                  <p class="text-sm text-gray-600 dark:text-gray-300">Use Knuth as a library in your projects. Build custom Bitcoin Cash applications with full blockchain access.</p>
                </div>
              </div>
            </div>
            <div class="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
              <div class="flex items-start gap-3">
                <svg class="w-6 h-6 text-primary dark:text-white flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M2 5a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm3.293 1.293a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 01-1.414-1.414L7.586 10 5.293 7.707a1 1 0 010-1.414zM11 12a1 1 0 100 2h3a1 1 0 100-2h-3z" clip-rule="evenodd"/>
                </svg>
                <div>
                  <h4 class="font-bold text-gray-900 dark:text-white mb-1">Executable Node</h4>
                  <p class="text-sm text-gray-600 dark:text-gray-300">Run the full node executable. High-performance Bitcoin Cash node ready to use out of the box.</p>
                </div>
              </div>
            </div>
            <div class="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-6 border-2 border-purple-200 dark:border-purple-700">
              <div class="flex items-start gap-3">
                <svg class="w-6 h-6 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clip-rule="evenodd"/>
                </svg>
                <div>
                  <h4 class="font-bold text-gray-900 dark:text-white mb-1">Direct Integration</h4>
                  <p class="text-sm text-gray-600 dark:text-gray-300">Unlike JSON-RPC, your application becomes the node. All components run as a single process with native performance—no network overhead.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Getting Started Section -->
    <section id="download" class="relative bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 py-12 transition-colors duration-300 overflow-hidden">
      <!-- Decorative background -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-0 right-1/4 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
        <div class="absolute bottom-0 left-1/4 w-96 h-96 bg-pink-500 rounded-full blur-3xl"></div>
      </div>

      <div class="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-3">
          <div class="inline-flex items-center gap-2 bg-primary/10 dark:bg-primary/30 px-4 py-2 rounded-full mb-6">
            <svg class="w-5 h-5 text-primary dark:text-purple-400" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clip-rule="evenodd" />
            </svg>
            <span class="text-sm font-bold text-primary dark:text-purple-400 uppercase tracking-wider">Quick Start Guide</span>
          </div>
          <h2 class="text-4xl lg:text-5xl font-black text-gray-900 dark:text-white mb-4">
            <span class="bg-gradient-to-r from-primary via-purple-600 to-pink-600 dark:from-purple-400 dark:via-pink-400 dark:to-purple-400 bg-clip-text text-transparent">Your next project starts here.</span>
          </h2>
          <p class="text-xl text-gray-600 dark:text-gray-300">
            Install and use Knuth in your preferred environment.
          </p>
        </div>

        <!-- Libraries -->
        <div id="content-libraries">
          <div class="pt-2">
            <p class="text-center text-gray-600 dark:text-gray-400 mb-4 text-lg">
              Select an option to see installation instructions and usage examples
            </p>

              <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3 mb-6">
                <button onclick="showLibraryA('executable')" class="lib-card-a group bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 border-2 border-transparent hover:border-primary">
                  <svg class="w-10 h-10 mx-auto mb-2 text-primary dark:text-white group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M2 5a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm3.293 1.293a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 01-1.414-1.414L7.586 10 5.293 7.707a1 1 0 010-1.414zM11 12a1 1 0 100 2h3a1 1 0 100-2h-3z" clip-rule="evenodd"/>
                  </svg>
                  <p class="text-sm font-bold text-gray-900 dark:text-white">Executable</p>
                </button>
                <button onclick="showLibraryA('cpp')" class="lib-card-a group bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 border-2 border-transparent hover:border-primary">
                  <img src="./images/libraries/cpp.svg" alt="C++" class="w-10 h-10 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                  <p class="text-sm font-bold text-gray-900 dark:text-white">C++</p>
                </button>
                <button onclick="showLibraryA('c')" class="lib-card-a group bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 border-2 border-transparent hover:border-primary">
                  <img src="./images/libraries/c.svg" alt="C" class="w-10 h-10 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                  <p class="text-sm font-bold text-gray-900 dark:text-white">C</p>
                </button>
                <button onclick="showLibraryA('javascript')" class="lib-card-a group bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 border-2 border-transparent hover:border-primary">
                  <img src="./images/libraries/javascript.svg" alt="JavaScript" class="w-10 h-10 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                  <p class="text-sm font-bold text-gray-900 dark:text-white">JavaScript</p>
                </button>
                <button onclick="showLibraryA('typescript')" class="lib-card-a group bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 border-2 border-transparent hover:border-primary">
                  <img src="./images/libraries/typescript.svg" alt="TypeScript" class="w-10 h-10 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                  <p class="text-sm font-bold text-gray-900 dark:text-white">TypeScript</p>
                </button>
                <button onclick="showLibraryA('python')" class="lib-card-a group bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 border-2 border-transparent hover:border-primary">
                  <img src="./images/libraries/python.svg" alt="Python" class="w-10 h-10 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                  <p class="text-sm font-bold text-gray-900 dark:text-white">Python</p>
                </button>
                <button onclick="showLibraryA('csharp')" class="lib-card-a group bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 border-2 border-transparent hover:border-primary">
                  <img src="./images/libraries/csharp.svg" alt="C#" class="w-10 h-10 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                  <p class="text-sm font-bold text-gray-900 dark:text-white">C#</p>
                </button>
                <button onclick="showLibraryA('wasm')" class="lib-card-a group bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 border-2 border-transparent hover:border-primary relative">
                  <div class="absolute -top-1 -right-1 bg-purple-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">NEW</div>
                  <img src="./images/libraries/wasm.svg" alt="WASM" class="w-10 h-10 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                  <p class="text-sm font-bold text-gray-900 dark:text-white">WASM</p>
                </button>
              </div>

              <div id="content-a-python" class="library-content-a hidden bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-6 border-2 border-purple-200 dark:border-purple-800">
                <h4 class="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <img src="./images/libraries/python.svg" alt="Python" class="w-6 h-6" />
                  <span>Python</span>
                </h4>
                <div class="text-center py-12">
                  <p class="text-2xl font-bold text-gray-600 dark:text-gray-400">Coming Soon</p>
                </div>
              </div>
              <div id="content-a-typescript" class="library-content-a hidden bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-6 border-2 border-purple-200 dark:border-purple-800">
                <h4 class="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <img src="./images/libraries/typescript.svg" alt="TypeScript" class="w-6 h-6" />
                  <span>TypeScript</span>
                </h4>
                <div class="text-center py-12">
                  <p class="text-2xl font-bold text-gray-600 dark:text-gray-400">Coming Soon</p>
                </div>
              </div>

              <div id="content-a-csharp" class="library-content-a hidden bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-6 border-2 border-purple-200 dark:border-purple-800">
                <h4 class="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <img src="./images/libraries/csharp.svg" alt="C#" class="w-6 h-6" />
                  <span>C#</span>
                </h4>
                <div class="text-center py-12">
                  <p class="text-2xl font-bold text-gray-600 dark:text-gray-400">Coming Soon</p>
                </div>
              </div>

              <div id="content-a-cpp" class="library-content-a hidden bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-6 border-2 border-purple-200 dark:border-purple-800">
                <h4 class="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <img src="./images/libraries/cpp.svg" alt="C++" class="w-6 h-6" />
                  <span>C++</span>
                </h4>

                <!-- Prerequisites -->
                <div class="mb-4">
                  <p class="text-base font-semibold text-gray-700 dark:text-gray-300 mb-2">Prerequisites:</p>
                  <ul class="text-base text-gray-600 dark:text-gray-400 list-disc list-inside">
                    <li>Python 3 with pip</li>
                    <li>GCC or compatible C++ compiler with C++23 support</li>
                    <li>CMake</li>
                  </ul>
                </div>

                <!-- Tooling Setup -->
                <div class="mb-4">
                  <p class="text-base font-semibold text-gray-700 dark:text-gray-300 mb-2">Tooling Setup:</p>
                  <div class="relative group">
                    <!-- SNIPPET:cpp-tooling-setup -->
                  </div>
                </div>

                <!-- Project Setup -->
                <div class="mb-4">
                  <p class="text-base font-semibold text-gray-700 dark:text-gray-300 mb-2">Project Setup:</p>
                  <p class="text-base text-gray-600 dark:text-gray-400 mb-2">Create <code class="bg-gray-200 dark:bg-gray-700 px-1 rounded">conanfile.txt</code>:</p>
                  <div class="relative group mb-3">
                    <!-- SNIPPET:cpp-conanfile -->
                  </div>
                  <p class="text-base text-gray-600 dark:text-gray-400 mb-2">Create <code class="bg-gray-200 dark:bg-gray-700 px-1 rounded">CMakeLists.txt</code>:</p>
                  <div class="relative group">
                    <!-- SNIPPET:cpp-cmake -->
                  </div>
                </div>

                <!-- Code Example -->
                <div class="mb-4">
                  <p class="text-base font-semibold text-gray-700 dark:text-gray-300 mb-2">Code (<code class="bg-gray-200 dark:bg-gray-700 px-1 rounded">pizza.cpp</code>):</p>
                  <div class="relative group">
                    <!-- SNIPPET:cpp-pizza -->
                  </div>
                </div>

                <!-- Build -->
                <div class="mb-4">
                  <p class="text-base font-semibold text-gray-700 dark:text-gray-300 mb-2">Build:</p>
                  <div class="relative group">
                    <!-- SNIPPET:cpp-build -->
                  </div>
                </div>

                <!-- Run -->
                <div class="mb-4">
                  <p class="text-base font-semibold text-gray-700 dark:text-gray-300 mb-2">Run:</p>
                  <div class="relative group">
                    <!-- SNIPPET:cpp-run -->
                  </div>
                </div>
              </div>

              <div id="content-a-c" class="library-content-a hidden bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-6 border-2 border-purple-200 dark:border-purple-800">
                <h4 class="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <img src="./images/libraries/c.svg" alt="C" class="w-6 h-6" />
                  <span>C</span>
                </h4>

                <!-- Prerequisites -->
                <div class="mb-4">
                  <p class="text-base font-semibold text-gray-700 dark:text-gray-300 mb-2">Prerequisites:</p>
                  <ul class="text-base text-gray-600 dark:text-gray-400 list-disc list-inside">
                    <li>Python 3 with pip</li>
                    <li>GCC or compatible C compiler with C11 support</li>
                    <li>CMake</li>
                  </ul>
                </div>

                <!-- Tooling Setup -->
                <div class="mb-4">
                  <p class="text-base font-semibold text-gray-700 dark:text-gray-300 mb-2">Tooling Setup:</p>
                  <div class="relative group">
                    <!-- SNIPPET:c-tooling-setup -->
                  </div>
                </div>

                <!-- Project Setup -->
                <div class="mb-4">
                  <p class="text-base font-semibold text-gray-700 dark:text-gray-300 mb-2">Project Setup:</p>
                  <p class="text-base text-gray-600 dark:text-gray-400 mb-2">Create <code class="bg-gray-200 dark:bg-gray-700 px-1 rounded">conanfile.txt</code>:</p>
                  <div class="relative group mb-3">
                    <!-- SNIPPET:c-conanfile -->
                  </div>
                  <p class="text-base text-gray-600 dark:text-gray-400 mb-2">Create <code class="bg-gray-200 dark:bg-gray-700 px-1 rounded">CMakeLists.txt</code>:</p>
                  <div class="relative group">
                    <!-- SNIPPET:c-cmake -->
                  </div>
                </div>

                <!-- Code Example -->
                <div class="mb-4">
                  <p class="text-base font-semibold text-gray-700 dark:text-gray-300 mb-2">Code (<code class="bg-gray-200 dark:bg-gray-700 px-1 rounded">pizza.c</code>):</p>
                  <div class="relative group">
                    <!-- SNIPPET:c-pizza -->
                  </div>
                </div>

                <!-- Build -->
                <div class="mb-4">
                  <p class="text-base font-semibold text-gray-700 dark:text-gray-300 mb-2">Build:</p>
                  <div class="relative group">
                    <!-- SNIPPET:c-build -->
                  </div>
                </div>

                <!-- Run -->
                <div class="mb-4">
                  <p class="text-base font-semibold text-gray-700 dark:text-gray-300 mb-2">Run:</p>
                  <div class="relative group">
                    <!-- SNIPPET:c-run -->
                  </div>
                </div>
              </div>

              <div id="content-a-javascript" class="library-content-a hidden bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-6 border-2 border-purple-200 dark:border-purple-800">
                <h4 class="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <img src="./images/libraries/javascript.svg" alt="JavaScript" class="w-6 h-6" />
                  <span>JavaScript</span>
                </h4>
                <div class="text-center py-12">
                  <p class="text-2xl font-bold text-gray-600 dark:text-gray-400">Coming Soon</p>
                </div>
              </div>

              <div id="content-a-wasm" class="library-content-a hidden bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-6 border-2 border-purple-200 dark:border-purple-800">
                <h4 class="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                  <img src="./images/libraries/wasm.svg" alt="WASM" class="w-6 h-6" />
                  <span>WebAssembly</span>
                </h4>

                <div class="mb-6">
                  <p class="text-base font-semibold text-gray-700 dark:text-gray-300 mb-2">JS-WASM 4.5.0 · KTH 1.11.0</p>
                  <p class="text-base text-gray-600 dark:text-gray-400 mb-3">Use the same Bitcoin Cash API in a modern browser or Node.js 22 and later.</p>
                  <pre class="bg-gray-900 text-gray-100 p-4 rounded-xl overflow-x-auto"><code>npm install @knuth/js-wasm@4.5.0</code></pre>
                  <p class="mt-3 text-sm text-gray-600 dark:text-gray-400">The package includes JavaScript, the matching WASM binary and TypeScript declarations. Initialize it with loadLib() before calling the API.</p>
                  <p class="mt-3"><a href="https://github.com/k-nuth/js-wasm#quick-start" target="_blank" rel="noopener noreferrer" class="text-purple-700 dark:text-purple-300 underline">Installation and initialization examples ↗</a></p>
                </div>

                <!-- Link to Try it in Your Browser -->
                <div class="text-center py-8">
                  <p class="text-lg text-gray-700 dark:text-gray-300 mb-4">Try our interactive WebAssembly examples in your browser!</p>
                  <a href="#wasm-demo" class="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105">
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clip-rule="evenodd" />
                    </svg>
                    <span>Try it in Your Browser</span>
                  </a>
                </div>
              </div>

              <div id="content-a-executable" class="library-content-a bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-6 border-2 border-purple-200 dark:border-purple-800">
                <h4 class="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                  <svg class="w-6 h-6 text-primary dark:text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M2 5a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm3.293 1.293a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 01-1.414-1.414L7.586 10 5.293 7.707a1 1 0 010-1.414zM11 12a1 1 0 100 2h3a1 1 0 100-2h-3z" clip-rule="evenodd"/>
                  </svg>
                  <span>Executable Node</span>
                </h4>

                <!-- Prerequisites -->
                <div class="mb-6">
                  <p class="text-base font-semibold text-gray-700 dark:text-gray-300 mb-2">Prerequisites:</p>
                  <ul class="text-base text-gray-600 dark:text-gray-400 list-disc list-inside">
                    <li>Python 3 with pip</li>
                    <li>GCC or compatible C++ compiler with C++23 support</li>
                    <li>CMake</li>
                  </ul>
                </div>

                <!-- Step 1: Setup -->
                <div class="mb-8">
                  <h5 class="text-md font-bold text-gray-900 dark:text-white mb-4 font-mono flex items-center gap-2">
                    <span class="text-primary dark:text-purple-400">1.</span>
                    Install and configure the Knuth build helper
                  </h5>

                                      <div class="relative group">
                    <!-- SNIPPET:executable-tooling-setup -->
                  </div>
                </div>

                <!-- Step 2: Install -->
                <div class="mb-8">
                  <h5 class="text-md font-bold text-gray-900 dark:text-white mb-4 font-mono flex items-center gap-2">
                    <span class="text-primary dark:text-purple-400">2.</span>
                    Install the node executable
                  </h5>

                                      <div class="relative group">
                    <!-- SNIPPET:executable-install -->
                  </div>
                </div>

                <!-- Step 3: Run -->
                <div>
                  <h5 class="text-md font-bold text-gray-900 dark:text-white mb-4 font-mono flex items-center gap-2">
                    <span class="text-primary dark:text-purple-400">3.</span>
                    Run the node
                  </h5>

                                      <div class="relative group">
                    <!-- SNIPPET:executable-run -->
                  </div>
                </div>
              </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section id="features-info" class="relative bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 py-12 transition-colors duration-300 overflow-hidden">
      <!-- Decorative background -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-1/3 left-1/4 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
        <div class="absolute bottom-1/3 right-1/4 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
      </div>

      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <div class="text-center mb-16">
          <div class="inline-flex items-center gap-2 bg-purple-500/10 dark:bg-purple-500/30 px-4 py-2 rounded-full mb-6 animate-fade-in">
            <svg class="w-5 h-5 text-purple-600 dark:text-purple-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/>
              <path fill-rule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clip-rule="evenodd"/>
            </svg>
            <span class="text-sm font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wider">Technical Excellence</span>
          </div>
          <h2 class="text-4xl lg:text-5xl font-black text-gray-900 dark:text-white mb-4">
            <span class="bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 dark:from-purple-400 dark:via-pink-400 dark:to-purple-400 bg-clip-text text-transparent">Built for serious work.</span>
          </h2>
          <p class="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Modular libraries, modern tooling, and direct blockchain access. The foundations for your next Bitcoin Cash application.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <!-- Feature: Wallet Capabilities -->
          <div class="relative bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 col-span-1 md:col-span-2 lg:col-span-3" hidden id="wallet-feature">
            <div class="absolute -top-3 -right-3 bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
              COMING SOON
            </div>
            <div class="flex items-start gap-4 mb-4">
              <div class="flex-shrink-0">
                <div class="w-12 h-12 rounded-xl bg-purple-600 flex items-center justify-center shadow-lg">
                  <svg class="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z"/>
                    <path fill-rule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clip-rule="evenodd"/>
                  </svg>
                </div>
              </div>
              <div class="flex-1">
                <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">Wallet Capabilities</h3>
              </div>
            </div>
            <p class="text-gray-600 dark:text-gray-300 leading-relaxed text-sm max-w-4xl mb-4">
              Knuth libraries now include an <strong>evolved Wallet API</strong> for building production-grade wallet applications. Our <strong>WebAssembly binding</strong> enables cutting-edge web and mobile wallets with modern UI/UX — powered by the same battle-tested, high-performance C++ core.
            </p>
            <div class="flex flex-wrap gap-2">
              <span class="text-xs bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 px-3 py-1 rounded-full font-semibold">Web Wallets</span>
              <span class="text-xs bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 px-3 py-1 rounded-full font-semibold">Mobile Wallets</span>
              <span class="text-xs bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 px-3 py-1 rounded-full font-semibold">WebAssembly Powered</span>
              <span class="text-xs bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 px-3 py-1 rounded-full font-semibold">Battle-Tested C++ Core</span>
            </div>
          </div>

          <!-- Feature 1 -->
          <div class="group bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg dark:shadow-2xl dark:shadow-purple-500/20 hover:shadow-2xl dark:hover:shadow-purple-400/30 transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-purple-500 dark:hover:border-purple-400 animate-scale-in">
            <div class="flex items-start gap-4 mb-4">
              <div class="flex-shrink-0">
                <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <svg class="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 12v3c0 1.657 3.134 3 7 3s7-1.343 7-3v-3c0 1.657-3.134 3-7 3s-7-1.343-7-3z"/>
                    <path d="M3 7v3c0 1.657 3.134 3 7 3s7-1.343 7-3V7c0 1.657-3.134 3-7 3S3 8.657 3 7z"/>
                    <path d="M17 5c0 1.657-3.134 3-7 3S3 6.657 3 5s3.134-3 7-3 7 1.343 7 3z"/>
                  </svg>
                </div>
              </div>
              <div class="flex-1">
                <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">Development Platform</h3>
              </div>
            </div>
            <p class="text-gray-600 dark:text-gray-300 leading-relaxed text-sm">
              Full node implementation plus development platform. Modern <strong>C++23</strong> core with libraries in multiple languages for building custom Bitcoin Cash applications.
            </p>
          </div>

          <!-- Feature 2 -->
          <div class="group bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg dark:shadow-2xl dark:shadow-purple-500/20 hover:shadow-2xl dark:hover:shadow-purple-400/30 transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-purple-500 dark:hover:border-purple-400 animate-scale-in" style="animation-delay: 0.1s;">
            <div class="flex items-start gap-4 mb-4">
              <div class="flex-shrink-0">
                <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <svg class="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M3 5a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2h-2.22l.123.489.804.804A1 1 0 0113 18H7a1 1 0 01-.707-1.707l.804-.804L7.22 15H5a2 2 0 01-2-2V5zm5.771 7H5V5h10v7H8.771z" clip-rule="evenodd"/>
                  </svg>
                </div>
              </div>
              <div class="flex-1">
                <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">Cross-Platform</h3>
              </div>
            </div>
            <p class="text-gray-600 dark:text-gray-300 leading-relaxed text-sm">
              Works on any 64-bit architecture. Compile natively on Linux, Windows, macOS, FreeBSD, and more with zero friction. Run in the browser with <strong>WebAssembly</strong>.
            </p>
          </div>

          <!-- Feature 3 -->
          <div class="group bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg dark:shadow-2xl dark:shadow-pink-500/20 hover:shadow-2xl dark:hover:shadow-pink-400/30 transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-pink-500 dark:hover:border-pink-400 animate-scale-in" style="animation-delay: 0.2s;">
            <div class="flex items-start gap-4 mb-4">
              <div class="flex-shrink-0">
                <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <svg class="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clip-rule="evenodd"/>
                  </svg>
                </div>
              </div>
              <div class="flex-1">
                <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors">Optimized Build System</h3>
              </div>
            </div>
            <p class="text-gray-600 dark:text-gray-300 leading-relaxed text-sm">
              Auto-detects CPU microarchitecture and creates optimized binaries. Pre-compiled binaries compatible with <strong>Intel Haswell+</strong> architecture for maximum performance.
            </p>
          </div>

          <!-- Feature 4 -->
          <div class="group bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg dark:shadow-2xl dark:shadow-purple-500/20 hover:shadow-2xl dark:hover:shadow-purple-400/30 transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-purple-500 dark:hover:border-purple-400 animate-scale-in" style="animation-delay: 0.3s;">
            <div class="flex items-start gap-4 mb-4">
              <div class="flex-shrink-0">
                <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <svg class="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 12v3c0 1.657 3.134 3 7 3s7-1.343 7-3v-3c0 1.657-3.134 3-7 3s-7-1.343-7-3z"/>
                    <path d="M3 7v3c0 1.657 3.134 3 7 3s7-1.343 7-3V7c0 1.657-3.134 3-7 3S3 8.657 3 7z"/>
                    <path d="M17 5c0 1.657-3.134 3-7 3S3 6.657 3 5s3.134-3 7-3 7 1.343 7 3z"/>
                  </svg>
                </div>
              </div>
              <div class="flex-1">
                <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">Database Modes</h3>
              </div>
            </div>
            <p class="text-gray-600 dark:text-gray-300 leading-relaxed text-sm">
              UTXO-Z powers the UTXO set. Choose <strong>normal</strong>, <strong>pruned</strong>, or <strong>full-indexed</strong> storage for your use case.
            </p>
          </div>

          <!-- Feature 5 -->
          <div class="group bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg dark:shadow-2xl dark:shadow-pink-500/20 hover:shadow-2xl dark:hover:shadow-pink-400/30 transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-pink-500 dark:hover:border-pink-400 animate-scale-in" style="animation-delay: 0.4s;">
            <div class="flex items-start gap-4 mb-4">
              <div class="flex-shrink-0">
                <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <svg class="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd"/>
                  </svg>
                </div>
              </div>
              <div class="flex-1">
                <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors">Bitcoin Cash Since 2017</h3>
              </div>
            </div>
            <p class="text-gray-600 dark:text-gray-300 leading-relaxed text-sm">
              One of the first implementations supporting BCH from day one. Continuously updated with every protocol upgrade: <strong>Schnorr signatures</strong>, <strong>CashTokens</strong>, <strong>ABLA</strong>, and more.
            </p>
          </div>

          <!-- Feature 6 -->
          <div class="group bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg dark:shadow-2xl dark:shadow-pink-500/20 hover:shadow-2xl dark:hover:shadow-pink-400/30 transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-pink-500 dark:hover:border-pink-400 animate-scale-in" style="animation-delay: 0.5s;">
            <div class="flex items-start gap-4 mb-4">
              <div class="flex-shrink-0">
                <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <svg class="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                  </svg>
                </div>
              </div>
              <div class="flex-1">
                <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors">Industry Standards</h3>
              </div>
            </div>
            <p class="text-gray-600 dark:text-gray-300 leading-relaxed text-sm">
              Built with Abseil, Boost, GMP, ICU. Toolchain: GCC, Clang, MSVC, CMake, Conan, clang-tidy, clang-format.
            </p>
          </div>

          <!-- Feature 7 -->
          <div class="group bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg dark:shadow-2xl dark:shadow-purple-500/20 hover:shadow-2xl dark:hover:shadow-purple-400/30 transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-purple-500 dark:hover:border-purple-400 animate-scale-in" style="animation-delay: 0.6s;">
            <div class="flex items-start gap-4 mb-4">
              <div class="flex-shrink-0">
                <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <svg class="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z"/>
                  </svg>
                </div>
              </div>
              <div class="flex-1">
                <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">Modular Architecture</h3>
              </div>
            </div>
            <p class="text-gray-600 dark:text-gray-300 leading-relaxed text-sm">
              Completely modular design. Each module is an independent library following single-responsibility principle. Use them together or separately. Protocol changes can be introduced faster and more efficiently.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Interactive WASM Demo Section -->

    <!-- Contact Section -->
    <section id="contact" class="relative bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-900 py-12 transition-colors duration-300 overflow-hidden">
      <!-- Decorative background -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-1/2 left-1/4 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
        <div class="absolute bottom-1/2 right-1/4 w-96 h-96 bg-pink-500 rounded-full blur-3xl"></div>
      </div>

      <div class="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <div class="text-center mb-16">
          <div class="inline-flex items-center gap-2 bg-purple-500/10 dark:bg-purple-500/30 px-4 py-2 rounded-full mb-6 animate-fade-in">
            <svg class="w-5 h-5 text-purple-600 dark:text-purple-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
            </svg>
            <span class="text-sm font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wider">Let's Connect</span>
          </div>
          <h2 class="text-4xl lg:text-5xl font-black text-gray-900 dark:text-white mb-4">
            <span class="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 dark:from-purple-400 dark:via-pink-400 dark:to-red-400 bg-clip-text text-transparent">Build with the community.</span>
          </h2>
          <p class="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Join our community, follow our updates, or reach out directly. We're always happy to connect!
          </p>
        </div>

        <!-- Contact Cards Grid -->
        <div class="contact-links flex flex-wrap justify-center gap-8">
          <!-- GitHub -->
          <a target="_blank" href="https://github.com/k-nuth" class="group flex flex-col items-center">
            <div class="w-16 h-16 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-200 dark:border-gray-700">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72" class="w-8 h-8" aria-hidden="true" focusable="false"><path d="M35.99774,1.86428A35.00333,35.00333,0,0,0,24.93688,70.07554c1.75006.321,2.38883-.75954,2.38883-1.68709,0-.83087-.0303-3.03192-.04727-5.95274C17.54263,64.5508,15.48835,57.744,15.48835,57.744c-1.5915-4.04327-3.886-5.11973-3.886-5.11973-3.17781-2.1716.24043-2.12756.24043-2.12756,3.51235.24752,5.361,3.60689,5.361,3.60689,3.12215,5.34855,8.1916,3.80412,10.18595,2.90815a7.4783,7.4783,0,0,1,2.22209-4.679c-7.772-.8833-15.94251-3.886-15.94251-17.29808A13.52878,13.52878,0,0,1,17.2719,25.6428a12.58868,12.58868,0,0,1,.34314-9.26269s2.93866-.94109,9.62472,3.588a33.17461,33.17461,0,0,1,17.52455,0c6.682-4.52907,9.61527-3.588,9.61527-3.588a12.57119,12.57119,0,0,1,.34829,9.26269,13.5058,13.5058,0,0,1,3.59764,9.39182c0,13.44561-8.18322,16.40425-15.98033,17.27079,1.25673,1.08054,2.37615,3.21669,2.37615,6.48151,0,4.679-.043,8.45395-.043,9.60153,0,.93593.63041,2.02485,2.40667,1.683A35.00521,35.00521,0,0,0,35.99774,1.86428Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" /></svg>
            </div>
            <span class="mt-3 text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">GitHub</span>
          </a>

          <!-- X (Twitter) -->
          <a target="_blank" rel="nofollow" href="https://twitter.com/KnuthNode" class="group flex flex-col items-center">
            <div class="w-16 h-16 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-200 dark:border-gray-700">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="w-8 h-8" aria-hidden="true" focusable="false"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" fill="currentColor" />
</svg>
            </div>
            <span class="mt-3 text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">X (Twitter)</span>
          </a>

          <!-- Telegram -->
          <a target="_blank" href="https://t.me/knuth_cash" class="group flex flex-col items-center">
            <div class="w-16 h-16 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-200 dark:border-gray-700">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72" class="w-8 h-8" aria-hidden="true" focusable="false"><path d="M66.27387,7.03237,4.26808,30.94152C.03569,32.63934.0609,35.00068,3.49671,36.05262l15.9098,4.96609.00229.00072L56.24694,17.77866c1.7391-1.05463,3.33552-.48817,2.02555.67482L28.42443,45.38888l-.00046.00039-.00013.00164,7.27,5.37119,2.58516,1.91L54.36463,64.55628c2.96054,1.63344,5.09659.78748,5.83418-2.74812L70.7584,12.04744C71.83932,7.71309,69.1062,5.74657,66.27387,7.03237Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" /><path d="M28.42292,45.39022l.001-.00095,0-.00066.00043.00027,29.84806-26.9354c1.31-1.163-.28645-1.72945-2.02555-.67482L19.4088,41.01943l-.00229-.00072,5.47171,18.00755c.71935,1.98583.36476,2.77332,2.4504,2.77332l1.09522-16.40867Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" /><polygon points="28.424 45.389 28.424 45.389 28.424 45.389 28.424 45.389" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" /><path d="M35.69388,50.7621l-7.27-5.37119L27.32862,61.79958a4.12444,4.12444,0,0,0,3.21857-1.60928L38.279,52.67205Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" /><polygon points="28.423 45.39 28.424 45.391 28.424 45.389 28.423 45.39" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" /><polygon points="28.423 45.39 28.424 45.391 28.424 45.389 28.423 45.39" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" /></svg>
            </div>
            <span class="mt-3 text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">Telegram</span>
          </a>

          <!-- Email -->
          <a target="_blank" href="mailto:info@kth.cash" class="group flex flex-col items-center">
            <div class="w-16 h-16 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-200 dark:border-gray-700">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72" class="w-8 h-8" aria-hidden="true" focusable="false"><rect x="1" y="15" width="70" height="42" rx="3.24681" transform="translate(72 72) rotate(180)" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" /><path d="M40.99945,39.8429l29.37378-23.499A3.23457,3.23457,0,0,0,67.75317,15H4.24683a3.23457,3.23457,0,0,0-2.62006,1.34387l29.37378,23.499A8.003,8.003,0,0,0,40.99945,39.8429Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" /></svg>
            </div>
            <span class="mt-3 text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">Email</span>
          </a>
        </div>

        <!-- Additional Info -->
        <div class="mt-16 text-center">
          <p class="text-gray-600 dark:text-gray-400">
            Open source, community-driven, and committed to Bitcoin Cash.
          </p>
        </div>
      </div>
    </section>

    <!-- Back to Top Button -->
    <a id="back2Top" aria-label="Back to top" href="#" class="fixed bottom-12 right-6 w-12 h-12 bg-primary hover:bg-primary-dark text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 opacity-0 pointer-events-none">
      <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
      </svg>
    </a>

    </main>
    <!-- End Main Content Wrapper -->

    <!-- Footer -->
    <footer class="bg-gray-900 text-white py-6 text-center">
      <small>
        Copyright © 2016-<span id="current-year"></span>, Knuth
      </small>
    </footer>

    <!-- Knuth WASM Library -->
    <script type="text/javascript" src="./kth.js?v=4.5.0"></script>
    <script src="./js/wasm-examples.js?v=4.5.0"></script>
    <script src="./js/campaign-banner.js?v=20261215"></script>

    <!-- JavaScript -->
    <script>
      // Current year
      document.getElementById('current-year').textContent = new Date().getFullYear();

      // Fetch latest Knuth version from GitHub
      async function fetchLatestVersion() {
        let version = '1.11.0'; // Fallback for offline or rate-limited requests

        try {
          const response = await fetch('https://api.github.com/repos/k-nuth/kth/releases/latest');
          if (!response.ok) throw new Error('Release lookup failed');
          const data = await response.json();
          if (!/^v?\d+\.\d+\.\d+$/.test(data.tag_name)) throw new Error('Invalid release version');
          version = data.tag_name.replace('v', ''); // Remove 'v' prefix if exists
        } catch (error) {
          console.log('Using fallback KTH version 1.11.0');
        }

        // Replace all KNUTH_PKG_VERSION placeholders in the page
        replaceKthVersionPlaceholders(version);
      }

      // Replace all KNUTH_PKG_VERSION placeholders with actual version
      function replaceKthVersionPlaceholders(version) {
        // Update specific elements by ID
        const versionElement = document.getElementById('kth-version');
        if (versionElement) {
          versionElement.textContent = version;
        }

        const cConanfileVersion = document.getElementById('kth-version-c-conanfile');
        if (cConanfileVersion) {
          cConanfileVersion.textContent = version;
        }

        // Update copy button with new version
        const copyBtn = document.getElementById('copy-install-btn');
        if (copyBtn) {
          copyBtn.setAttribute('data-clipboard-text', `conan install --requires=kth/${version} --update --deployer=direct_deploy`);
        }

        // Replace all text nodes containing KNUTH_PKG_VERSION
        const walker = document.createTreeWalker(
          document.body,
          NodeFilter.SHOW_TEXT,
          null,
          false
        );

        const nodesToReplace = [];
        let node;
        while (node = walker.nextNode()) {
          if (node.nodeValue && node.nodeValue.includes('KNUTH_PKG_VERSION')) {
            nodesToReplace.push(node);
          }
        }

        nodesToReplace.forEach(node => {
          node.nodeValue = node.nodeValue.replace(/KNUTH_PKG_VERSION/g, version);
        });

        // Update all data-clipboard-text attributes containing KNUTH_PKG_VERSION
        document.querySelectorAll('[data-clipboard-text]').forEach(btn => {
          const text = btn.getAttribute('data-clipboard-text');
          if (text && text.includes('KNUTH_PKG_VERSION')) {
            btn.setAttribute('data-clipboard-text', text.replace(/KNUTH_PKG_VERSION/g, version));
          }
        });
      }

      // Fetch version on page load
      fetchLatestVersion();

      // Initialize clipboard for copy buttons
      const clipboard = new ClipboardJS('.copy-btn');

      clipboard.on('success', function(e) {
        const btn = e.trigger;
        const originalHTML = btn.innerHTML;

        // Show checkmark
        btn.innerHTML = '<svg class="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>';

        // Reset after 2 seconds
        setTimeout(() => {
          btn.innerHTML = originalHTML;
        }, 2000);

        e.clearSelection();
      });

      // ========== Library Selector Functions ==========

      // Show library content when card is clicked
      function showLibraryA(lang) {
        document.querySelectorAll('.lib-card-a').forEach(button => {
          button.setAttribute('aria-pressed', button.getAttribute('onclick') === `showLibraryA('${lang}')` ? 'true' : 'false');
        });
        // Hide all content
        document.querySelectorAll('.library-content-a').forEach(el => el.classList.add('hidden'));
        // Show selected
        const content = document.getElementById(`content-a-${lang}`);
        if (content) {
          content.classList.remove('hidden');
        }
      }

      showLibraryA('executable');

      // Dark mode toggle - for both navbars
      const darkModeToggleInitial = document.getElementById('dark-mode-toggle-initial');
      const darkModeToggleMobileInitial = document.getElementById('dark-mode-toggle-mobile-initial');
      const darkModeToggle = document.getElementById('dark-mode-toggle');
      const darkModeToggleMobile = document.getElementById('dark-mode-toggle-mobile');

      // Get all icon elements
      const sunIconInitial = document.getElementById('sun-icon-initial');
      const moonIconInitial = document.getElementById('moon-icon-initial');
      const sunIconMobileInitial = document.getElementById('sun-icon-mobile-initial');
      const moonIconMobileInitial = document.getElementById('moon-icon-mobile-initial');
      const sunIcon = document.getElementById('sun-icon');
      const moonIcon = document.getElementById('moon-icon');
      const sunIconMobile = document.getElementById('sun-icon-mobile');
      const moonIconMobile = document.getElementById('moon-icon-mobile');

      // Check for saved dark mode preference or default to dark mode
      let currentMode = 'dark';
      try { currentMode = localStorage.getItem('darkMode') || 'dark'; } catch (_) {}
      if (currentMode === 'dark') {
        document.documentElement.classList.add('dark');
        // Initial menu icons
        sunIconInitial.classList.remove('hidden');
        moonIconInitial.classList.add('hidden');
        sunIconMobileInitial.classList.remove('hidden');
        moonIconMobileInitial.classList.add('hidden');
        // Floating navbar icons
        sunIcon.classList.remove('hidden');
        moonIcon.classList.add('hidden');
        sunIconMobile.classList.remove('hidden');
        moonIconMobile.classList.add('hidden');
      }

      // Toggle dark mode function
      function toggleDarkMode() {
        document.documentElement.classList.toggle('dark');
        const isDark = document.documentElement.classList.contains('dark');

        // Toggle all icons
        sunIconInitial.classList.toggle('hidden');
        moonIconInitial.classList.toggle('hidden');
        sunIconMobileInitial.classList.toggle('hidden');
        moonIconMobileInitial.classList.toggle('hidden');
        sunIcon.classList.toggle('hidden');
        moonIcon.classList.toggle('hidden');
        sunIconMobile.classList.toggle('hidden');
        moonIconMobile.classList.toggle('hidden');

        // Save preference
        try { localStorage.setItem('darkMode', isDark ? 'dark' : 'light'); } catch (_) {}
      }

      // Add click listeners to all 4 dark mode buttons
      darkModeToggleInitial.addEventListener('click', toggleDarkMode);
      darkModeToggleMobileInitial.addEventListener('click', toggleDarkMode);
      darkModeToggle.addEventListener('click', toggleDarkMode);
      darkModeToggleMobile.addEventListener('click', toggleDarkMode);

      // Mobile menu overlay functionality
      const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
      const mobileMenuBackdrop = document.getElementById('mobile-menu-backdrop');
      const mobileMenuPanel = document.getElementById('mobile-menu-panel');
      const mobileMenuClose = document.getElementById('mobile-menu-close');
      const mobileMenuButtonInitial = document.getElementById('mobile-menu-button-initial');
      const mobileMenuButton = document.getElementById('mobile-menu-button');
      const menuIconOpenInitial = document.getElementById('menu-icon-open-initial');
      const menuIconCloseInitial = document.getElementById('menu-icon-close-initial');
      const menuIconOpen = document.getElementById('menu-icon-open');
      const menuIconClose = document.getElementById('menu-icon-close');

      function openMobileMenu() {
        mobileMenuOverlay.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        // Trigger animation after a frame to ensure transition works
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            mobileMenuBackdrop.classList.remove('opacity-0');
            mobileMenuBackdrop.classList.add('opacity-100');
            mobileMenuPanel.classList.remove('translate-x-full');
          });
        });
        // Update hamburger icons
        menuIconOpenInitial.classList.add('hidden');
        menuIconCloseInitial.classList.remove('hidden');
        menuIconOpen.classList.add('hidden');
        menuIconClose.classList.remove('hidden');
      }

      function closeMobileMenu() {
        mobileMenuBackdrop.classList.remove('opacity-100');
        mobileMenuBackdrop.classList.add('opacity-0');
        mobileMenuPanel.classList.add('translate-x-full');
        document.body.style.overflow = '';
        // Wait for animation to finish
        setTimeout(() => {
          mobileMenuOverlay.classList.add('hidden');
        }, 300);
        // Update hamburger icons
        menuIconOpenInitial.classList.remove('hidden');
        menuIconCloseInitial.classList.add('hidden');
        menuIconOpen.classList.remove('hidden');
        menuIconClose.classList.add('hidden');
      }

      // Open menu from both hamburger buttons
      mobileMenuButtonInitial.addEventListener('click', openMobileMenu);
      mobileMenuButton.addEventListener('click', openMobileMenu);

      // Close menu
      mobileMenuClose.addEventListener('click', closeMobileMenu);
      mobileMenuBackdrop.addEventListener('click', closeMobileMenu);

      // Close menu when clicking a link
      document.querySelectorAll('.mobile-menu-link').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
      });

      // Close menu on Escape key
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !mobileMenuOverlay.classList.contains('hidden')) {
          closeMobileMenu();
        }
      });

      // Navbar scroll effect - switch between initial and floating
      const initialMenu = document.getElementById('initial-menu');
      const floatingNavbar = document.getElementById('floating-navbar');
      const heroSection = document.querySelector('header');

      floatingNavbar.inert = true;
      window.addEventListener('scroll', () => {
        // Get hero height dynamically
        const heroHeight = heroSection.offsetHeight;

        if (window.scrollY > heroHeight - 100) {
          initialMenu.classList.add('hidden-menu');
          floatingNavbar.classList.add('show');
          floatingNavbar.inert = false;
          initialMenu.inert = true;
        } else {
          initialMenu.classList.remove('hidden-menu');
          floatingNavbar.classList.remove('show');
          floatingNavbar.inert = true;
          initialMenu.inert = false;
        }
      });

      // Back to top button
      const backToTopButton = document.getElementById('back2Top');
      window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
          backToTopButton.classList.remove('opacity-0', 'pointer-events-none');
          backToTopButton.classList.add('opacity-100');
        } else {
          backToTopButton.classList.add('opacity-0', 'pointer-events-none');
          backToTopButton.classList.remove('opacity-100');
        }
      });

      backToTopButton.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });

      // Smooth scroll for anchor links
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
          const href = this.getAttribute('href');
          if (href !== '#' && href !== '#back2Top') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
              const offsetTop = target.offsetTop - 80; // Account for fixed navbar
              window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
              });
            }
          }
        });
      });

      // ===== WASM Demo Functionality =====
      let wasmReady = false;

      function showWasmError(error) {
        document.getElementById('wasm-runtime-version').textContent = 'Demo unavailable';
        const loader = document.getElementById('wasm-loader');
        loader.querySelector('.animate-spin').style.display = 'none';
        const messages = loader.querySelectorAll('p');
        messages[0].textContent = 'Unable to load WebAssembly';
        messages[1].textContent = 'Reload the page to retry.';
        addOutput('Unable to load WebAssembly. Reload the page to retry.', 'error');
        console.error('Failed to load WASM:', error);
      }

      if (typeof __KTH_MODULE__ !== 'undefined') {
        const { loadLib } = __KTH_MODULE__;
        const names = ["Kth","PaymentAddress","Wallet","HdPublic","HashFunctions","Transaction","Script","ScriptFlags","Program","Interpreter","Debugger","TokenData","TokenDataBothKinds","bytesToHexStr","hexStrToBytes","encodeHash","decodeHash"];
        for (const name of names) window[name] = __KTH_MODULE__[name];

        async function loadDemoRuntime() {
          const wasmUrl = './kth.wasm?v=4.5.0';
          let timeout;
          try {
            await Promise.race([
              loadLib(wasmUrl, './kth.js?v=4.5.0'),
              new Promise((_, reject) => {
                timeout = setTimeout(() => reject(new Error('WebAssembly load timed out')), 90000);
              })
            ]);
          } finally {
            clearTimeout(timeout);
          }
        }
        loadDemoRuntime()
          .then(() => {
            const config = Kth.getLibconfig();
            if (config.wasmLibraryVersion !== '4.5.0' || config.cppapiVersion !== '1.11.0') {
              throw new Error('Unexpected runtime version');
            }
            wasmReady = true;
            document.getElementById('wasm-runtime-version').textContent =
              'JS-WASM ' + config.wasmLibraryVersion + ' · KTH ' + config.cppapiVersion;
            document.getElementById('run-example-btn').disabled = false;
            document.getElementById('wasm-loader').style.display = 'none';
          })
          .catch(showWasmError);
      } else {
        showWasmError(new Error('JavaScript runtime is unavailable'));
      }

      // The output characters fall into their final positions in random order.
      function createCharacterDropRandom(line, text) {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !text) {
          line.textContent = text;
          return;
        }
        const characters = Array.from(text);
        const order = characters.map((_, index) => index);
        for (let i = order.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [order[i], order[j]] = [order[j], order[i]];
        }
        const delays = [];
        const stagger = Math.min(25, 2000 / characters.length);
        order.forEach((index, rank) => { delays[index] = rank * stagger; });
        const fragment = document.createDocumentFragment();
        let lastCharacter;
        let lastFinish = -1;
        characters.forEach((character, index) => {
          const span = document.createElement('span');
          span.className = 'output-character';
          span.textContent = character;
          const duration = 400 + Math.random() * 200;
          span.style.animationDelay = delays[index] + 'ms';
          span.style.animationDuration = duration + 'ms';
          if (delays[index] + duration > lastFinish) {
            lastFinish = delays[index] + duration;
            lastCharacter = span;
          }
          fragment.appendChild(span);
        });
        line.appendChild(fragment);
        // Restore plain selectable text after the animation completes.
        lastCharacter.addEventListener('animationend', () => {
          line.textContent = text;
        }, {once: true});
      }

      // Add output to demo output window
      function addOutput(text, type = 'log') {
        const outputDiv = document.getElementById('demo-output');
        let contentDiv = outputDiv.querySelector('.matrix-content');

        // Create content div if it doesn't exist
        if (!contentDiv) {
          contentDiv = document.createElement('div');
          contentDiv.className = 'matrix-content';
          outputDiv.appendChild(contentDiv);
        }

        const line = document.createElement('div');
        line.className = type === 'error' ? 'text-red-400 output-line' : 'output-line';
        contentDiv.appendChild(line);

        createCharacterDropRandom(line, text);

        outputDiv.scrollTop = outputDiv.scrollHeight;

      }

      const examples = window.knuthWasmExamples;

      // Initialize CodeMirror
      let codeEditor;
      setTimeout(() => {
        codeEditor = CodeMirror(document.getElementById('demo-code-wrapper'), {
          value: examples['address-converter'].code,
          mode: 'javascript',
          theme: 'dracula',
          lineNumbers: true,
          lineWrapping: true,
          tabSize: 4,
          indentUnit: 4,
          indentWithTabs: false,
          matchBrackets: true,
          autoCloseBrackets: true,
          styleActiveLine: true,
          viewportMargin: Infinity
        });
        codeEditor.setSize(null, '450px');
      }, 100);

      // Load example function
      window.loadExample = function(exampleId, button) {
        const example = examples[exampleId];
        if (!example) return;

        // Clear console output
        const outputDiv = document.getElementById('demo-output');
        if (outputDiv) {
          outputDiv.innerHTML = '';
        }

        // Update code
        if (codeEditor) {
          codeEditor.setValue(example.code);
        }
        document.getElementById('example-title').textContent = example.title;

        // Update button styles
        document.querySelectorAll('.example-btn').forEach(btn => {
          btn.classList.remove('active', 'bg-purple-600', 'text-white', 'shadow-md');
          btn.classList.add('bg-gray-200', 'dark:bg-gray-700', 'text-gray-700', 'dark:text-gray-300');
        });
        button.classList.remove('bg-gray-200', 'dark:bg-gray-700', 'text-gray-700', 'dark:text-gray-300');
        button.classList.add('active', 'bg-purple-600', 'text-white', 'shadow-md');
      };

      // Run example code
      document.getElementById('run-example-btn').addEventListener('click', async () => {
        if (!wasmReady) {
          addOutput('Error: WebAssembly not loaded yet', 'error');
          return;
        }

        const outputDiv = document.getElementById('demo-output');
        outputDiv.innerHTML = '';

        // Get code from editor
        if (!codeEditor) {
          addOutput('Error: Code editor not initialized', 'error');
          return;
        }

        const code = codeEditor.getValue();
        if (!code.trim()) {
          addOutput('Error: No code to execute', 'error');
          return;
        }

        const runButton = document.getElementById('run-example-btn');
        runButton.disabled = true;

        // Save original console methods
        const originalLog = console.log;
        const originalError = console.error;

        try {
          // Create a custom console.log for capturing output
          console.log = function(...args) {
            const output = args.map(arg =>
              typeof arg === 'object' ? JSON.stringify(arg, (_, value) => typeof value === 'bigint' ? value.toString() : value, 2) : String(arg)
            ).join(' ');
            // If output is empty string, add a blank line
            addOutput(output === '' ? ' ' : output);
            originalLog.apply(console, args);
          };

          console.error = function(...args) {
            addOutput('ERROR: ' + args.join(' '), 'error');
            originalError.apply(console, args);
          };

          // Execute the code with async support
          const AsyncFunction = Object.getPrototypeOf(async function(){}).constructor;
          const fn = new AsyncFunction(code);
          await fn();

        } catch (err) {
          addOutput('Error: ' + err.message, 'error');
          originalLog('Stack trace:', err.stack);
        } finally {
          // ALWAYS restore original console methods
          console.log = originalLog;
          console.error = originalError;
          runButton.disabled = !wasmReady;
        }
      });

      // Clear output
      document.getElementById('clear-output-btn').addEventListener('click', () => {
        const outputDiv = document.getElementById('demo-output');
        let contentDiv = outputDiv.querySelector('.matrix-content');

        if (!contentDiv) {
          contentDiv = document.createElement('div');
          contentDiv.className = 'matrix-content';
          outputDiv.appendChild(contentDiv);
        }

        contentDiv.innerHTML = '<div class="text-gray-500 italic">// Output will appear here...</div>';
      });

    </script>
  </body>
</html>
