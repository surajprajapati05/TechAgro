const views = window.views;
const translations = window.translations;

class App {
    constructor() {
        this.appRef = document.getElementById('router-view');
        this.langPicker = document.getElementById('langSwitch');
        this.themeToggle = document.getElementById('themeToggle');
        this.mobileMenuBtn = document.getElementById('mobileMenuBtn');
        this.mobileMenu = document.getElementById('mobileMenu');
        
        this.currentLang = localStorage.getItem('techagro_lang') || 'en';
        this.currentTheme = localStorage.getItem('techagro_theme') || 'light';
        
        this.init();
    }

    init() {
        // Setup state
        this.langPicker.value = this.currentLang;
        this.applyTheme(this.currentTheme);
        
        // Event Listeners
        window.addEventListener('hashchange', () => this.handleRoute());
        this.langPicker.addEventListener('change', (e) => this.setLanguage(e.target.value));
        this.themeToggle.addEventListener('click', () => this.toggleTheme());
        
        // Mobile menu
        this.mobileMenuBtn.addEventListener('click', () => {
            this.mobileMenu.classList.toggle('translate-x-full');
            const icon = this.mobileMenu.classList.contains('translate-x-full') ? 'menu' : 'close';
            this.mobileMenuBtn.textContent = icon;
        });

        // Close mobile menu on link click
        document.querySelectorAll('#mobileMenu a').forEach(link => {
            link.addEventListener('click', () => {
                this.mobileMenu.classList.add('translate-x-full');
                this.mobileMenuBtn.textContent = 'menu';
            });
        });

        // Initial Route
        if (!window.location.hash) {
            window.location.hash = '#/';
        } else {
            this.handleRoute();
        }
    }

    handleRoute() {
        const hash = window.location.hash.slice(1) || '/';
        const rawRoute = hash.split('?')[0]; 
        let viewKey = 'home';
        
        if (rawRoute === '/' || rawRoute === '') viewKey = 'home';
        else if (rawRoute.startsWith('/education')) viewKey = 'education';
        else if (rawRoute.startsWith('/solutions')) viewKey = 'solutions';
        else if (rawRoute.startsWith('/contact')) viewKey = 'contact';
        else if (rawRoute.startsWith('/login')) viewKey = 'login';
        else if (rawRoute.startsWith('/dashboard')) viewKey = 'dashboard';
        else if (rawRoute.startsWith('/ai-crop-hub')) viewKey = 'aiCropHub';
        else if (rawRoute.startsWith('/soil-health')) viewKey = 'soilHealth';
        else if (rawRoute.startsWith('/smart-irrigation')) viewKey = 'smartIrrigation';
        
        // Inject View HTML
        if (views[viewKey]) {
            this.appRef.innerHTML = views[viewKey];
        } else {
            this.appRef.innerHTML = views['home'];
        }

        // Highlight active nav
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('text-emerald-700', 'dark:text-emerald-400', 'border-b-2', 'border-emerald-600', 'font-bold');
            if (link.getAttribute('href') === '#' + rawRoute) {
                link.classList.add('text-emerald-700', 'dark:text-emerald-400', 'border-b-2', 'border-emerald-600', 'font-bold');
            }
        });

        // Hide Footer on dashboard and login if desired, or keep it. Let's keep it mostly, but maybe hide on Dashboard for SaaS feel
        const footer = document.getElementById('mainFooter');
        if(viewKey === 'dashboard') {
            footer.style.display = 'none';
        } else {
            footer.style.display = 'block';
        }

        // Apply translations to the new view
        this.translateDOM();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    setLanguage(lang) {
        this.currentLang = lang;
        localStorage.setItem('techagro_lang', lang);
        this.translateDOM();
    }

    translateDOM() {
        const dict = translations[this.currentLang];
        if(!dict) return;
        
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (dict[key]) {
                // If it's a placeholder, set attribute
                if (key.startsWith('placeholder:')) {
                    const cleanKey = key.split(':')[1];
                    if(dict[cleanKey]) el.setAttribute('placeholder', dict[cleanKey]);
                } else {
                    el.innerHTML = dict[key];
                }
            }
        });
    }

    toggleTheme() {
        const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.applyTheme(newTheme);
    }

    applyTheme(theme) {
        this.currentTheme = theme;
        localStorage.setItem('techagro_theme', theme);
        const html = document.documentElement;
        
        if (theme === 'dark') {
            html.classList.add('dark');
            html.classList.remove('light');
            this.themeToggle.innerHTML = '<span class="material-symbols-outlined text-emerald-400">light_mode</span>';
        } else {
            html.classList.remove('dark');
            html.classList.add('light');
            this.themeToggle.innerHTML = '<span class="material-symbols-outlined text-emerald-900">dark_mode</span>';
        }
    }

    handleAIFormSubmit() {
        const soilType = document.getElementById('aiSoilType').value;
        const climateStr = document.getElementById('aiLocation').value;
        const season = document.getElementById('aiSeason').value;
        
        let cropName = "Sorghum (Jowar)";
        let cropAlias = "Drought-Resistant Vital Cereal";
        let reason = "Highly resilient in arid climates and adaptable to various soil types. Requires less water compared to traditional cash crops.";
        let tip = "Avoid over-watering. Performs best with deep root penetration in well-drained soils.";

        if (climateStr === 'tropical') {
            if (soilType === 'alluvial' || soilType === 'loamy') {
                cropName = "Rice (Paddy)";
                cropAlias = "High-Yield Tropical Grain";
                reason = "Tropical climate combined with high water retention soils makes it perfect for Paddy cultivation during Kharif.";
                tip = "Maintain 2-3 inches of standing water during the vegetative stage.";
            } else if (soilType === 'sandy') {
                cropName = "Groundnut";
                cropAlias = "Nitrogen-Fixing Legume";
                reason = "Sandy soils allow easy penetration for groundnut pegs. Performs excellently under tropical conditions.";
                tip = "Apply calcium supplements during the pegging stage to improve pod filling.";
            } else if (soilType === 'clay') {
                cropName = "Cotton";
                cropAlias = "Deep-Rooted Fiber Crop";
                reason = "Clay soils retain moisture well, which supports the deep root system of cotton in humid climates.";
                tip = "Monitor closely for bollworm infestations during the flowering stage.";
            }
        } else if(climateStr === 'temperate') {
            if (season === 'rabi' || season === 'zaid') {
                if(soilType === 'loamy' || soilType === 'alluvial') {
                    cropName = "Wheat";
                    cropAlias = "Cool Season Staple";
                    reason = "Temperate conditions and loamy soils provide the ideal low-temperature start necessary for wheat.";
                    tip = "Ensure timely irrigation at the crown root initiation (CRI) stage.";
                } else {
                    cropName = "Mustard";
                    cropAlias = "Hardy Oilseed";
                    reason = "Highly adaptable to temperate climates and requires minimal irrigation.";
                    tip = "A well-prepared, fine seedbed is critical for uniform germination.";
                }
            } else {
                cropName = "Maize (Corn)";
                cropAlias = "Versatile Summer Cereal";
                reason = "Responds exceptionally well to temperate summer heat while utilizing soil nutrients efficiently.";
                tip = "Nitrogen application should be split into 3 doses for optimal yield.";
            }
        } else {
            if (soilType === 'sandy') {
                cropName = "Pearl Millet (Bajra)";
                cropAlias = "Ultra-Hardy Arid Grain";
                reason = "Survives intense heat and requires extremely low moisture. Excels in sandy, well-draining composition.";
                tip = "Weeding is crucial in the first 30 days to prevent nutrient competition.";
            }
        }
        
        const placeholder = document.getElementById('aiResultPlaceholder');
        const card = document.getElementById('aiResultCard');
        
        placeholder.style.opacity = '0';
        setTimeout(() => {
            placeholder.classList.add('hidden');
            
            document.getElementById('aiCropName').innerText = cropName;
            document.getElementById('aiCropAlias').innerText = cropAlias;
            document.getElementById('aiCropReason').innerText = reason;
            document.getElementById('aiCropTip').innerText = tip;
            
            card.classList.remove('opacity-0', 'scale-95', 'pointer-events-none');
            card.classList.add('opacity-100', 'scale-100');
        }, 300);
    }

    handleSoilFormSubmit() {
        const n = document.getElementById('soilNInput').value;
        const p = document.getElementById('soilPInput').value;
        const k = document.getElementById('soilKInput').value;

        let condition = "Moderate";
        let score = 65;
        let pColor = "text-amber-500";
        
        if (n === 'high' && p === 'high' && k === 'high') {
            condition = "Excellent";
            score = 96;
            pColor = "text-emerald-500";
        } else if (n === 'low' || p === 'low' || k === 'low') {
            condition = "Poor";
            score = 35;
            pColor = "text-orange-500";
        }

        const card = document.getElementById('soilResultCard');
        card.classList.remove('opacity-30', 'pointer-events-none');
        
        document.getElementById('soilScoreText').innerText = score + "/100";
        const conditionEl = document.getElementById('soilConditionText');
        conditionEl.innerText = condition;
        conditionEl.className = "text-3xl font-headline font-bold " + pColor;

        const ring = document.getElementById('soilScoreRing');
        const offset = 289 - (289 * score) / 100;
        ring.style.strokeDashoffset = offset;

        const rankToPct = val => val === 'low' ? '25%' : (val === 'medium' ? '60%' : '90%');
        document.getElementById('barN').style.width = rankToPct(n);
        document.getElementById('valN').innerText = n.toUpperCase();
        document.getElementById('barP').style.width = rankToPct(p);
        document.getElementById('valP').innerText = p.toUpperCase();
        document.getElementById('barK').style.width = rankToPct(k);
        document.getElementById('valK').innerText = k.toUpperCase();

        document.getElementById('soilActionText').innerText = condition === 'Poor' 
            ? "Urgent: Apply NPK 20-20-20 immediately and consider bio-fertilizer." 
            : "Continue regular maintenance. Consider adding compost for organic matter.";
    }

    handleIrrigationFormSubmit() {
        const crop = document.getElementById('irrigCrop').value;
        const soil = document.getElementById('irrigSoil').value;
        const weather = document.getElementById('irrigWeather').value;

        let method = "Drip Irrigation";
        let freq = "Every 3 Days";
        let tVal = 4500;
        let sVal = 1200;
        let tip = "Use tensiometers to measure soil moisture at the root zone.";

        if(crop === 'rice' && soil === 'clay') {
            method = "Controlled Flooding";
            freq = "Continuous (Monitored)";
            tVal = 9500;
            sVal = 5500;
            tip = "Implement Alternate Wetting and Drying (AWD) to save 30% water.";
        } else if(weather === 'hot' && soil === 'sandy') {
            freq = "Twice Daily (Micro-doses)";
            tVal = 6000;
            sVal = 2000;
            tip = "Mulch heavily to offset rapid evaporation in sandy soil under high heat.";
        } else if(weather === 'rainy') {
            freq = "Paused System";
            tVal = 1000;
            sVal = 200;
            tip = "Halt automated scripts to prevent waterlogging.";
        }

        const card = document.getElementById('irrigResultCard');
        card.classList.remove('opacity-30', 'pointer-events-none');

        document.getElementById('irrigMethodText').innerText = method;
        document.getElementById('irrigFreqText').innerText = freq;
        
        document.getElementById('irrigTradVal').innerText = tVal.toLocaleString() + " L/Acre";
        document.getElementById('irrigSmartVal').innerText = sVal.toLocaleString() + " L/Acre";

        const tPct = (tVal / 10000) * 100;
        const sPct = (sVal / 10000) * 100;

        document.getElementById('barTrad').style.width = tPct + "%";
        document.getElementById('barSmart').style.width = sPct + "%";

        document.getElementById('irrigTipText').innerText = tip;
    }

    async handleChatbotSearch(query) {
        if (!query || query.trim() === '') return;
        
        const resultArea = document.getElementById('aiChatResult');
        const textElement = document.getElementById('aiChatText');
        
        // Show typing animation
        resultArea.classList.remove('hidden');
        // Re-trigger the CSS transition
        setTimeout(() => {
            resultArea.classList.remove('opacity-0', 'translate-y-4');
            resultArea.classList.add('opacity-100', 'translate-y-0');
        }, 10);

        textElement.innerHTML = `<span class="animate-pulse font-medium">Connecting to ChatGPT...</span>`;
        
        // IMPORTANT: Replace the string below with your actual OpenAI API Key.
        // E.g., 'sk-.......................................'
        // Note: For a production app, never expose your API key in frontend code. Use a backend server instead.
        const apiKey = 'YOUR_OPENAI_API_KEY_HERE';

        if (apiKey === 'YOUR_OPENAI_API_KEY_HERE') {
            textElement.innerHTML = "<strong><span class='text-amber-500'>API Key Required:</span></strong> To use the live ChatGPT integration, please edit `src/app.js` and replace `YOUR_OPENAI_API_KEY_HERE` with your actual OpenAI key.";
            return;
        }

        try {
            const response = await fetch('https://api.openai.com/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${apiKey}`
                },
                body: JSON.stringify({
                    model: 'gpt-3.5-turbo', // You can change this to gpt-4 if you prefer
                    messages: [
                        { role: 'system', content: 'You are TechAgro AI, an expert agricultural and farming assistant. Keep answers concise, friendly, and highly practical for farmers.' },
                        { role: 'user', content: query }
                    ],
                    max_tokens: 250
                })
            });

            if (!response.ok) {
                throw new Error('API Response Error: ' + response.statusText);
            }

            const data = await response.json();
            const aiResponse = data.choices[0].message.content;
            
            // Format response to preserve line breaks
            textElement.innerHTML = aiResponse.replace(/\n/g, '<br>');
        } catch (error) {
            console.error("ChatGPT Error:", error);
            textElement.innerHTML = "<span class='text-red-400'>Sorry, I am having trouble connecting to the OpenAI servers right now. Please check your API key or network connection.</span>";
        }
    }
}

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    window.techAgroApp = new App();
});
