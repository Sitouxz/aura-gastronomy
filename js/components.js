class AuraHeader extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <nav class="fixed w-full z-50 top-0 transition-all duration-300 bg-background-light/90 dark:bg-background-dark/80 backdrop-blur-md border-b border-gray-200 dark:border-white/5">
                <div class="max-w-7xl mx-auto px-6 lg:px-8">
                    <div class="flex items-center justify-between h-20">
                        <!-- Logo -->
                        <div class="flex-shrink-0">
                            <a class="text-2xl font-light tracking-widest uppercase text-gray-900 dark:text-white" href="index.html">
                                Aura<span class="text-primary font-bold">.</span>
                            </a>
                        </div>
                        <!-- Desktop Menu -->
                        <div class="hidden md:block">
                            <div class="ml-10 flex items-baseline space-x-12">
                                <a class="text-sm font-light tracking-widest hover:text-primary transition-colors duration-300 uppercase"
                                    href="index.html#philosophy">Philosophy</a>
                                <a class="text-sm font-light tracking-widest hover:text-primary transition-colors duration-300 uppercase"
                                    href="experience.html">Experience</a>
                                <a class="text-sm font-light tracking-widest hover:text-primary transition-colors duration-300 uppercase"
                                    href="menu.html">Menu</a>
                                <a class="text-sm font-light tracking-widest hover:text-primary transition-colors duration-300 uppercase"
                                    href="events.html">Events</a>
                                <a class="px-6 py-2 border border-primary text-primary hover:bg-primary hover:text-background-dark transition-all duration-300 text-xs font-medium tracking-[0.2em] uppercase rounded"
                                    href="reservations.html">
                                    Reserve
                                </a>
                            </div>
                        </div>
                        <!-- Mobile menu button -->
                        <div class="-mr-2 flex md:hidden">
                            <button id="mobile-menu-button"
                                class="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-white/10 focus:outline-none"
                                type="button">
                                <span class="sr-only">Open main menu</span>
                                <span class="material-icons">menu</span>
                            </button>
                        </div>
                    </div>
                </div>
                <!-- Mobile Menu -->
                <div id="mobile-menu" class="hidden md:hidden bg-background-dark border-b border-white/5">
                    <div class="px-4 pt-2 pb-6 space-y-1">
                        <a class="block px-3 py-4 text-base font-light tracking-widest text-white hover:text-primary uppercase" href="index.html#philosophy">Philosophy</a>
                        <a class="block px-3 py-4 text-base font-light tracking-widest text-white hover:text-primary uppercase" href="experience.html">Experience</a>
                        <a class="block px-3 py-4 text-base font-light tracking-widest text-white hover:text-primary uppercase" href="menu.html">Menu</a>
                        <a class="block px-3 py-4 text-base font-light tracking-widest text-white hover:text-primary uppercase" href="events.html">Events</a>
                        <a class="block px-3 py-4 text-base font-medium tracking-widest text-primary uppercase" href="reservations.html">Reserve</a>
                    </div>
                </div>
            </nav>
        `;

        const btn = this.querySelector('#mobile-menu-button');
        const menu = this.querySelector('#mobile-menu');
        if (btn && menu) {
            btn.addEventListener('click', () => {
                menu.classList.toggle('hidden');
            });
        }
    }
}

class AuraFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <footer class="bg-black text-white pt-20 pb-10 border-t border-white/5">
                <div class="max-w-7xl mx-auto px-6 lg:px-8">
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                        <!-- Brand -->
                        <div class="col-span-1 md:col-span-1">
                            <a class="text-2xl font-light tracking-widest uppercase mb-6 inline-block" href="index.html">
                                Aura<span class="text-primary font-bold">.</span>
                            </a>
                            <p class="text-gray-500 text-sm leading-relaxed mb-6 font-light">
                                Elevating fine dining to an ethereal experience.
                            </p>
                            <div class="flex space-x-4">
                                <a class="text-gray-400 hover:text-primary transition-colors" href="#"><span
                                        class="sr-only">Instagram</span><i class="opacity-70 text-lg not-italic">Ig</i></a>
                                <a class="text-gray-400 hover:text-primary transition-colors" href="#"><span
                                        class="sr-only">Twitter</span><i class="opacity-70 text-lg not-italic">X</i></a>
                                <a class="text-gray-400 hover:text-primary transition-colors" href="#"><span
                                        class="sr-only">Facebook</span><i class="opacity-70 text-lg not-italic">Fb</i></a>
                            </div>
                        </div>
                        <!-- Links -->
                        <div>
                            <h4 class="text-primary text-xs font-bold tracking-[0.2em] uppercase mb-6">Explore</h4>
                            <ul class="space-y-4 text-sm font-light text-gray-400">
                                <li><a class="hover:text-white transition-colors" href="index.html#philosophy">Philosophy</a></li>
                                <li><a class="hover:text-white transition-colors" href="experience.html">Experience</a></li>
                                <li><a class="hover:text-white transition-colors" href="menu.html">The Menu</a></li>
                                <li><a class="hover:text-white transition-colors" href="events.html">Private Dining</a></li>
                                <li><a class="hover:text-white transition-colors" href="reservations.html">Reservations</a></li>
                            </ul>
                        </div>
                        <!-- Contact -->
                        <div>
                            <h4 class="text-primary text-xs font-bold tracking-[0.2em] uppercase mb-6">Visit Us</h4>
                            <address class="not-italic text-sm font-light text-gray-400 space-y-2">
                                <p>1080 Madison Avenue</p>
                                <p>New York, NY 10028</p>
                                <p class="mt-4"><a class="hover:text-white transition-colors"
                                        href="mailto:concierge@auranyc.com">concierge@auranyc.com</a></p>
                                <p><a class="hover:text-white transition-colors" href="tel:+12125550199">+1 (212) 555-0199</a>
                                </p>
                            </address>
                        </div>
                        <!-- Hours -->
                        <div>
                            <h4 class="text-primary text-xs font-bold tracking-[0.2em] uppercase mb-6">Hours</h4>
                            <ul class="space-y-2 text-sm font-light text-gray-400">
                                <li class="flex justify-between"><span>Tue - Thu</span> <span>18:00 - 22:00</span></li>
                                <li class="flex justify-between text-white"><span>Fri - Sat</span> <span>17:30 - 23:00</span>
                                </li>
                                <li class="flex justify-between"><span>Sun</span> <span>17:30 - 21:30</span></li>
                                <li class="flex justify-between text-gray-600 mt-2"><span>Mon</span> <span>Closed</span></li>
                            </ul>
                        </div>
                    </div>
                    <div
                        class="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 font-light">
                        <p>© 2023 Aura Gastronomy. All rights reserved.</p>
                        <div class="flex space-x-6 mt-4 md:mt-0">
                            <a class="hover:text-gray-400 transition-colors" href="#">Privacy Policy</a>
                            <a class="hover:text-gray-400 transition-colors" href="#">Terms of Service</a>
                        </div>
                    </div>
                </div>
            </footer>
        `;
    }
}

customElements.define('aura-header', AuraHeader);
customElements.define('aura-footer', AuraFooter);
