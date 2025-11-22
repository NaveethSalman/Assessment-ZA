
function toggleFilterPanel() {
    var panel = document.getElementById('filterPanel');
    if (panel.classList.contains('show')) {
        panel.classList.remove('show');
    } else {
        panel.classList.add('show');
    }
}

function getSelectedFilters() {
    var filters = {
        categories: [],
        types: [],
        ratings: []
    };
    var categoryBoxes = document.querySelectorAll('input[name="category"]:checked');
    for (var i = 0; i < categoryBoxes.length; i++) {
        filters.categories.push(categoryBoxes[i].value);
    }
    var typeBoxes = document.querySelectorAll('input[name="type"]:checked');
    for (var i = 0; i < typeBoxes.length; i++) {
        filters.types.push(typeBoxes[i].value);
    }
    var ratingBoxes = document.querySelectorAll('input[name="rating"]:checked');
    for (var i = 0; i < ratingBoxes.length; i++) {
        filters.ratings.push(Number(ratingBoxes[i].value));
    }
    return filters;
}

function applyFilters() {
    var filters = getSelectedFilters();
    var productCards = document.querySelectorAll('.product-card');
    var visibleCount = 0;
    for (var i = 0; i < productCards.length; i++) {
        var card = productCards[i];
        var category = card.getAttribute('data-category');
        var type = card.getAttribute('data-type');
        var rating = Number(card.getAttribute('data-rating'));
        var passCategory = true;
        var passType = true;
        var passRating = true;
        if (filters.categories.length > 0) {
            passCategory = filters.categories.indexOf(category) !== -1;
        }
        if (filters.types.length > 0) {
            passType = filters.types.indexOf(type) !== -1;
        }
        if (filters.ratings.length > 0) {
            passRating = false;
            for (var j = 0; j < filters.ratings.length; j++) {
                if (rating >= filters.ratings[j]) {
                    passRating = true;
                    break;
                }
            }
        }
        var parentLink = card.parentElement;
        if (passCategory && passType && passRating) {
            parentLink.style.display = 'block';
            visibleCount++;
        } else {
            parentLink.style.display = 'none';
        }
    }
    document.getElementById('productCount').textContent = visibleCount;
    var noResults = document.getElementById('noResults');
    if (visibleCount === 0) {
        noResults.style.display = 'block';
    } else {
        noResults.style.display = 'none';
    }
}

function applySort() {
    var sortValue = document.getElementById('sortSelect').value;
    var grid = document.getElementById('productGrid');
    var productLinks = grid.querySelectorAll('a');
    var linksArray = [];
    for (var i = 0; i < productLinks.length; i++) {
        linksArray.push(productLinks[i]);
    }
    linksArray.sort(function(a, b) {
        var cardA = a.querySelector('.product-card');
        var cardB = b.querySelector('.product-card');
        
        if (sortValue === 'price-low') {
            // Price low to high
            var priceA = Number(cardA.getAttribute('data-price'));
            var priceB = Number(cardB.getAttribute('data-price'));
            return priceA - priceB;
            
        } else if (sortValue === 'price-high') {
            // Price high to low
            var priceA = Number(cardA.getAttribute('data-price'));
            var priceB = Number(cardB.getAttribute('data-price'));
            return priceB - priceA;
            
        } else if (sortValue === 'rating') {
            // Rating high to low
            var ratingA = Number(cardA.getAttribute('data-rating'));
            var ratingB = Number(cardB.getAttribute('data-rating'));
            return ratingB - ratingA;
            
        } else if (sortValue === 'name-desc') {
            // Z to A
            var nameA = cardA.getAttribute('data-name').toLowerCase();
            var nameB = cardB.getAttribute('data-name').toLowerCase();
            if (nameA < nameB) return 1;
            if (nameA > nameB) return -1;
            return 0;

        } else {
            // Default: A to Z
            var nameA = cardA.getAttribute('data-name').toLowerCase();
            var nameB = cardB.getAttribute('data-name').toLowerCase();
            if (nameA < nameB) return -1;
            if (nameA > nameB) return 1;
            return 0;
        }
    });
    while (grid.firstChild) {
        grid.removeChild(grid.firstChild);
    }
    for (var i = 0; i < linksArray.length; i++) {
        grid.appendChild(linksArray[i]);
    }
}

function clearAllFilters() {
    var checkboxes = document.querySelectorAll('.filter-panel input[type="checkbox"]');
    for (var i = 0; i < checkboxes.length; i++) {
        checkboxes[i].checked = false;
    }
    document.getElementById('sortSelect').value = 'default';
    var productLinks = document.querySelectorAll('#productGrid a');
    for (var i = 0; i < productLinks.length; i++) {
        productLinks[i].style.display = 'block';
    }
    document.getElementById('productCount').textContent = productLinks.length;
    document.getElementById('noResults').style.display = 'none';
    applySort();
}
function applyFiltersAndSort() {
    applyFilters();
    applySort();
}
document.addEventListener('DOMContentLoaded', function() {
        var filterBtn = document.getElementById('filterBtn');
    if (filterBtn) {
        filterBtn.addEventListener('click', toggleFilterPanel);
    }
    var sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', applyFiltersAndSort);
    }
    var checkboxes = document.querySelectorAll('.filter-panel input[type="checkbox"]');
    for (var i = 0; i < checkboxes.length; i++) {
        checkboxes[i].addEventListener('change', applyFiltersAndSort);
    }
    var savedCart = sessionStorage.getItem('cartCount');
    if (savedCart) {
        var cartEl = document.getElementById('cartCount');
        if (cartEl) {
            cartEl.textContent = savedCart;
        }
    }
});