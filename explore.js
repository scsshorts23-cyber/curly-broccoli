import { businesses } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
    const exploreGrid = document.getElementById('explore-grid');
    const searchBar = document.getElementById('search-bar');
    const categoryFilter = document.getElementById('category-filter');
    const exploreTitle = document.getElementById('explore-title');
    const exploreDesc = document.getElementById('explore-desc');

    // Get URL Params
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('cat') || 'all';
    const searchQuery = urlParams.get('q') || '';

    // Initialize UI
    categoryFilter.value = categoryParam;
    searchBar.value = searchQuery;
    updatePageContent(categoryParam);

        const itemsPerPage = 20;
        let currentPage = 1;

        function renderExplore() {
            const selectedCat = categoryFilter.value;
            const currentSearch = searchBar.value.toLowerCase();

            let filtered = businesses.filter(b => {
                const matchesCat = selectedCat === 'all' || b.category === selectedCat;
                const matchesSearch = b.name.toLowerCase().includes(currentSearch) || 
                                    b.description.toLowerCase().includes(currentSearch);
                return matchesCat && matchesSearch;
            });

            if (filtered.length === 0) {
                exploreGrid.style.display = 'none';
                document.getElementById('no-results').style.display = 'block';
                loadMoreBtn.style.display = 'none';
            } else {
                exploreGrid.style.display = 'grid';
                document.getElementById('no-results').style.display = 'none';
                
                const showCount = itemsPerPage * currentPage;
                const visibleItems = filtered.slice(0, showCount);

                exploreGrid.innerHTML = visibleItems.map(business => `
                    <article class="business-card">
                        <img src="${business.image}" alt="${business.name}" class="business-img">
                        <div class="business-info">
                            <span class="business-tag">${formatCategory(business.category)}</span>
                            <h3 class="business-title">${business.name}</h3>
                            <div class="business-meta">
                                <div class="rating">
                                    <span>★</span>
                                    <span>${business.rating}</span>
                                </div>
                                <span>(${business.reviewsCount} reviews)</span>
                            </div>
                            <p style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 15px;">${business.description}</p>
                            <div class="business-footer">
                                <span style="font-weight: 600; font-size: 0.9rem;">${business.address}</span>
                                <a href="details.html?id=${business.id}" class="btn-view">View Details →</a>
                            </div>
                        </div>
                    </article>
                `).join('');

                if (showCount < filtered.length) {
                    loadMoreBtn.style.display = 'block';
                    loadMoreBtn.textContent = `Load More (${filtered.length - showCount} remaining)`;
                } else {
                    loadMoreBtn.style.display = 'none';
                }
            }
        }

        loadMoreBtn.addEventListener('click', () => {
            currentPage++;
            renderExplore();
        });

    function updatePageContent(cat) {
        if (cat === 'shadi_halls') {
            exploreTitle.textContent = "Shadi Halls & Marquees";
            exploreDesc.textContent = "Discover the most elegant venues in Lahore for your grand celebration.";
        } else if (cat === 'catering') {
            exploreTitle.textContent = "Premium Catering";
            exploreDesc.textContent = "Savor the best of Lahore with our curated catering professionals.";
        } else if (cat === 'decor_tents') {
            exploreTitle.textContent = "Decor & Tents";
            exploreDesc.textContent = "Transform your venue with Lahore's finest event designers.";
        } else {
            exploreTitle.textContent = "Explore All Businesses";
            exploreDesc.textContent = "Browse all wedding services across Lahore.";
        }
        renderExplore();
    }

    categoryFilter.addEventListener('change', (e) => {
        currentPage = 1;
        updatePageContent(e.target.value);
    });

    searchBar.addEventListener('input', () => {
        currentPage = 1;
        renderExplore();
    });

    const loadMoreBtn = document.createElement('button');
    loadMoreBtn.className = 'btn-submit';
    loadMoreBtn.style.margin = '40px auto';
    loadMoreBtn.style.display = 'none';
    exploreGrid.after(loadMoreBtn);

    // Initial render
    renderExplore();
});

function formatCategory(cat) {
    return cat.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}
