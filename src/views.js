window.views = {
    home: `
    <div class="page-enter">
        <section class="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-primary dark:bg-slate-900 transition-colors">
            <div class="absolute inset-0 bg-gradient-to-tr from-primary via-primary-container to-transparent dark:from-slate-900 dark:via-slate-800/80 opacity-90 z-0"></div>
            <div class="absolute inset-0 opacity-40 z-0 mix-blend-overlay">
                <img class="w-full h-full object-cover" src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2670&auto=format&fit=crop" alt="Smart Farming" />
            </div>
            
            <div class="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div class="space-y-8">
                    <span class="inline-block px-4 py-1.5 bg-tertiary text-white rounded-full text-xs font-bold uppercase tracking-widest" data-i18n="home_pill">Innovation in Soil</span>
                    <h1 class="font-headline text-5xl md:text-7xl font-extrabold text-white leading-tight tracking-tight drop-shadow-md">
                        <span data-i18n="home_title_1">Empowering Farmers with</span> <span class="text-tertiary-fixed drop-shadow-md" data-i18n="home_title_2">Smart Technology</span>
                    </h1>
                    <p class="text-lg md:text-xl text-emerald-50 max-w-xl leading-relaxed" data-i18n="home_desc">
                        Merge centuries of farming wisdom with cutting-edge AI. TechAgro delivers precision analytics to your fields, ensuring a sustainable and profitable future.
                    </p>
                    <div class="flex flex-wrap gap-4 pt-4">
                        <a href="#/solutions" class="px-8 py-4 bg-gradient-to-r from-tertiary-fixed to-tertiary text-primary font-bold rounded-2xl hover:scale-105 transition-transform" data-i18n="home_cta_1">
                            Explore Solutions
                        </a>
                        <a href="#/contact" class="px-8 py-4 bg-white/10 backdrop-blur-md text-white border border-white/20 font-bold rounded-2xl hover:bg-white/20 transition-all shadow-lg" data-i18n="home_cta_2">
                            Contact Us
                        </a>
                    </div>
                </div>
                
                <div class="hidden lg:block relative">
                    <div class="bg-white/10 dark:bg-slate-900/40 backdrop-blur-xl p-8 rounded-[2rem] border border-white/20 shadow-2xl hover:shadow-primary-fixed/20 transition-all duration-500 hover:-translate-y-2">
                        <div class="flex items-center justify-between mb-8">
                            <h3 class="text-white font-headline font-bold text-xl" data-i18n="home_card_title">Field Health Monitor</h3>
                            <span class="material-symbols-outlined text-tertiary-fixed">monitoring</span>
                        </div>
                        <div class="space-y-6">
                            <div class="h-40 w-full bg-gradient-to-t from-emerald-500/20 to-transparent rounded-xl flex items-end px-4 gap-3">
                                <div class="w-full bg-tertiary-fixed h-[40%] rounded-t-md animate-pulse delay-75"></div>
                                <div class="w-full bg-tertiary-fixed h-[60%] rounded-t-md animate-pulse delay-100"></div>
                                <div class="w-full bg-tertiary-fixed h-[90%] rounded-t-md animate-pulse delay-150"></div>
                                <div class="w-full bg-tertiary-fixed h-[75%] rounded-t-md animate-pulse delay-200"></div>
                                <div class="w-full bg-tertiary-fixed h-[100%] rounded-t-md animate-pulse delay-300"></div>
                            </div>
                            <div class="grid grid-cols-2 gap-4">
                                <div class="p-4 bg-white/5 rounded-xl border border-white/10">
                                    <p class="text-xs text-emerald-100 uppercase tracking-tighter" data-i18n="home_card_stat1">Yield Prediction</p>
                                    <p class="text-2xl font-bold text-white mt-1">+24.8%</p>
                                </div>
                                <div class="p-4 bg-white/5 rounded-xl border border-white/10">
                                    <p class="text-xs text-emerald-100 uppercase tracking-tighter" data-i18n="home_card_stat2">Water Saved</p>
                                    <p class="text-2xl font-bold text-white mt-1">1.2M L</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section class="py-24 bg-surface dark:bg-slate-900 border-b border-outline-variant/10 dark:border-slate-800">
            <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <div class="relative group">
                    <div class="aspect-square rounded-[2rem] overflow-hidden shadow-2xl relative">
                        <img src="https://copilot.microsoft.com/th/id/BCO.9dc9059d-ab23-42e5-be97-4d25698b279a.png" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Tech Farming" />
                    </div>
                </div>
                <div class="space-y-6">
                    <h2 class="font-headline text-4xl font-extrabold text-primary dark:text-emerald-400 leading-tight" data-i18n="home_about_title">Overcoming Challenges with Precision</h2>
                    <p class="text-lg text-on-surface-variant dark:text-slate-300 leading-relaxed" data-i18n="home_about_desc">
                        Traditional farming faces unpredictable climates. At TechAgro, we bridge the gap between hard labor and high-speed data. Re-vitalize your land using generative models.
                    </p>
                </div>
            </div>
        </section>

        <!-- AI Chatbot Search Section -->
        <section class="pt-16 pb-24 bg-surface dark:bg-slate-900 border-b border-outline-variant/10 dark:border-slate-800">
            <div class="max-w-7xl mx-auto px-6">
                <div class="bg-surface-container dark:bg-slate-800 p-8 rounded-[2rem] shadow-xl border border-outline-variant/10 dark:border-slate-700 relative overflow-hidden">
                    <div class="absolute -top-20 -right-20 w-40 h-40 bg-primary-fixed/20 dark:bg-emerald-500/10 blur-3xl rounded-full pointer-events-none"></div>
                    <h2 class="font-headline text-3xl font-bold text-primary dark:text-emerald-400 mb-2 flex items-center gap-3">
                        <span class="material-symbols-outlined text-4xl">smart_toy</span>
                        <span>TechAgro AI Assistant</span>
                    </h2>
                    <p class="text-on-surface-variant dark:text-slate-300 mb-6 font-medium">Ask me anything about farming techniques, our tech solutions, or general website navigation.</p>
                    
                    <form id="aiSearchForm" class="relative" onsubmit="event.preventDefault(); window.techAgroApp.handleChatbotSearch(this.querySelector('input').value);">
                        <div class="flex items-center bg-white dark:bg-slate-900 rounded-2xl shadow-inner border border-outline-variant/20 dark:border-slate-700 overflow-hidden focus-within:ring-2 focus-within:ring-primary focus-within:border-transparent transition-all">
                            <span class="material-symbols-outlined px-4 text-outline-variant dark:text-slate-400">search</span>
                            <input type="text" placeholder="Put your question" required class="w-full bg-transparent border-none py-4 pr-4 focus:outline-none dark:text-white" />
                            <button type="submit" class="bg-primary hover:bg-primary-container dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white px-8 py-4 font-bold transition-all flex items-center gap-2">
                                <span>Search</span>
                                <span class="material-symbols-outlined text-sm">search</span>
                            </button>
                        </div>
                    </form>
                    
                    <!-- Chat Result Area -->
                    <div id="aiChatResult" class="hidden flex gap-4 mt-8 bg-surface-container-low dark:bg-slate-900/50 p-6 rounded-2xl border border-outline-variant/10 dark:border-slate-700 transition-all duration-500 opacity-0 transform translate-y-4">
                        <div class="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center shrink-0">
                            <span class="material-symbols-outlined text-emerald-700 dark:text-emerald-400">robot_2</span>
                        </div>
                        <div class="flex-1">
                            <h4 class="font-bold text-primary dark:text-emerald-400 mb-2">TechAgro AI</h4>
                            <div id="aiChatText" class="text-on-surface-variant dark:text-slate-300 leading-relaxed whitespace-pre-line">
                                <!-- Response goes here -->
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </div>
  `,

    education: `
    <div class="page-enter pt-12 pb-24 px-6 max-w-7xl mx-auto">
        <div class="mb-16">
            <span class="inline-block px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-900 dark:bg-emerald-900/60 dark:text-emerald-200 font-label font-bold text-xs uppercase tracking-widest mb-6" data-i18n="edu_pill">Learning Center</span>
            <h1 class="font-headline text-5xl md:text-6xl font-extrabold text-primary dark:text-emerald-400 leading-[1.1] mb-6 tracking-tight" data-i18n="edu_title">Cultivating Knowledge</h1>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <a href="https://nconf.dac.gov.in/IntroductionOrganicFarming" target="_blank" class="md:col-span-2 relative overflow-hidden rounded-[2rem] bg-slate-800 group h-[400px] block cursor-pointer">
                <img src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=2670&auto=format&fit=crop" class="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" />
                <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
                <div class="absolute bottom-0 left-0 p-8 max-w-xl text-white">
                    <span class="text-tertiary-fixed font-bold text-xs uppercase tracking-widest mb-2 block" data-i18n="edu_featured">Featured Guide</span>
                    <h2 class="font-headline text-3xl font-bold mb-3" data-i18n="edu_feat_title">Introduction to Organic Farming</h2>
                    <p class="text-white/80 line-clamp-2" data-i18n="edu_feat_desc">Master the fundamental principles of regenerative agriculture and safeguard your soil ecosystem.</p>
                </div>
            </a>
            
            <div class="bg-secondary-container dark:bg-slate-800 rounded-[2rem] p-8 flex flex-col justify-between">
                <div>
                    <span class="material-symbols-outlined text-4xl text-on-secondary-container dark:text-emerald-400 mb-4">emoji_objects</span>
                    <h3 class="font-headline text-2xl font-bold text-on-secondary-container dark:text-emerald-100 mb-4" data-i18n="edu_tips_title">Tip of the Day</h3>
                    <p class="text-on-secondary-container/90 dark:text-slate-300 italic" data-i18n="edu_tips_desc">"Mulching between rows can reduce water evaporation by up to 35%, while enriching soil microbes."</p>
                </div>
            </div>
        </div>

        <!-- YouTube Video Tutorials -->
        <div class="mb-20">
            <h3 class="font-headline text-3xl font-bold text-primary dark:text-emerald-400 mb-8 flex items-center gap-3">
                <span class="material-symbols-outlined text-4xl">video_library</span>
                <span data-i18n="edu_yt_title">Essential Video Tutorials</span>
            </h3>
            <div class="flex overflow-x-auto gap-6 pb-6 snap-x" style="scrollbar-width: none;">
                <!-- Channel 1 -->
                <a href="https://youtube.com/@indianfarmer?si=Nfy3msu-ritrEWdL" target="_blank" class="min-w-[300px] snap-center bg-surface-container-low dark:bg-slate-800 rounded-3xl p-4 hover:-translate-y-2 hover:shadow-xl transition-all group border border-outline-variant/10 cursor-pointer block">
                    <img src="./assets/farmer_tablet.png" class="w-full h-40 object-cover rounded-2xl mb-4 group-hover:scale-[1.02] transition-transform" alt="Indian Farmer">
                    <h4 class="font-bold text-lg text-primary dark:text-emerald-100 mb-1">Indian Farmer</h4>
                    <p class="text-xs text-on-surface-variant flex items-center gap-1"><span class="material-symbols-outlined text-red-500 text-sm">smart_display</span> YouTube Channel</p>
                </a>
                <!-- Channel 2 -->
                <a href="https://youtube.com/@hellokisaan?si=oDwXLcwVB6LHGsIQ" target="_blank" class="min-w-[300px] snap-center bg-surface-container-low dark:bg-slate-800 rounded-3xl p-4 hover:-translate-y-2 hover:shadow-xl transition-all group border border-outline-variant/10 cursor-pointer block">
                    <img src="https://images.unsplash.com/photo-1605000797499-95a51c5269ae?q=80&w=600&auto=format&fit=crop" class="w-full h-40 object-cover rounded-2xl mb-4 group-hover:scale-[1.02] transition-transform" alt="Hello Kisaan">
                    <h4 class="font-bold text-lg text-primary dark:text-emerald-100 mb-1">Hello Kisaan</h4>
                    <p class="text-xs text-on-surface-variant flex items-center gap-1"><span class="material-symbols-outlined text-red-500 text-sm">smart_display</span> YouTube Channel</p>
                </a>
                <!-- Channel 3 -->
                <a href="https://youtube.com/@technicalfarming?si=W_4wg8m-VAJRH-VK" target="_blank" class="min-w-[300px] snap-center bg-surface-container-low dark:bg-slate-800 rounded-3xl p-4 hover:-translate-y-2 hover:shadow-xl transition-all group border border-outline-variant/10 cursor-pointer block">
                    <img src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=600&auto=format&fit=crop" class="w-full h-40 object-cover rounded-2xl mb-4 group-hover:scale-[1.02] transition-transform" alt="Technical Farming">
                    <h4 class="font-bold text-lg text-primary dark:text-emerald-100 mb-1">Technical Farming</h4>
                    <p class="text-xs text-on-surface-variant flex items-center gap-1"><span class="material-symbols-outlined text-red-500 text-sm">smart_display</span> YouTube Channel</p>
                </a>
                <!-- Channel 4 -->
                <a href="https://youtube.com/@discoveragriculture?si=dxlLxcnjvCr0UOBK" target="_blank" class="min-w-[300px] snap-center bg-surface-container-low dark:bg-slate-800 rounded-3xl p-4 hover:-translate-y-2 hover:shadow-xl transition-all group border border-outline-variant/10 cursor-pointer block">
                    <img src="./assets/agri.jpg" class="w-full h-40 object-cover rounded-2xl mb-4 group-hover:scale-[1.02] transition-transform" alt="Discover Agriculture">
                    <h4 class="font-bold text-lg text-primary dark:text-emerald-100 mb-1">Discover Agriculture</h4>
                    <p class="text-xs text-on-surface-variant flex items-center gap-1"><span class="material-symbols-outlined text-red-500 text-sm">smart_display</span> YouTube Channel</p>
                </a>
                <!-- Channel 5 -->
                <a href="https://youtube.com/@bosswallahfarminghindi?si=vCH4d-NbfSPpnRBl" target="_blank" class="min-w-[300px] snap-center bg-surface-container-low dark:bg-slate-800 rounded-3xl p-4 hover:-translate-y-2 hover:shadow-xl transition-all group border border-outline-variant/10 cursor-pointer block">
                    <img src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=600&auto=format&fit=crop" class="w-full h-40 object-cover rounded-2xl mb-4 group-hover:scale-[1.02] transition-transform" alt="Boss Wallah Farming Hindi">
                    <h4 class="font-bold text-lg text-primary dark:text-emerald-100 mb-1">Boss Wallah Farming Hindi</h4>
                    <p class="text-xs text-on-surface-variant flex items-center gap-1"><span class="material-symbols-outlined text-red-500 text-sm">smart_display</span> YouTube Channel</p>
                </a>
                <!-- Channel 6 -->
                <a href="https://youtube.com/@krishijankar?si=C8CFTUwdkjpgE0F-" target="_blank" class="min-w-[300px] snap-center bg-surface-container-low dark:bg-slate-800 rounded-3xl p-4 hover:-translate-y-2 hover:shadow-xl transition-all group border border-outline-variant/10 cursor-pointer block">
                    <img src="https://images.unsplash.com/photo-1605371924599-2d0365da1ae0?q=80&w=600&auto=format&fit=crop" class="w-full h-40 object-cover rounded-2xl mb-4 group-hover:scale-[1.02] transition-transform" alt="Krishi Jankar">
                    <h4 class="font-bold text-lg text-primary dark:text-emerald-100 mb-1">Krishi Jankar</h4>
                    <p class="text-xs text-on-surface-variant flex items-center gap-1"><span class="material-symbols-outlined text-red-500 text-sm">smart_display</span> YouTube Channel</p>
                </a>
            </div>
        </div>

        <!-- Telegram Channels -->
        <div>
            <h3 class="font-headline text-3xl font-bold text-primary dark:text-emerald-400 mb-8 flex items-center gap-3">
                <span class="material-symbols-outlined text-4xl">forum</span>
                <span data-i18n="edu_tg_title">Join Our Telegram Communities</span>
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <a href="https://telegram.me/s/OnlineAgricultureApp?before=5451" target="_blank" class="bg-surface-container-low dark:bg-slate-800 p-8 rounded-3xl !border-0 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer flex items-center gap-6">
                    <div class="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center shrink-0">
                        <span class="material-symbols-outlined text-white text-3xl">send</span>
                    </div>
                    <div>
                        <h4 class="font-headline text-xl font-bold text-primary dark:text-emerald-100 mb-1" data-i18n="edu_tg_main">TechAgro Main Channel</h4>
                        <p class="text-on-surface-variant dark:text-slate-400 text-sm leading-relaxed" data-i18n="edu_tg_main_desc">Daily updates, weather alerts, and official announcements.</p>
                        <p class="text-blue-500 dark:text-blue-400 font-bold text-sm mt-2 flex items-center gap-1 group-hover:underline">
                            <span data-i18n="edu_tg_join">Join Group</span> <span class="material-symbols-outlined text-sm">arrow_forward</span>
                        </p>
                    </div>
                </a>
                
                <a href="https://share.google/FzpV5Fk3WhD7q1KcD" target="_blank" class="bg-surface-container-low dark:bg-slate-800 p-8 rounded-3xl !border-0 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer flex items-center gap-6">
                    <div class="w-16 h-16 bg-blue-400 rounded-full flex items-center justify-center shrink-0">
                        <span class="material-symbols-outlined text-white text-3xl">group</span>
                    </div>
                    <div>
                        <h4 class="font-headline text-xl font-bold text-primary dark:text-emerald-100 mb-1" data-i18n="edu_tg_discuss">Farmers Discussion Forum</h4>
                        <p class="text-on-surface-variant dark:text-slate-400 text-sm leading-relaxed" data-i18n="edu_tg_discuss_desc">Peer-to-peer advice, crop sharing, and community support.</p>
                        <p class="text-blue-500 dark:text-blue-400 font-bold text-sm mt-2 flex items-center gap-1 group-hover:underline">
                            <span data-i18n="edu_tg_join">Join Group</span> <span class="material-symbols-outlined text-sm">arrow_forward</span>
                        </p>
                    </div>
                </a>
            </div>
        </div>
    </div>
  `,

    solutions: `
    <div class="page-enter pt-12 pb-24 px-6 max-w-7xl mx-auto">
        <div class="text-center mb-16">
            <h2 class="font-headline text-4xl md:text-5xl font-extrabold text-primary dark:text-emerald-400 mb-4 tracking-tight" data-i18n="sol_title">Ecosystem Capabilities</h2>
            <p class="text-on-surface-variant dark:text-slate-300 max-w-2xl mx-auto text-lg" data-i18n="sol_desc">Advanced tools designed to solve complex challenges with surgical accuracy.</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <a href="#/ai-crop-hub" class="block bg-surface-container dark:bg-slate-800 p-8 rounded-3xl !border-0 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer">
                <div class="flex justify-between items-start">
                    <span class="material-symbols-outlined text-4xl text-tertiary dark:text-emerald-400 mb-6">psychology</span>
                    <span class="material-symbols-outlined text-outline-variant opacity-0 group-hover:opacity-100 transition-opacity">arrow_outward</span>
                </div>
                <h4 class="font-headline text-xl font-bold text-primary dark:text-emerald-100 mb-3" data-i18n="sol_card1_title">AI Crop Suggestions</h4>
                <p class="text-on-surface-variant dark:text-slate-400 text-sm leading-relaxed" data-i18n="sol_card1_desc">Utilize localized models to determine resilient crop rotations for your specific soil.</p>
            </a>
            <a href="#/soil-health" class="block bg-surface-container dark:bg-slate-800 p-8 rounded-3xl !border-0 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer">
                <div class="flex justify-between items-start">
                    <span class="material-symbols-outlined text-4xl text-tertiary dark:text-emerald-400 mb-6">sensors</span>
                    <span class="material-symbols-outlined text-outline-variant opacity-0 group-hover:opacity-100 transition-opacity">arrow_outward</span>
                </div>
                <h4 class="font-headline text-xl font-bold text-primary dark:text-emerald-100 mb-3" data-i18n="sol_card2_title">Soil Health Dashboard</h4>
                <p class="text-on-surface-variant dark:text-slate-400 text-sm leading-relaxed" data-i18n="sol_card2_desc">Visualizing nitrogen, phosphorus, and potassium levels via subterranean IoT sensors.</p>
            </a>
            <a href="#/smart-irrigation" class="block bg-surface-container dark:bg-slate-800 p-8 rounded-3xl !border-0 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer">
                <div class="flex justify-between items-start">
                    <span class="material-symbols-outlined text-4xl text-blue-500 mb-6">water_drop</span>
                    <span class="material-symbols-outlined text-outline-variant opacity-0 group-hover:opacity-100 transition-opacity">arrow_outward</span>
                </div>
                <h4 class="font-headline text-xl font-bold text-primary dark:text-emerald-100 mb-3" data-i18n="sol_card3_title">Smart Irrigation</h4>
                <p class="text-on-surface-variant dark:text-slate-400 text-sm leading-relaxed" data-i18n="sol_card3_desc">Automated drip systems that respond to evapotranspiration rates automatically.</p>
            </a>
        </div>
    </div>
  `,

    contact: `
    <div class="page-enter bg-surface-container-low dark:bg-slate-900 py-24 min-h-[85vh]">
        <div class="max-w-7xl mx-auto px-6">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-20">
                <div>
                    <h2 class="text-4xl font-headline font-extrabold text-primary dark:text-emerald-400 mb-4" data-i18n="contact_title">Get in Touch</h2>
                    <p class="text-on-surface-variant dark:text-slate-300 mb-12 max-w-md" data-i18n="contact_desc">Have a question about our technology? Our team is ready to support your journey.</p>
                    <form class="space-y-6" onsubmit="event.preventDefault(); alert('Message sent successfully!');">
                        <div>
                            <label class="block text-xs font-bold font-label uppercase tracking-widest text-primary dark:text-emerald-300 mb-2" data-i18n="contact_name">Full Name</label>
                            <input class="w-full bg-surface-container-lowest dark:bg-slate-800 border-none rounded-xl p-4 focus:ring-2 focus:ring-primary dark:text-white" required type="text" pattern="^[a-zA-Z ]+$" title="Numbers are not allowed in name" oninvalid="this.setCustomValidity('Numbers are not allowed in name')" oninput="this.setCustomValidity('')" />
                        </div>
                        <div>
                            <label class="block text-xs font-bold font-label uppercase tracking-widest text-primary dark:text-emerald-300 mb-2" data-i18n="contact_email">Email Address</label>
                            <input class="w-full bg-surface-container-lowest dark:bg-slate-800 border-none rounded-xl p-4 focus:ring-2 focus:ring-primary dark:text-white" required type="email" />
                        </div>
                        <div>
                            <label class="block text-xs font-bold font-label uppercase tracking-widest text-primary dark:text-emerald-300 mb-2" data-i18n="contact_msg">Message</label>
                            <textarea class="w-full bg-surface-container-lowest dark:bg-slate-800 border-none rounded-xl p-4 focus:ring-2 focus:ring-primary dark:text-white h-32" required></textarea>
                        </div>
                        <button class="bg-primary hover:bg-primary-container text-white px-8 py-4 rounded-xl font-bold shadow-lg transition-colors flex items-center gap-2" type="submit">
                            <span data-i18n="contact_submit">Send Message</span>
                            <span class="material-symbols-outlined text-sm">send</span>
                        </button>
                    </form>
                </div>
                <div class="flex flex-col justify-center gap-8 h-full">
                    <div class="bg-surface-container-lowest dark:bg-slate-800 p-8 rounded-[2rem] shadow-sm group hover:shadow-xl transition-all duration-500 overflow-hidden relative border border-outline-variant/10 dark:border-slate-700">
                        <div class="absolute -right-20 -top-20 w-40 h-40 bg-primary-fixed/20 dark:bg-emerald-500/10 blur-3xl rounded-full"></div>
                        
                        <div class="flex items-start gap-6 mb-6 relative z-10">
                            <div class="w-14 h-14 bg-emerald-100 dark:bg-emerald-900/50 rounded-2xl flex items-center justify-center shrink-0 shadow-inner">
                                <span class="material-symbols-outlined text-emerald-600 dark:text-emerald-400 text-3xl">location_on</span>
                            </div>
                            <div>
                                <h5 class="font-headline font-extrabold text-2xl text-primary dark:text-emerald-100 mb-2" data-i18n="contact_hq">Project Location</h5>
                                <p class="text-on-surface-variant dark:text-slate-400 font-medium leading-relaxed">Nilanga, Latur District,<br/>Maharashtra, India – 413521</p>
                            </div>
                        </div>
                        
                        <div class="w-full h-64 rounded-2xl overflow-hidden shadow-inner border border-outline-variant/20 dark:border-slate-700 relative z-10 mb-4 opacity-90 group-hover:opacity-100 transition-opacity">
                            <iframe 
                                src="https://www.google.com/maps?q=Nilanga,+Latur+413521,+Maharashtra,+India&output=embed" 
                                width="100%" 
                                height="100%" 
                                style="border:0;" 
                                allowfullscreen="" 
                                loading="lazy" 
                                referrerpolicy="no-referrer-when-downgrade">
                            </iframe>
                        </div>
                        <p class="text-xs text-slate-500 dark:text-slate-400 font-medium flex items-start gap-2 relative z-10">
                            <span class="material-symbols-outlined text-sm shrink-0">info</span>
                            <span data-i18n="contact_hq_desc">This project is designed and tested considering real agricultural conditions in Maharashtra.</span>
                        </p>
                    </div>
                </div>
            </div>

            <!-- Developers Section -->
            <div class="mt-32 border-t border-outline-variant/20 dark:border-slate-800 pt-20 pb-10">
                <div class="text-center mb-16">
                    <span class="inline-block px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-900 dark:bg-emerald-900/60 dark:text-emerald-200 font-label font-bold text-xs uppercase tracking-widest mb-4">The Team</span>
                    <h3 class="text-4xl font-headline font-extrabold text-primary dark:text-emerald-400">Developed By</h3>
                    <p class="text-on-surface-variant dark:text-slate-400 mt-4 max-w-xl mx-auto">Meet the agricultural tech enthusiasts and engineers who brought this platform to life.</p>
                </div>
                
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    <!-- Developer 1 -->
                    <div class="bg-surface-container-lowest dark:bg-slate-800 p-8 rounded-[2rem] shadow-sm text-center group hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-outline-variant/10">
                        <div class="w-28 h-28 mx-auto bg-emerald-100 rounded-full overflow-hidden mb-5 shadow-inner ring-4 ring-emerald-50 dark:ring-slate-700">
                            <img src="./assets/suraj.jpeg" class="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500" />
                        </div>
                        <h4 class="font-bold text-xl text-primary dark:text-emerald-100 mb-6">Suraj Prajapati</h4>
                        
                        <div class="flex justify-center gap-4">
                            <a href="https://www.linkedin.com/in/suraj-prajapati-995ba5334" target="_blank" class="w-12 h-12 rounded-full bg-surface hover:bg-emerald-50 dark:bg-slate-700 dark:hover:bg-slate-600 flex items-center justify-center transition-colors shadow-sm group/btn">
                                <img src="https://cdn-icons-png.flaticon.com/512/174/174857.png" class="w-6 h-6 opacity-70 group-hover/btn:opacity-100 transition-opacity" alt="LinkedIn" />
                            </a>
                            <a href="https://github.com/surajprajapati05" target="_blank" class="w-12 h-12 rounded-full bg-surface hover:bg-emerald-50 dark:bg-slate-700 dark:hover:bg-slate-600 flex items-center justify-center transition-colors shadow-sm group/btn">
                                <img src="https://cdn-icons-png.flaticon.com/512/25/25231.png" class="w-6 h-6 opacity-70 group-hover/btn:opacity-100 transition-opacity dark:invert" alt="GitHub" />
                            </a>
                        </div>
                    </div>
                    
                    <!-- Developer 2 -->
                    <div class="bg-surface-container-lowest dark:bg-slate-800 p-8 rounded-[2rem] shadow-sm text-center group hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-outline-variant/10">
                        <div class="w-28 h-28 mx-auto bg-emerald-100 rounded-full overflow-hidden mb-5 shadow-inner ring-4 ring-emerald-50 dark:ring-slate-700">
                            <img src="./assets/sam.jpeg" class="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500" />
                        </div>
                        <h4 class="font-bold text-xl text-primary dark:text-emerald-100 mb-6">Samruddhi Shinde</h4>
                        
                        <div class="flex justify-center gap-4">
                            <a href="#" target="_blank" class="w-12 h-12 rounded-full bg-surface hover:bg-emerald-50 dark:bg-slate-700 dark:hover:bg-slate-600 flex items-center justify-center transition-colors shadow-sm group/btn">
                                <img src="https://cdn-icons-png.flaticon.com/512/174/174857.png" class="w-6 h-6 opacity-70 group-hover/btn:opacity-100 transition-opacity" alt="LinkedIn" />
                            </a>
                            <a href="#" target="_blank" class="w-12 h-12 rounded-full bg-surface hover:bg-emerald-50 dark:bg-slate-700 dark:hover:bg-slate-600 flex items-center justify-center transition-colors shadow-sm group/btn">
                                <img src="https://cdn-icons-png.flaticon.com/512/25/25231.png" class="w-6 h-6 opacity-70 group-hover/btn:opacity-100 transition-opacity dark:invert" alt="GitHub" />
                            </a>
                        </div>
                    </div>
                    
                    <!-- Developer 3 -->
                    <div class="bg-surface-container-lowest dark:bg-slate-800 p-8 rounded-[2rem] shadow-sm text-center group hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-outline-variant/10">
                        <div class="w-28 h-28 mx-auto bg-emerald-100 rounded-full overflow-hidden mb-5 shadow-inner ring-4 ring-emerald-50 dark:ring-slate-700">
                            <img src="./assets/vivek.jpeg" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        </div>
                        <h4 class="font-bold text-xl text-primary dark:text-emerald-100 mb-6">Vivek Pethkar</h4>
                        
                        <div class="flex justify-center gap-4">
                            <a href="https://www.linkedin.com/in/vivek-pethkar-357441335?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" class="w-12 h-12 rounded-full bg-surface hover:bg-emerald-50 dark:bg-slate-700 dark:hover:bg-slate-600 flex items-center justify-center transition-colors shadow-sm group/btn">
                                <img src="https://cdn-icons-png.flaticon.com/512/174/174857.png" class="w-6 h-6 opacity-70 group-hover/btn:opacity-100 transition-opacity" alt="LinkedIn" />
                            </a>
                            <a href="#" target="_blank" class="w-12 h-12 rounded-full bg-surface hover:bg-emerald-50 dark:bg-slate-700 dark:hover:bg-slate-600 flex items-center justify-center transition-colors shadow-sm group/btn">
                                <img src="https://cdn-icons-png.flaticon.com/512/25/25231.png" class="w-6 h-6 opacity-70 group-hover/btn:opacity-100 transition-opacity dark:invert" alt="GitHub" />
                            </a>
                        </div>
                    </div>
                    
                    <!-- Developer 4 -->
                    <div class="bg-surface-container-lowest dark:bg-slate-800 p-8 rounded-[2rem] shadow-sm text-center group hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-outline-variant/10">
                        <div class="w-28 h-28 mx-auto bg-emerald-100 rounded-full overflow-hidden mb-5 shadow-inner ring-4 ring-emerald-50 dark:ring-slate-700">
                            <img src="./assets/kushal.jpeg" class="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500" />
                        </div>
                        <h4 class="font-bold text-xl text-primary dark:text-emerald-100 mb-6">Kushal Pawar</h4>
                        
                        <div class="flex justify-center gap-4">
                            <a href="https://www.linkedin.com/in/kushal-pawar-862975198?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" class="w-12 h-12 rounded-full bg-surface hover:bg-emerald-50 dark:bg-slate-700 dark:hover:bg-slate-600 flex items-center justify-center transition-colors shadow-sm group/btn">
                                <img src="https://cdn-icons-png.flaticon.com/512/174/174857.png" class="w-6 h-6 opacity-70 group-hover/btn:opacity-100 transition-opacity" alt="LinkedIn" />
                            </a>
                            <a href="#" target="_blank" class="w-12 h-12 rounded-full bg-surface hover:bg-emerald-50 dark:bg-slate-700 dark:hover:bg-slate-600 flex items-center justify-center transition-colors shadow-sm group/btn">
                                <img src="https://cdn-icons-png.flaticon.com/512/25/25231.png" class="w-6 h-6 opacity-70 group-hover/btn:opacity-100 transition-opacity dark:invert" alt="GitHub" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  `,

    login: `
    <div class="page-enter min-h-[85vh] flex items-center justify-center py-20 px-6">
        <div class="max-w-md w-full bg-surface-container-lowest dark:bg-slate-800 p-10 rounded-[2rem] shadow-2xl border border-outline-variant/10 dark:border-slate-700 relative overflow-hidden">
            <div class="absolute -top-10 -right-10 w-32 h-32 bg-primary-fixed/30 dark:bg-emerald-500/10 blur-2xl rounded-full"></div>
            
            <div class="text-center mb-10 relative z-10">
                <span class="material-symbols-outlined text-4xl text-primary dark:text-emerald-400 mb-2">eco</span>
                <h2 class="font-headline text-3xl font-extrabold text-primary dark:text-emerald-100" data-i18n="login_title">Welcome Back</h2>
                <p class="text-on-surface-variant dark:text-slate-400 mt-2" data-i18n="login_desc">Enter your credentials to access the dashboard.</p>
            </div>
            
            <form class="space-y-5 relative z-10" onsubmit="event.preventDefault(); window.location.hash = '#/dashboard';">
                <div>
                    <label class="block text-xs font-bold uppercase tracking-wide text-primary dark:text-emerald-300 mb-1" data-i18n="login_email">Email</label>
                    <div class="relative">
                        <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">mail</span>
                        <input type="email" value="farmer@techagro.com" required class="w-full bg-surface dark:bg-slate-900 border-none rounded-xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-primary dark:text-white transition-all"/>
                    </div>
                </div>
                <div>
                    <label class="block text-xs font-bold uppercase tracking-wide text-primary dark:text-emerald-300 mb-1" data-i18n="login_pass">Password</label>
                    <div class="relative">
                        <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">lock</span>
                        <input type="password" value="password" required class="w-full bg-surface dark:bg-slate-900 border-none rounded-xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-primary dark:text-white transition-all"/>
                    </div>
                </div>
                <div class="flex justify-between items-center text-sm pt-2">
                    <label class="flex items-center gap-2 text-on-surface-variant dark:text-slate-300 cursor-pointer">
                        <input type="checkbox" class="rounded text-primary focus:ring-primary bg-surface dark:bg-slate-900 border-none" checked />
                        <span data-i18n="login_remember">Remember me</span>
                    </label>
                    <a href="#" class="text-primary dark:text-emerald-400 font-bold hover:underline" data-i18n="login_forgot">Forgot?</a>
                </div>
                <button type="submit" class="w-full bg-primary hover:bg-primary-container dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white font-bold py-3.5 rounded-xl mt-6 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center gap-2">
                    <span data-i18n="login_btn">Sign In</span>
                    <span class="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
            </form>
        </div>
    </div>
  `,

    dashboard: `
    <div class="page-enter bg-surface-container-low dark:bg-slate-900 min-h-[90vh] py-12 px-6">
        <div class="max-w-7xl mx-auto">
            <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
                <div>
                    <h1 class="font-headline text-3xl font-extrabold text-primary dark:text-emerald-400" data-i18n="dash_welcome">Farm Analytics Overview</h1>
                    <p class="text-on-surface-variant dark:text-slate-400 mt-1" data-i18n="dash_sub">Real-time data from Sector 7 and 9.</p>
                </div>
                <button class="bg-white dark:bg-slate-800 text-primary dark:text-emerald-400 px-4 py-2 rounded-lg font-bold shadow-sm flex items-center gap-2">
                    <span class="material-symbols-outlined">download</span>
                    <span data-i18n="dash_export">Export Data</span>
                </button>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <!-- Stat Card 1 -->
                <div class="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-none border border-transparent dark:border-slate-700">
                    <div class="flex items-center gap-3 mb-2">
                        <div class="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center text-emerald-700 dark:text-emerald-300">
                            <span class="material-symbols-outlined">water_drop</span>
                        </div>
                        <span class="text-sm font-bold text-outline dark:text-slate-400" data-i18n="dash_moisture">Soil Moisture</span>
                    </div>
                    <div class="flex items-end gap-2">
                        <h3 class="text-3xl font-bold text-on-surface dark:text-white">42%</h3>
                        <span class="text-sm text-tertiary dark:text-emerald-400 font-bold mb-1">+2%</span>
                    </div>
                    <div class="w-full bg-slate-100 dark:bg-slate-700 h-1.5 mt-4 rounded-full overflow-hidden">
                        <div class="bg-emerald-500 h-full w-[42%]"></div>
                    </div>
                </div>

                <!-- Stat Card 2 -->
                <div class="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-none border border-transparent dark:border-slate-700">
                    <div class="flex items-center gap-3 mb-2">
                        <div class="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-blue-700 dark:text-blue-300">
                            <span class="material-symbols-outlined">thermostat</span>
                        </div>
                        <span class="text-sm font-bold text-outline dark:text-slate-400" data-i18n="dash_temp">Temperature</span>
                    </div>
                    <div class="flex items-end gap-2">
                        <h3 class="text-3xl font-bold text-on-surface dark:text-white">24°C</h3>
                        <span class="text-sm text-tertiary dark:text-emerald-400 font-bold mb-1">Optimal</span>
                    </div>
                    <div class="w-full bg-slate-100 dark:bg-slate-700 h-1.5 mt-4 rounded-full overflow-hidden">
                        <div class="bg-blue-500 h-full w-[60%]"></div>
                    </div>
                </div>

                <!-- Stat Card 3 -->
                <div class="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-none border border-transparent dark:border-slate-700">
                    <div class="flex items-center gap-3 mb-2">
                        <div class="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900 flex items-center justify-center text-amber-700 dark:text-amber-300">
                            <span class="material-symbols-outlined">wb_sunny</span>
                        </div>
                        <span class="text-sm font-bold text-outline dark:text-slate-400" data-i18n="dash_light">Light Intensity</span>
                    </div>
                    <div class="flex items-end gap-2">
                        <h3 class="text-3xl font-bold text-on-surface dark:text-white">8.5k</h3>
                        <span class="text-sm font-bold mb-1 text-on-surface-variant dark:text-slate-300">Lux</span>
                    </div>
                    <div class="w-full bg-slate-100 dark:bg-slate-700 h-1.5 mt-4 rounded-full overflow-hidden">
                        <div class="bg-amber-500 h-full w-[85%]"></div>
                    </div>
                </div>

                <!-- Stat Card 4 -->
                <div class="bg-primary dark:bg-emerald-800 p-6 rounded-2xl shadow-lg relative overflow-hidden group hover:-translate-y-1 transition-transform cursor-pointer">
                    <div class="absolute -right-6 -bottom-6 w-24 h-24 bg-white/10 rounded-full blur-xl group-hover:scale-150 transition-transform"></div>
                    <div class="relative z-10 flex flex-col h-full justify-between">
                        <div class="flex justify-between items-start">
                            <span class="material-symbols-outlined text-white text-3xl">psychology</span>
                            <span class="bg-white/20 px-2 py-1 flex items-center gap-1 rounded text-[10px] text-white font-bold uppercase tracking-wider"><span class="w-1.5 h-1.5 bg-tertiary-fixed rounded-full animate-pulse"></span> <span data-i18n="dash_ai_status">AI Active</span></span>
                        </div>
                        <div class="mt-4">
                            <p class="text-emerald-100 text-sm mb-1" data-i18n="dash_ai_rec">AI Recommendation</p>
                            <p class="text-white font-bold" data-i18n="dash_ai_action">Increase irrigation by 10% in Sector 9</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <!-- Large Chart Placeholder -->
                <div class="lg:col-span-2 bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-transparent dark:border-slate-700 min-h-[300px] flex flex-col justify-center items-center text-center">
                    <span class="material-symbols-outlined text-6xl text-surface-dim dark:text-slate-600 mb-4">bar_chart</span>
                    <p class="text-on-surface-variant dark:text-slate-400 font-bold" data-i18n="dash_chart_ph">Interactive Yield Chart will load here.</p>
                </div>
                <!-- Action Feed -->
                <div class="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-transparent dark:border-slate-700">
                    <h3 class="font-headline font-bold text-lg text-primary dark:text-emerald-400 mb-6" data-i18n="dash_feed">Recent Events</h3>
                    <div class="space-y-6">
                        <div class="flex gap-4">
                            <div class="w-2 h-2 mt-2 rounded-full bg-emerald-500 shrink-0"></div>
                            <div>
                                <p class="text-sm font-bold text-on-surface dark:text-white">Pump 2 Activated</p>
                                <p class="text-xs text-on-surface-variant dark:text-slate-400">10 mins ago</p>
                            </div>
                        </div>
                        <div class="flex gap-4">
                            <div class="w-2 h-2 mt-2 rounded-full bg-amber-500 shrink-0"></div>
                            <div>
                                <p class="text-sm font-bold text-on-surface dark:text-white">High Temp Alert in Greenhouse B</p>
                                <p class="text-xs text-on-surface-variant dark:text-slate-400">45 mins ago</p>
                            </div>
                        </div>
                        <div class="flex gap-4">
                            <div class="w-2 h-2 mt-2 rounded-full bg-blue-500 shrink-0"></div>
                            <div>
                                <p class="text-sm font-bold text-on-surface dark:text-white">Daily sync completed</p>
                                <p class="text-xs text-on-surface-variant dark:text-slate-400">2 hours ago</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  `,

    aiCropHub: `
    <div class="page-enter pt-8 pb-24 px-6 max-w-7xl mx-auto min-h-screen">
        <a href="#/solutions" class="inline-flex items-center gap-2 text-sm font-bold text-outline hover:text-primary dark:hover:text-emerald-400 transition-colors mb-6 group">
            <span class="material-symbols-outlined text-lg group-hover:-translate-x-1 transition-transform">arrow_back</span>
            <span data-i18n="ai_hub_back">Back to Solutions</span>
        </a>
        
        <!-- Hero Section -->
        <div class="mb-16">
            <h1 class="font-headline text-4xl md:text-5xl font-extrabold text-primary dark:text-emerald-400 mb-4 tracking-tight flex items-center gap-4">
                <span class="material-symbols-outlined text-5xl">psychology</span>
                <span data-i18n="ai_hub_title">AI Crop Intelligence Hub</span>
            </h1>
            <p class="text-on-surface-variant dark:text-slate-300 text-lg max-w-3xl leading-relaxed" data-i18n="ai_hub_subtitle">Smart recommendations for optimal farming decisions based on dynamic logic models.</p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            <!-- Form Section -->
            <div class="bg-surface-container dark:bg-slate-800 p-8 rounded-3xl !border-0 shadow-sm relative overflow-hidden">
                <div class="absolute -top-10 -right-10 w-32 h-32 bg-primary-fixed/30 dark:bg-emerald-500/10 blur-2xl rounded-full z-0 pointer-events-none"></div>
                <h3 class="font-headline text-2xl font-bold text-primary dark:text-emerald-100 mb-6 relative z-10" data-i18n="ai_form_title">Get Crop Recommendation</h3>
                
                <form id="aiCropForm" class="space-y-6 relative z-10" onsubmit="event.preventDefault(); window.techAgroApp.handleAIFormSubmit();">
                    <div>
                        <label class="block text-xs font-bold uppercase tracking-wide text-primary dark:text-emerald-300 mb-2" data-i18n="ai_label_soil">Soil Type</label>
                        <select id="aiSoilType" required class="w-full bg-surface-container-lowest dark:bg-slate-900 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary dark:text-white transition-all cursor-pointer">
                            <option value="" disabled selected data-i18n="ai_opt_sel_soil">Select soil type...</option>
                            <option value="sandy" data-i18n="ai_opt_sandy">Sandy Soil</option>
                            <option value="clay" data-i18n="ai_opt_clay">Clay Soil</option>
                            <option value="loamy" data-i18n="ai_opt_loamy">Loamy Soil</option>
                            <option value="alluvial" data-i18n="ai_opt_alluv">Alluvial Soil</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-xs font-bold uppercase tracking-wide text-primary dark:text-emerald-300 mb-2" data-i18n="ai_label_loc">Climate/Location</label>
                        <select id="aiLocation" required class="w-full bg-surface-container-lowest dark:bg-slate-900 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary dark:text-white transition-all cursor-pointer">
                            <option value="" disabled selected data-i18n="ai_opt_sel_loc">Select climate...</option>
                            <option value="arid" data-i18n="ai_opt_arid">Arid / Dry</option>
                            <option value="tropical" data-i18n="ai_opt_trop">Tropical / Humid</option>
                            <option value="temperate" data-i18n="ai_opt_temp">Temperate</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-xs font-bold uppercase tracking-wide text-primary dark:text-emerald-300 mb-2" data-i18n="ai_label_season">Season</label>
                        <select id="aiSeason" required class="w-full bg-surface-container-lowest dark:bg-slate-900 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary dark:text-white transition-all cursor-pointer">
                            <option value="" disabled selected data-i18n="ai_opt_sel_season">Select season...</option>
                            <option value="kharif" data-i18n="ai_opt_kharif">Monsoon / Kharif (Jun-Oct)</option>
                            <option value="rabi" data-i18n="ai_opt_rabi">Winter / Rabi (Nov-Apr)</option>
                            <option value="zaid" data-i18n="ai_opt_zaid">Summer / Zaid (Mar-Jun)</option>
                        </select>
                    </div>
                    <button type="submit" class="w-full bg-gradient-to-br from-primary to-primary-container text-white font-bold py-4 rounded-xl mt-4 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center gap-2 group">
                        <span class="material-symbols-outlined text-xl group-hover:rotate-12 transition-transform">model_training</span>
                        <span data-i18n="ai_btn_get">Analyze & Predict</span>
                    </button>
                </form>
            </div>

            <!-- Result Section -->
            <div id="aiResultWrapper" class="relative flex items-center justify-center min-h-[300px]">
                <div id="aiResultPlaceholder" class="text-center text-outline-variant dark:text-slate-500 absolute transition-opacity duration-300">
                    <span class="material-symbols-outlined text-6xl mb-2 opacity-50">data_exploration</span>
                    <p data-i18n="ai_res_placeholder">Submit details to view tailored AI recommendations.</p>
                </div>
                
                <div id="aiResultCard" class="opacity-0 scale-95 pointer-events-none absolute w-full bg-gradient-to-br from-primary to-emerald-900 dark:from-slate-800 dark:to-slate-900 p-8 rounded-3xl !border-0 text-white dark:text-slate-100 shadow-2xl overflow-hidden transition-all duration-500">
                    <div class="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl z-0 pointer-events-none"></div>
                    <div class="relative z-10">
                        <div class="flex items-center gap-2 mb-4">
                            <span class="material-symbols-outlined text-tertiary-fixed">verified</span>
                            <span class="text-xs font-bold uppercase tracking-widest text-tertiary-fixed border-b border-white/20 pb-1" data-i18n="ai_res_badge">AI Processed Complete</span>
                        </div>
                        
                        <h4 class="font-headline text-3xl font-bold mb-1" id="aiCropName">--</h4>
                        <p class="text-emerald-300 font-medium mb-4" id="aiCropAlias">--</p>
                        <div class="space-y-4 mt-6">
                            <div class="bg-black/20 p-4 rounded-xl">
                                <p class="text-xs font-bold uppercase tracking-widest text-emerald-300 mb-1" data-i18n="ai_res_reason">Why this crop?</p>
                                <p class="text-sm leading-relaxed" id="aiCropReason">--</p>
                            </div>
                            <div class="bg-black/20 p-4 rounded-xl">
                                <p class="text-xs font-bold uppercase tracking-widest text-emerald-300 mb-1" data-i18n="ai_res_tips">Smart Tips</p>
                                <p class="text-sm leading-relaxed flex items-start gap-2">
                                    <span class="material-symbols-outlined text-base text-tertiary-fixed mt-0.5 shrink-0">lightbulb</span>
                                    <span id="aiCropTip">--</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Separation Line -->
        <div class="w-full h-px bg-outline-variant/30 dark:bg-slate-800 mb-16"></div>

        <!-- YouTube Section -->
        <div class="mb-20">
            <h3 class="font-headline text-3xl font-bold text-primary dark:text-emerald-400 mb-8 flex items-center gap-3">
                <span class="material-symbols-outlined text-4xl">smart_display</span>
                <span data-i18n="ai_hub_yt_title">AI & Smart Farming Masterclass</span>
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <!-- Video 1 -->
                <a href="https://youtube.com/playlist?list=PL7WYLFGvn37_RM6LtFWqscY9GpkF17pnT&si=M_ezMmNL52Ap3Kl0" target="_blank" class="bg-surface-container-low dark:bg-slate-800 rounded-3xl p-4 hover:-translate-y-2 hover:shadow-xl transition-all group border border-outline-variant/10 cursor-pointer block">
                    <div class="relative w-full h-48 rounded-2xl mb-4 overflow-hidden">
                        <img src="./assets/hqdefault.avif" class="w-full h-full object-cover group-hover:scale-105 transition-transform" alt="Smart Farming Innovation Masterclass">
                        <div class="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <span class="material-symbols-outlined text-white text-5xl drop-shadow-md">play_circle</span>
                        </div>
                    </div>
                    <h4 class="font-bold text-lg text-primary dark:text-emerald-100 mb-1 line-clamp-2">Smart Farming Innovation Masterclass</h4>
                    <p class="text-xs text-on-surface-variant flex items-center gap-1"><span class="material-symbols-outlined text-red-500 text-sm">smart_display</span> YouTube Playlist</p>
                </a>
                
                <!-- Video 2 -->
                <a href="https://youtu.be/nsnpEmr1q_k?si=BIVkE1N-7F0qYCLc" target="_blank" class="bg-surface-container-low dark:bg-slate-800 rounded-3xl p-4 hover:-translate-y-2 hover:shadow-xl transition-all group border border-outline-variant/10 cursor-pointer block">
                    <div class="relative w-full h-48 rounded-2xl mb-4 overflow-hidden">
                        <img src="https://img.youtube.com/vi/nsnpEmr1q_k/hqdefault.jpg" class="w-full h-full object-cover group-hover:scale-105 transition-transform" alt="AI in Agriculture - Full Guide">
                        <div class="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <span class="material-symbols-outlined text-white text-5xl drop-shadow-md">play_circle</span>
                        </div>
                    </div>
                    <h4 class="font-bold text-lg text-primary dark:text-emerald-100 mb-1 line-clamp-2">AI in Agriculture - Full Guide</h4>
                    <p class="text-xs text-on-surface-variant flex items-center gap-1"><span class="material-symbols-outlined text-red-500 text-sm">smart_display</span> YouTube Video</p>
                </a>
                
                <!-- Video 3 -->
                <a href="https://youtube.com/playlist?list=PLhSkX0eBPxupX-j-ZaMhr1kGsStDkil9c&si=ZR2pwtyDElHWwJB" target="_blank" class="bg-surface-container-low dark:bg-slate-800 rounded-3xl p-4 hover:-translate-y-2 hover:shadow-xl transition-all group border border-outline-variant/10 cursor-pointer block">
                    <div class="relative w-full h-48 rounded-2xl mb-4 overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1605000797499-95a51c5269ae?q=80&w=600&auto=format&fit=crop" class="w-full h-full object-cover group-hover:scale-105 transition-transform" alt="Advanced Agricultural Tech Playlist">
                        <div class="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <span class="material-symbols-outlined text-white text-5xl drop-shadow-md">play_circle</span>
                        </div>
                    </div>
                    <h4 class="font-bold text-lg text-primary dark:text-emerald-100 mb-1 line-clamp-2">Advanced Agricultural Tech Playlist</h4>
                    <p class="text-xs text-on-surface-variant flex items-center gap-1"><span class="material-symbols-outlined text-red-500 text-sm">smart_display</span> YouTube Playlist</p>
                </a>
            </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <!-- Resource Links -->
            <div class="space-y-6">
                <h3 class="font-headline text-2xl font-bold text-primary dark:text-emerald-400 flex items-center gap-3 mb-6">
                    <span class="material-symbols-outlined text-3xl">public</span>
                    <span data-i18n="ai_hub_links_title">Official Resources</span>
                </h3>
                <a href="https://services.india.gov.in/service/listing?cat_id=107&ln=en&page_no=12" target="_blank" class="block bg-surface-container-low dark:bg-slate-800 p-6 rounded-2xl flex items-center gap-4 hover:bg-surface-container hover:-translate-y-1 dark:hover:bg-slate-700 transition-all shadow-sm duration-300 group">
                    <div class="w-12 h-12 bg-white dark:bg-slate-900 rounded-full flex items-center justify-center shrink-0">
                        <span class="material-symbols-outlined text-secondary">account_balance</span>
                    </div>
                    <div>
                        <h5 class="font-bold text-primary dark:text-emerald-100 mb-1 group-hover:text-emerald-600 dark:group-hover:text-emerald-300 transition-colors" data-i18n="ai_hub_link1_title">National Agriculture Portal</h5>
                        <p class="text-xs text-on-surface-variant dark:text-slate-400" data-i18n="ai_hub_link1_desc">Government subsidies, policies, and official reports.</p>
                    </div>
                </a>
                <a href="https://icar.org.in/en/national-accredited-laboratories" target="_blank" class="block bg-surface-container-low dark:bg-slate-800 p-6 rounded-2xl flex items-center gap-4 hover:bg-surface-container hover:-translate-y-1 dark:hover:bg-slate-700 transition-all shadow-sm duration-300 group">
                    <div class="w-12 h-12 bg-white dark:bg-slate-900 rounded-full flex items-center justify-center shrink-0">
                        <span class="material-symbols-outlined text-tertiary">science</span>
                    </div>
                    <div>
                        <h5 class="font-bold text-primary dark:text-emerald-100 mb-1 group-hover:text-emerald-600 dark:group-hover:text-emerald-300 transition-colors" data-i18n="ai_hub_link2_title">Agricultural Research Labs</h5>
                        <p class="text-xs text-on-surface-variant dark:text-slate-400" data-i18n="ai_hub_link2_desc">Access open-source soil studies and climate adaptation research.</p>
                    </div>
                </a>
            </div>

            <!-- Smart Tips Grid -->
            <div>
                <h3 class="font-headline text-2xl font-bold text-primary dark:text-emerald-400 flex items-center gap-3 mb-6">
                    <span class="material-symbols-outlined text-3xl">tips_and_updates</span>
                    <span data-i18n="ai_hub_tips_title">General Advisory</span>
                </h3>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div class="bg-secondary-container dark:bg-slate-800 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                        <span class="material-symbols-outlined text-secondary dark:text-amber-400 mb-3 block">sync</span>
                        <p class="text-sm font-bold text-on-secondary-container dark:text-slate-200" data-i18n="ai_tip_rotate">Crop Rotation</p>
                        <p class="text-xs mt-2 text-on-secondary-container/80 dark:text-slate-400" data-i18n="ai_tip_rotate_desc">Never plant the same crop family consecutively to prevent nutrient depletion.</p>
                    </div>
                    <div class="bg-primary-fixed dark:bg-slate-800 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                        <span class="material-symbols-outlined text-primary-fixed-dim dark:text-emerald-400 mb-3 block">water_drop</span>
                        <p class="text-sm font-bold text-on-primary-fixed dark:text-slate-200" data-i18n="ai_tip_water">Micro-Irrigation</p>
                        <p class="text-xs mt-2 text-on-primary-fixed/80 dark:text-slate-400" data-i18n="ai_tip_water_desc">Drip pipelines reduce water waste by 40% globally in arid zones.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
  `,

    soilHealth: `
    <div class="page-enter pt-8 pb-24 px-6 max-w-7xl mx-auto min-h-screen">
        <a href="#/solutions" class="inline-flex items-center gap-2 text-sm font-bold text-outline hover:text-primary dark:hover:text-emerald-400 transition-colors mb-6 group">
            <span class="material-symbols-outlined text-lg group-hover:-translate-x-1 transition-transform">arrow_back</span>
            <span data-i18n="soil_back">Back to Solutions</span>
        </a>
        
        <div class="mb-16">
            <h1 class="font-headline text-4xl md:text-5xl font-extrabold text-primary dark:text-emerald-400 mb-4 tracking-tight flex items-center gap-4">
                <span class="material-symbols-outlined text-5xl">sensors</span>
                <span data-i18n="soil_title">Soil Health Intelligence Dashboard</span>
            </h1>
            <p class="text-on-surface-variant dark:text-slate-300 text-lg max-w-3xl leading-relaxed" data-i18n="soil_subtitle">Monitor and improve soil quality using smart insights</p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            <div class="bg-surface-container dark:bg-slate-800 p-8 rounded-3xl !border-0 shadow-sm relative overflow-hidden">
                <h3 class="font-headline text-2xl font-bold text-primary dark:text-emerald-100 mb-6" data-i18n="soil_form_title">Input Soil Data</h3>
                <form id="soilForm" class="space-y-6" onsubmit="event.preventDefault(); window.techAgroApp.handleSoilFormSubmit();">
                    <div>
                        <label class="block text-xs font-bold uppercase tracking-wide text-primary dark:text-emerald-300 mb-2" data-i18n="soil_label_type">Soil Type</label>
                        <select id="soilTypeInput" required class="w-full bg-surface-container-lowest dark:bg-slate-900 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary dark:text-white cursor-pointer">
                            <option value="sandy" data-i18n="ai_opt_sandy">Sandy</option>
                            <option value="clay" data-i18n="ai_opt_clay">Clay</option>
                            <option value="loamy" selected data-i18n="ai_opt_loamy">Loamy</option>
                        </select>
                    </div>
                    <div class="grid grid-cols-3 gap-4">
                        <div>
                            <label class="block text-xs font-bold uppercase tracking-wide text-primary dark:text-emerald-300 mb-2">Nitrogen (N)</label>
                            <select id="soilNInput" required class="w-full bg-surface-container-lowest dark:bg-slate-900 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary dark:text-white cursor-pointer">
                                <option value="low" data-i18n="soil_lvl_low">Low</option>
                                <option value="medium" selected data-i18n="soil_lvl_med">Medium</option>
                                <option value="high" data-i18n="soil_lvl_high">High</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-xs font-bold uppercase tracking-wide text-primary dark:text-emerald-300 mb-2">Phosphorus (P)</label>
                            <select id="soilPInput" required class="w-full bg-surface-container-lowest dark:bg-slate-900 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary dark:text-white cursor-pointer">
                                <option value="low" data-i18n="soil_lvl_low">Low</option>
                                <option value="medium" selected data-i18n="soil_lvl_med">Medium</option>
                                <option value="high" data-i18n="soil_lvl_high">High</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-xs font-bold uppercase tracking-wide text-primary dark:text-emerald-300 mb-2">Potassium (K)</label>
                            <select id="soilKInput" required class="w-full bg-surface-container-lowest dark:bg-slate-900 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary dark:text-white cursor-pointer">
                                <option value="low" data-i18n="soil_lvl_low">Low</option>
                                <option value="medium" selected data-i18n="soil_lvl_med">Medium</option>
                                <option value="high" data-i18n="soil_lvl_high">High</option>
                            </select>
                        </div>
                    </div>
                    <button type="submit" class="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all" data-i18n="soil_btn">Analyze Soil</button>
                </form>
            </div>

            <!-- Analysis Output -->
            <div id="soilResultCard" class="opacity-30 pointer-events-none transition-all duration-500 bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-xl flex flex-col justify-between border border-transparent dark:border-slate-700">
                <div>
                    <h3 class="font-headline text-2xl font-bold text-primary dark:text-emerald-100 mb-6" data-i18n="soil_res_title">Soil Health Report</h3>
                    <div class="flex items-center gap-6 mb-6">
                        <div class="w-24 h-24 rounded-full border-8 border-slate-100 dark:border-slate-700 flex items-center justify-center relative">
                            <svg class="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                                <circle id="soilScoreRing" cx="50" cy="50" r="46" fill="none" class="stroke-emerald-500" stroke-width="8" stroke-dasharray="289" stroke-dashoffset="289" style="transition: stroke-dashoffset 1s ease-out;"></circle>
                            </svg>
                            <span id="soilScoreText" class="text-2xl font-bold text-primary dark:text-white">--</span>
                        </div>
                        <div>
                            <p class="text-sm uppercase tracking-widest text-outline-variant font-bold" data-i18n="soil_condition_lbl">Condition</p>
                            <p id="soilConditionText" class="text-3xl font-headline font-bold text-slate-800 dark:text-slate-200">Awaiting</p>
                        </div>
                    </div>
                    
                    <div class="space-y-4">
                        <!-- Chart Bars -->
                        <div>
                            <div class="flex justify-between text-xs font-bold text-slate-500 dark:text-slate-400 mb-1"><span>Nitrogen</span><span id="valN">--</span></div>
                            <div class="w-full bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden"><div id="barN" class="h-full bg-blue-500 w-0 transition-all duration-1000"></div></div>
                        </div>
                        <div>
                            <div class="flex justify-between text-xs font-bold text-slate-500 dark:text-slate-400 mb-1"><span>Phosphorus</span><span id="valP">--</span></div>
                            <div class="w-full bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden"><div id="barP" class="h-full bg-purple-500 w-0 transition-all duration-1000"></div></div>
                        </div>
                        <div>
                            <div class="flex justify-between text-xs font-bold text-slate-500 dark:text-slate-400 mb-1"><span>Potassium</span><span id="valK">--</span></div>
                            <div class="w-full bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden"><div id="barK" class="h-full bg-amber-500 w-0 transition-all duration-1000"></div></div>
                        </div>
                    </div>
                </div>
                
                <div class="mt-6 bg-emerald-50 dark:bg-emerald-900/30 p-4 rounded-xl">
                    <p class="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-widest mb-1" data-i18n="soil_rec_fert">Recommended Actions</p>
                    <p id="soilActionText" class="text-sm text-slate-700 dark:text-slate-300">Run analysis to see recommendations.</p>
                </div>
            </div>
        </div>

        <!-- Real-Life Solutions & Resources -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
                <h3 class="font-headline text-2xl font-bold text-primary dark:text-emerald-400 mb-6" data-i18n="soil_sol_title">Practical Solutions</h3>
                <div class="grid grid-cols-2 gap-4">
                    <div class="bg-surface-container dark:bg-slate-800 p-5 rounded-2xl">
                        <span class="material-symbols-outlined text-amber-500 mb-2">compost</span>
                        <p class="font-bold text-sm mb-1 text-primary dark:text-white" data-i18n="soil_sol1_title">Organic Compost</p>
                        <p class="text-xs text-on-surface-variant dark:text-slate-400" data-i18n="soil_sol1_desc">Natural restoration of carbon matter.</p>
                    </div>
                    <div class="bg-surface-container dark:bg-slate-800 p-5 rounded-2xl">
                        <span class="material-symbols-outlined text-emerald-500 mb-2">sync</span>
                        <p class="font-bold text-sm mb-1 text-primary dark:text-white" data-i18n="soil_sol2_title">Crop Rotation</p>
                        <p class="text-xs text-on-surface-variant dark:text-slate-400" data-i18n="soil_sol2_desc">Prevents targeted nutrient depletion.</p>
                    </div>
                    <div class="bg-surface-container dark:bg-slate-800 p-5 rounded-2xl">
                        <span class="material-symbols-outlined text-blue-500 mb-2">science</span>
                        <p class="font-bold text-sm mb-1 text-primary dark:text-white" data-i18n="soil_sol3_title">Soil Testing</p>
                        <p class="text-xs text-on-surface-variant dark:text-slate-400" data-i18n="soil_sol3_desc">Quarterly lab analysis for tracking.</p>
                    </div>
                    <div class="bg-surface-container dark:bg-slate-800 p-5 rounded-2xl">
                        <span class="material-symbols-outlined text-teal-500 mb-2">eco</span>
                        <p class="font-bold text-sm mb-1 text-primary dark:text-white" data-i18n="soil_sol4_title">Bio-Fertilizers</p>
                        <p class="text-xs text-on-surface-variant dark:text-slate-400" data-i18n="soil_sol4_desc">Introduce nitrogen-fixing bacteria.</p>
                    </div>
                </div>
            </div>
            <div>
                <h3 class="font-headline text-2xl font-bold text-primary dark:text-emerald-400 mb-6" data-i18n="soil_links_title">Trusted Resources</h3>
                <div class="space-y-4">
                    <a href="https://agriwelfare.gov.in/" target="_blank" class="block bg-surface-container-low dark:bg-slate-800 p-4 rounded-xl flex items-center justify-between hover:bg-surface-container transition-colors group">
                        <div class="flex items-center gap-4">
                            <span class="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors">public</span>
                            <div>
                                <p class="font-bold text-sm text-primary dark:text-white" data-i18n="soil_link1">Government Agriculture Portals</p>
                            </div>
                        </div>
                        <span class="material-symbols-outlined text-sm">open_in_new</span>
                    </a>
                    <a href="https://soilhealth.dac.gov.in/home" target="_blank" class="block bg-surface-container-low dark:bg-slate-800 p-4 rounded-xl flex items-center justify-between hover:bg-surface-container transition-colors group">
                        <div class="flex items-center gap-4">
                            <span class="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors">assignment</span>
                            <div>
                                <p class="font-bold text-sm text-primary dark:text-white" data-i18n="soil_link2">Soil Health Card Scheme</p>
                            </div>
                        </div>
                        <span class="material-symbols-outlined text-sm">open_in_new</span>
                    </a>
                    <a href="https://naturalfarming.niti.gov.in/" target="_blank" class="block bg-surface-container-low dark:bg-slate-800 p-4 rounded-xl flex items-center justify-between hover:bg-surface-container transition-colors group">
                        <div class="flex items-center gap-4">
                            <span class="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors">library_books</span>
                            <div>
                                <p class="font-bold text-sm text-primary dark:text-white" data-i18n="soil_link3">Research-based Farming Guides</p>
                            </div>
                        </div>
                        <span class="material-symbols-outlined text-sm">open_in_new</span>
                    </a>
                </div>
            </div>
        </div>
    </div>
  `,

    smartIrrigation: `
    <div class="page-enter pt-8 pb-24 px-6 max-w-7xl mx-auto min-h-screen">
        <a href="#/solutions" class="inline-flex items-center gap-2 text-sm font-bold text-outline hover:text-primary dark:hover:text-emerald-400 transition-colors mb-6 group">
            <span class="material-symbols-outlined text-lg group-hover:-translate-x-1 transition-transform">arrow_back</span>
            <span data-i18n="irrig_back">Back to Solutions</span>
        </a>
        
        <div class="mb-16">
            <h1 class="font-headline text-4xl md:text-5xl font-extrabold text-blue-600 dark:text-blue-400 mb-4 tracking-tight flex items-center gap-4">
                <span class="material-symbols-outlined text-5xl">water_drop</span>
                <span data-i18n="irrig_title">Smart Irrigation System</span>
            </h1>
            <p class="text-on-surface-variant dark:text-slate-300 text-lg max-w-3xl leading-relaxed" data-i18n="irrig_subtitle">Efficient water management using technology</p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            <!-- Form Input -->
            <div class="bg-blue-50 dark:bg-slate-800 p-8 rounded-3xl !border-0 shadow-sm relative overflow-hidden">
                <h3 class="font-headline text-2xl font-bold text-blue-800 dark:text-blue-200 mb-6" data-i18n="irrig_form_title">Irrigation Configuration</h3>
                <form id="irrigForm" class="space-y-6" onsubmit="event.preventDefault(); window.techAgroApp.handleIrrigationFormSubmit();">
                    <div>
                        <label class="block text-xs font-bold uppercase tracking-wide text-blue-700 dark:text-blue-300 mb-2" data-i18n="irrig_label_crop">Crop Type</label>
                        <select id="irrigCrop" required class="w-full bg-white dark:bg-slate-900 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-blue-500 dark:text-white cursor-pointer">
                            <option value="wheat">Wheat</option>
                            <option value="rice">Rice (Paddy)</option>
                            <option value="cotton">Cotton</option>
                            <option value="vegetables">Vegetables</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-xs font-bold uppercase tracking-wide text-blue-700 dark:text-blue-300 mb-2" data-i18n="irrig_label_soil">Soil Type</label>
                        <select id="irrigSoil" required class="w-full bg-white dark:bg-slate-900 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-blue-500 dark:text-white cursor-pointer">
                            <option value="sandy">Sandy (High drainage)</option>
                            <option value="clay">Clay (High retention)</option>
                            <option value="loamy">Loamy (Balanced)</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-xs font-bold uppercase tracking-wide text-blue-700 dark:text-blue-300 mb-2" data-i18n="irrig_label_weather">Weather Condition</label>
                        <select id="irrigWeather" required class="w-full bg-white dark:bg-slate-900 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-blue-500 dark:text-white cursor-pointer">
                            <option value="hot" data-i18n="irrig_w_hot">Hot / Dry</option>
                            <option value="normal" selected data-i18n="irrig_w_norm">Normal</option>
                            <option value="rainy" data-i18n="irrig_w_rain">Rainy / Humid</option>
                        </select>
                    </div>
                    <button type="submit" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all" data-i18n="irrig_btn">Get Irrigation Plan</button>
                </form>
            </div>

            <!-- Output Card -->
            <div id="irrigResultCard" class="opacity-30 pointer-events-none transition-all duration-500 bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-xl border border-transparent dark:border-slate-700 flex flex-col justify-between">
                <div>
                    <h3 class="font-headline text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6" data-i18n="irrig_res_title">Optimal Plan</h3>
                    
                    <div class="grid grid-cols-2 gap-4 mb-6">
                        <div class="bg-slate-50 dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
                            <span class="material-symbols-outlined text-blue-500 mb-1">dew_point</span>
                            <p class="text-xs text-slate-500 uppercase font-bold" data-i18n="irrig_lbl_method">Method</p>
                            <p id="irrigMethodText" class="font-bold text-lg text-slate-800 dark:text-white">--</p>
                        </div>
                        <div class="bg-slate-50 dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
                            <span class="material-symbols-outlined text-blue-500 mb-1">schedule</span>
                            <p class="text-xs text-slate-500 uppercase font-bold" data-i18n="irrig_lbl_freq">Frequency</p>
                            <p id="irrigFreqText" class="font-bold text-lg text-slate-800 dark:text-white">--</p>
                        </div>
                    </div>
                    
                    <!-- Chart: Water Usage Comparison -->
                    <div class="mb-4">
                        <p class="text-sm font-bold mb-3 text-slate-600 dark:text-slate-300" data-i18n="irrig_chart_title">Estimated Water Usage</p>
                        <div class="space-y-3 relative">
                            <!-- Traditional -->
                            <div class="relative z-10">
                                <div class="flex justify-between text-xs mb-1"><span data-i18n="irrig_trad">Traditional Flood</span><span id="irrigTradVal">--</span></div>
                                <div class="w-full h-4 bg-slate-100 dark:bg-slate-700 rounded overflow-hidden">
                                    <div id="barTrad" class="h-full bg-slate-400 dark:bg-slate-500 w-0 transition-all duration-1000"></div>
                                </div>
                            </div>
                            <!-- Smart -->
                            <div class="relative z-10 border-t border-dashed border-slate-200 dark:border-slate-700 pt-3">
                                <div class="flex justify-between text-xs mb-1 font-bold text-blue-600 dark:text-blue-400"><span data-i18n="irrig_smart">Smart Systems</span><span id="irrigSmartVal">--</span></div>
                                <div class="w-full h-4 bg-slate-100 dark:bg-slate-700 rounded overflow-hidden shadow-inner">
                                    <div id="barSmart" class="h-full bg-gradient-to-r from-blue-400 to-blue-600 w-0 transition-all duration-1000"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-xl mt-4">
                    <p class="text-xs font-bold text-blue-800 dark:text-blue-300 flex items-center gap-1 mb-1"><span class="material-symbols-outlined text-sm">lightbulb</span> <span data-i18n="irrig_tips">Pro Tip</span></p>
                    <p id="irrigTipText" class="text-sm text-slate-700 dark:text-slate-300">Run configuration to generate a water-saving tip.</p>
                </div>
            </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
                <h3 class="font-headline text-2xl font-bold text-blue-700 dark:text-blue-400 mb-6" data-i18n="irrig_sol_title">Real-Life Solutions</h3>
                <div class="grid grid-cols-2 gap-4">
                    <div class="bg-surface-container dark:bg-slate-800 p-5 rounded-2xl border-l-4 border-blue-500 hover:shadow-md transition-all">
                        <p class="font-bold text-sm mb-1 text-primary dark:text-white" data-i18n="irrig_sol1_title">Drip Irrigation</p>
                        <p class="text-xs text-on-surface-variant dark:text-slate-400" data-i18n="irrig_sol1_desc">Delivers water directly to roots, reducing evaporation.</p>
                    </div>
                    <div class="bg-surface-container dark:bg-slate-800 p-5 rounded-2xl border-l-4 border-cyan-500 hover:shadow-md transition-all">
                        <p class="font-bold text-sm mb-1 text-primary dark:text-white" data-i18n="irrig_sol2_title">Rainwater Harvesting</p>
                        <p class="text-xs text-on-surface-variant dark:text-slate-400" data-i18n="irrig_sol2_desc">Utilize ponds to capture heavy monsoon runoff.</p>
                    </div>
                    <div class="bg-surface-container dark:bg-slate-800 p-5 rounded-2xl border-l-4 border-indigo-500 hover:shadow-md transition-all">
                        <p class="font-bold text-sm mb-1 text-primary dark:text-white" data-i18n="irrig_sol3_title">IoT Automation</p>
                        <p class="text-xs text-on-surface-variant dark:text-slate-400" data-i18n="irrig_sol3_desc">Schedule pumps via mobile app when rates are cheap.</p>
                    </div>
                    <div class="bg-surface-container dark:bg-slate-800 p-5 rounded-2xl border-l-4 border-teal-500 hover:shadow-md transition-all">
                        <p class="font-bold text-sm mb-1 text-primary dark:text-white" data-i18n="irrig_sol4_title">Moisture Sensors</p>
                        <p class="text-xs text-on-surface-variant dark:text-slate-400" data-i18n="irrig_sol4_desc">Measure dielectric constant to prevent overwatering.</p>
                    </div>
                </div>
            </div>
            <div>
                <h3 class="font-headline text-2xl font-bold text-blue-700 dark:text-blue-400 mb-6" data-i18n="irrig_links_title">Google Resources</h3>
                <div class="space-y-4">
                    <a href="https://www.pmksy.gov.in/" target="_blank" class="block bg-surface-container-low dark:bg-slate-800 p-4 rounded-xl flex items-center justify-between hover:bg-surface-container transition-colors group border border-outline-variant/20">
                        <div class="flex items-center gap-4">
                            <span class="material-symbols-outlined text-blue-500 opacity-70 group-hover:opacity-100 transition-opacity">search</span>
                            <div>
                                <p class="font-bold text-sm text-primary dark:text-white" data-i18n="irrig_link1">Government Irrigation Schemes</p>
                            </div>
                        </div>
                        <span class="material-symbols-outlined text-sm">open_in_new</span>
                    </a>
                    <a href="https://smartgardenist.com/water-conservation-methods-for-agriculture/" target="_blank" class="block bg-surface-container-low dark:bg-slate-800 p-4 rounded-xl flex items-center justify-between hover:bg-surface-container transition-colors group border border-outline-variant/20">
                        <div class="flex items-center gap-4">
                            <span class="material-symbols-outlined text-blue-500 opacity-70 group-hover:opacity-100 transition-opacity">search</span>
                            <div>
                                <p class="font-bold text-sm text-primary dark:text-white" data-i18n="irrig_link2">Water-saving Farming Methods</p>
                            </div>
                        </div>
                        <span class="material-symbols-outlined text-sm">open_in_new</span>
                    </a>
                    <a href="https://www.sciencedirect.com/science/article/pii/S0923474825000396" target="_blank" class="block bg-surface-container-low dark:bg-slate-800 p-4 rounded-xl flex items-center justify-between hover:bg-surface-container transition-colors group border border-outline-variant/20">
                        <div class="flex items-center gap-4">
                            <span class="material-symbols-outlined text-blue-500 opacity-70 group-hover:opacity-100 transition-opacity">school</span>
                            <div>
                                <p class="font-bold text-sm text-primary dark:text-white" data-i18n="irrig_link3">Smart Farming Research</p>
                            </div>
                        </div>
                        <span class="material-symbols-outlined text-sm">open_in_new</span>
                    </a>
                </div>
            </div>
        </div>
    </div>
  `
};
