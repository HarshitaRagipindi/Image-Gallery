// Image Data (Using placeholder images from Unsplash)
const images = [
    { id: 1, src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500', title: 'Mountain Landscape', categories: ['nature'], tags: ['mountains', 'landscape'], date: '2024-01-15' },
    { id: 2, src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500', title: 'Forest Path', categories: ['nature'], tags: ['forest', 'trees'], date: '2024-01-20' },
    { id: 3, src: 'https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=500', title: 'Sunset Beach', categories: ['nature'], tags: ['beach', 'sunset'], date: '2024-02-01' },
    { id: 4, src: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500', title: 'Cute Dog', categories: ['animals'], tags: ['dog', 'pet'], date: '2024-02-05' },
    { id: 5, src: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=500', title: 'Cat Portrait', categories: ['animals'], tags: ['cat', 'pet'], date: '2024-02-10' },
    { id: 6, src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500', title: 'Wild Lion', categories: ['animals'], tags: ['lion', 'wildlife'], date: '2024-02-12' },
    { id: 7, src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=500', title: 'Modern Tech', categories: ['tech'], tags: ['technology', 'gadgets'], date: '2024-02-15' },
    { id: 8, src: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=500', title: 'Laptop Setup', categories: ['tech'], tags: ['laptop', 'workspace'], date: '2024-02-18' },
    { id: 9, src: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=500', title: 'Smartphone', categories: ['tech'], tags: ['phone', 'mobile'], date: '2024-02-20' },
    { id: 10, src: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=500', title: 'Happy People', categories: ['people'], tags: ['friends', 'happy'], date: '2024-02-22' },
    { id: 11, src: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=500', title: 'Portrait', categories: ['people'], tags: ['portrait', 'woman'], date: '2024-02-25' },
    { id: 12, src: 'https://images.unsplash.com/photo-1521119989659-a83eee488004?w=500', title: 'Business Team', categories: ['people'], tags: ['business', 'team'], date: '2024-02-28' },
    { id: 13, src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500', title: 'Delicious Food', categories: ['food'], tags: ['food', 'meal'], date: '2024-03-01' },
    { id: 14, src: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500', title: 'Pizza', categories: ['food'], tags: ['pizza', 'italian'], date: '2024-03-03' },
    { id: 15, src: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500', title: 'Salad Bowl', categories: ['food'], tags: ['salad', 'healthy'], date: '2024-03-05' },
    { id: 16, src: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=500', title: 'Lake View', categories: ['nature'], tags: ['lake', 'water'], date: '2024-03-08' },
    { id: 17, src: 'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=500', title: 'Bird Flying', categories: ['animals'], tags: ['bird', 'flying'], date: '2024-03-10' },
    { id: 18, src: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=500', title: 'AI Robot', categories: ['tech'], tags: ['ai', 'robot'], date: '2024-03-12' },
];

// DOM Elements
const gallery = document.getElementById('gallery');
const filterBtns = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('searchInput');
const sortBy = document.getElementById('sortBy');
const gridSize = document.getElementById('gridSize');
const viewBtns = document.querySelectorAll('.view-btn');
const imageFilter = document.getElementById('imageFilter');
const lightboxFilter = document.getElementById('lightboxFilter');
const emptyState = document.getElementById('emptyState');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const themeToggle = document.getElementById('themeToggle');

// State
let currentFilter = 'all';
let currentSort = 'default';
let currentView = 'grid';
let currentImageFilter = 'none';
let currentImageIndex = 0;
let filteredImages = [...images];
let imageFilters = {}; // Store individual image filters

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderGallery();
    setupEventListeners();
    loadTheme();
});

// Event Listeners
function setupEventListeners() {
    // Filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', handleFilter);
    });

    // Search
    searchInput.addEventListener('input', handleSearch);

    // Sort
    sortBy.addEventListener('change', handleSort);

    // Grid size
    gridSize.addEventListener('change', handleGridSize);

    // View mode
    viewBtns.forEach(btn => {
        btn.addEventListener('click', handleViewChange);
    });

    // Image filter
    imageFilter.addEventListener('change', handleImageFilter);

    // Lightbox filter
    lightboxFilter.addEventListener('change', handleLightboxFilter);

    // Lightbox
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', showPrevImage);
    lightboxNext.addEventListener('click', showNextImage);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    // Keyboard navigation
    document.addEventListener('keydown', handleKeyboard);

    // Theme toggle
    themeToggle.addEventListener('click', toggleTheme);
}

// Render Gallery
function renderGallery() {
    gallery.innerHTML = '';
    
    filteredImages.forEach((image, index) => {
        const item = createGalleryItem(image, index);
        gallery.appendChild(item);
    });

    // Show empty state if no images
    if (filteredImages.length === 0) {
        emptyState.classList.add('show');
    } else {
        emptyState.classList.remove('show');
    }
}

// Create Gallery Item
function createGalleryItem(image, index) {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.dataset.categories = image.categories.join(',');
    item.dataset.id = image.id;
    
    const img = document.createElement('img');
    img.src = image.src;
    img.alt = image.title;
    img.loading = 'lazy';
    
    // Apply individual filter if exists
    if (imageFilters[image.id]) {
        img.classList.add(`filter-${imageFilters[image.id]}`);
    }
    
    const overlay = document.createElement('div');
    overlay.className = 'gallery-overlay';
    overlay.innerHTML = `
        <div class="gallery-title">${image.title}</div>
        <div class="gallery-tags">
            ${image.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
        <select class="filter-select" data-image-id="${image.id}">
            <option value="none">No Filter</option>
            <option value="grayscale">Grayscale</option>
            <option value="sepia">Sepia</option>
            <option value="blur">Blur</option>
            <option value="brightness">Bright</option>
            <option value="contrast">Contrast</option>
            <option value="saturate">Saturate</option>
            <option value="invert">Invert</option>
            <option value="vintage">Vintage</option>
            <option value="cool">Cool</option>
            <option value="warm">Warm</option>
        </select>
    `;
    
    // Set current filter value
    const select = overlay.querySelector('.filter-select');
    if (imageFilters[image.id]) {
        select.value = imageFilters[image.id];
    }
    
    // Handle individual filter change
    select.addEventListener('click', (e) => e.stopPropagation());
    select.addEventListener('change', (e) => {
        e.stopPropagation();
        const filter = e.target.value;
        imageFilters[image.id] = filter;
        
        // Apply filter to image
        img.className = '';
        if (filter !== 'none') {
            img.classList.add(`filter-${filter}`);
        }
    });
    
    item.appendChild(img);
    item.appendChild(overlay);
    item.addEventListener('click', () => openLightbox(index));
    
    return item;
}

// Handle Filter
function handleFilter(e) {
    const filter = e.target.dataset.filter;
    currentFilter = filter;
    
    // Update active button
    filterBtns.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    // Filter images
    applyFilters();
}

// Handle Search
function handleSearch() {
    applyFilters();
}

// Apply Filters
function applyFilters() {
    const searchTerm = searchInput.value.toLowerCase();
    
    filteredImages = images.filter(image => {
        // Category filter
        const matchesCategory = currentFilter === 'all' || image.categories.includes(currentFilter);
        
        // Search filter
        const matchesSearch = searchTerm === '' || 
            image.title.toLowerCase().includes(searchTerm) ||
            image.tags.some(tag => tag.toLowerCase().includes(searchTerm));
        
        return matchesCategory && matchesSearch;
    });
    
    // Apply sorting
    sortImages();
    
    renderGallery();
}

// Sort Images
function sortImages() {
    switch (currentSort) {
        case 'title':
            filteredImages.sort((a, b) => a.title.localeCompare(b.title));
            break;
        case 'title-desc':
            filteredImages.sort((a, b) => b.title.localeCompare(a.title));
            break;
        case 'newest':
            filteredImages.sort((a, b) => new Date(b.date) - new Date(a.date));
            break;
        case 'oldest':
            filteredImages.sort((a, b) => new Date(a.date) - new Date(b.date));
            break;
        default:
            filteredImages.sort((a, b) => a.id - b.id);
    }
}

// Handle Sort
function handleSort() {
    currentSort = sortBy.value;
    applyFilters();
}

// Handle Grid Size
function handleGridSize() {
    const size = gridSize.value;
    const minSize = Math.floor(1200 / size);
    gallery.style.gridTemplateColumns = `repeat(auto-fill, minmax(${minSize}px, 1fr))`;
}

// Handle View Change
function handleViewChange(e) {
    const view = e.target.dataset.view;
    currentView = view;
    
    // Update active button
    viewBtns.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    // Update gallery class
    gallery.className = 'gallery';
    if (view === 'list') {
        gallery.classList.add('list-view');
    } else if (view === 'masonry') {
        gallery.classList.add('masonry-view');
    }
}

// Handle Image Filter (Global)
function handleImageFilter() {
    currentImageFilter = imageFilter.value;
    
    // Apply filter to all images that don't have individual filters
    const allImages = document.querySelectorAll('.gallery-item img');
    allImages.forEach(img => {
        const imageId = parseInt(img.closest('.gallery-item').dataset.id);
        
        // Only apply global filter if no individual filter is set
        if (!imageFilters[imageId]) {
            img.className = '';
            if (currentImageFilter !== 'none') {
                img.classList.add(`filter-${currentImageFilter}`);
            }
        }
    });
}

// Handle Lightbox Filter
function handleLightboxFilter() {
    const filter = lightboxFilter.value;
    const currentImage = filteredImages[currentImageIndex];
    
    // Save individual filter
    imageFilters[currentImage.id] = filter;
    
    // Apply to lightbox image
    lightboxImg.className = '';
    if (filter !== 'none') {
        lightboxImg.classList.add(`filter-${filter}`);
    }
    
    // Update gallery image
    const galleryImg = document.querySelector(`.gallery-item[data-id="${currentImage.id}"] img`);
    if (galleryImg) {
        galleryImg.className = '';
        if (filter !== 'none') {
            galleryImg.classList.add(`filter-${filter}`);
        }
    }
    
    // Update select in gallery overlay
    const gallerySelect = document.querySelector(`.filter-select[data-image-id="${currentImage.id}"]`);
    if (gallerySelect) {
        gallerySelect.value = filter;
    }
}

// Lightbox Functions
function openLightbox(index) {
    currentImageIndex = index;
    const image = filteredImages[index];
    
    lightboxImg.src = image.src;
    lightboxImg.alt = image.title;
    lightboxImg.className = '';
    
    // Apply individual filter if exists
    const filter = imageFilters[image.id] || 'none';
    if (filter !== 'none') {
        lightboxImg.classList.add(`filter-${filter}`);
    }
    
    // Set lightbox filter dropdown
    lightboxFilter.value = filter;
    
    lightboxCaption.textContent = image.title;
    
    lightbox.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('show');
    document.body.style.overflow = '';
}

function showPrevImage() {
    currentImageIndex = (currentImageIndex - 1 + filteredImages.length) % filteredImages.length;
    openLightbox(currentImageIndex);
}

function showNextImage() {
    currentImageIndex = (currentImageIndex + 1) % filteredImages.length;
    openLightbox(currentImageIndex);
}

// Keyboard Navigation
function handleKeyboard(e) {
    if (!lightbox.classList.contains('show')) return;
    
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPrevImage();
    if (e.key === 'ArrowRight') showNextImage();
}

// Theme Toggle
function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('galleryTheme', isDark ? 'dark' : 'light');
}

function loadTheme() {
    const theme = localStorage.getItem('galleryTheme');
    if (theme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.textContent = '☀️';
    }
}
