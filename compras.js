
function changeImage(newImageSrc) {
    const mainImage = document.getElementById('product-image');
    mainImage.src = newImageSrc;
}

function showDescription() {
    const description = document.getElementById('product-description');
    description.style.display = 'block';
}

function hideDescription() {
    const description = document.getElementById('product-description');
    description.style.display = 'none';
}


function highlightPrice() {
    const price = document.getElementById('product-price');
    price.classList.toggle('price-highlight');
}