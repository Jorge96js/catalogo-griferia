// CONFIGURACIÓN: Cambia este número por el de tu negocio
const WHATSAPP_PHONE = '5492216424549'; 

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('grid');
    const productCount = document.getElementById('productCount');
    const searchInput = document.getElementById('searchInput');
    const mobileSearchInput = document.getElementById('mobileSearchInput');
    const mobileSearchOpen = document.getElementById('mobileSearchOpen');
    const mobileSearchClose = document.getElementById('mobileSearchClose');
    const headerMain = document.getElementById('headerMain');
    const headerSearch = document.getElementById('headerSearch');
    const noResults = document.getElementById('noResults');
    
    let allProducts = [];

    // Mobile Search Toggle Logic
    if (mobileSearchOpen && headerMain && headerSearch) {
        mobileSearchOpen.addEventListener('click', () => {
            // Hide Main Header
            headerMain.classList.add('opacity-0', '-translate-y-4', 'pointer-events-none');
            headerMain.classList.remove('opacity-100', 'translate-y-0');
            
            // Show Search Bar
            headerSearch.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
            headerSearch.classList.add('opacity-100', 'translate-y-0');
            
            mobileSearchInput.focus();
        });
    }

    if (mobileSearchClose && headerMain && headerSearch) {
        mobileSearchClose.addEventListener('click', () => {
            // Show Main Header
            headerMain.classList.remove('opacity-0', '-translate-y-4', 'pointer-events-none');
            headerMain.classList.add('opacity-100', 'translate-y-0');
            
            // Hide Search Bar
            headerSearch.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
            headerSearch.classList.remove('opacity-100', 'translate-y-0');
            
            // Clear search if desired, or keep it synced
            // mobileSearchInput.value = ''; 
        });
    }

    // Fetch Products
    fetch('./assets/data.json')
        .then(response => {
            if (!response.ok) throw new Error("No se pudo cargar data.json");
            return response.json();
        })
        .then(data => {
            allProducts = data;
            renderProducts(allProducts);
        })
        .catch(error => {
            console.error('Error:', error);
            grid.innerHTML = `
                <div class="col-span-full text-center text-red-500 py-10">
                    <p>Hubo un error al cargar los productos.</p>
                </div>
            `;
        });

    // Render Function
    function renderProducts(products) {
        grid.innerHTML = '';
        productCount.textContent = `${products.length} productos`;

        if (products.length === 0) {
            noResults.classList.remove('hidden');
            return;
        } else {
            noResults.classList.add('hidden');
        }

        products.forEach(product => {
            const card = document.createElement('div');
            card.className = 'group flex flex-col bg-white border border-stone-200 transition-soft hover:shadow-sm hover:border-stone-400';
            
            // Image Section: Direct and clear
            const imgContainer = document.createElement('div');
            imgContainer.className = 'aspect-square bg-white flex items-center justify-center p-4 md:p-8 relative';
            
            const img = document.createElement('img');
            img.src = product.image;
            img.alt = product.title;
            img.className = 'max-h-full max-w-full object-contain opacity-95 transition-soft group-hover:scale-105';
            img.loading = 'lazy';
            
            imgContainer.appendChild(img);

            // Content Section: Clean and high-contrast
            const content = document.createElement('div');
            content.className = 'p-4 md:p-6 flex flex-col flex-grow bg-[#fcfbf9] border-t border-stone-100';

            content.innerHTML = `
                <div class="mb-4">
                    <span class="text-[8px] md:text-[9px] font-bold uppercase tracking-widest text-slate-400 block mb-1 font-mono">Referencia</span>
                    <h3 class="text-xs md:text-sm font-bold text-slate-900 leading-snug line-clamp-2">${product.title}</h3>
                </div>
                
                <div class="mt-auto pt-4 border-t border-stone-200/60">
                    <span class="text-[8px] md:text-[9px] font-bold uppercase tracking-widest text-slate-400 block mb-1 font-mono">Precio Lista</span>
                    <span class="text-base md:text-lg font-mono text-slate-950 font-bold">${product.price}</span>
                </div>
            `;

            // Action: Request
            const message = encodeURIComponent(`Consulta Catálogo\nProducto: ${product.title}`);
            const waLink = `https://wa.me/${WHATSAPP_PHONE}?text=${message}`;

            const button = document.createElement('a');
            button.href = waLink;
            button.target = '_blank';
            button.className = 'bg-slate-900 text-white py-4 md:py-3 text-[11px] md:text-[10px] uppercase font-bold tracking-widest text-center hover:bg-black transition-soft active-touch';
            button.textContent = 'Consultar';

            card.appendChild(imgContainer);
            card.appendChild(content);
            card.appendChild(button);

            grid.appendChild(card);
        });
    }

    // Search Functionality
    const handleSearch = (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filtered = allProducts.filter(product => 
            product.title.toLowerCase().includes(searchTerm)
        );
        renderProducts(filtered);

        // Sync values if both exist
        if (e.target === searchInput && mobileSearchInput) {
            mobileSearchInput.value = e.target.value;
        } else if (e.target === mobileSearchInput && searchInput) {
            searchInput.value = e.target.value;
        }
    };

    if (searchInput) searchInput.addEventListener('input', handleSearch);
    if (mobileSearchInput) mobileSearchInput.addEventListener('input', handleSearch);

    // Mobile UI Enhancements
    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('btn-visible');
        } else {
            backToTop.classList.remove('btn-visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

});
