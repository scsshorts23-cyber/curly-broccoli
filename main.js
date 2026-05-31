import { businesses } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
    const topRatedGrid = document.getElementById('top-rated-grid');
    
    if (topRatedGrid) {
        renderTopRated();
    }

    // Scroll effect for Navbar
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.padding = '0.8rem 0';
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        } else {
            navbar.style.padding = '1.5rem 0';
            navbar.style.background = 'rgba(255, 255, 255, 0.8)';
        }
    });
});

function renderTopRated() {
    const topRatedGrid = document.getElementById('top-rated-grid');
    const topRated = businesses.filter(b => b.topRated).slice(0, 3);
    
    topRatedGrid.innerHTML = topRated.map(business => `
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
}

function formatCategory(cat) {
    return cat.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}
