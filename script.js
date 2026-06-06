const mangas = [
    { id: 1, title: "Jujutsu Kaisen", author: "Gege Akutami", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlPyPoP_CL6puWVeVd3l1ISt9kvHQeEv5Y3A&s", price: 20.00, synopsis: "Acompanhe Yuji Itadori contra maldições.", genres: ["Ação", "Shonen"] },
    { id: 2, title: "One Piece", author: "Eiichiro Oda", cover: "https://cf.shopee.com.br/file/286f85486d59f8ff30e20089facd19ed", price: 32.00, synopsis: "A maior aventura pirata de todos os tempos.", genres: ["Ação", "Fantasia"] },
    { id: 3, title: "Solo Leveling", author: "Chugong", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2UGqCH_Upn8gkpsunVm_JgxZK7WCfNoVL5Q&s", price: 50.00, synopsis: "Sung Jin-Woo se torna o caçador mais forte.", genres: ["Ação", " Artes Marciais", "Isekai"] },
    { id: 4, title: "Chainsaw Man", author: "Tatsuki Fujimoto", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRG6RjUUFeFeOwbxwSV44ALhS2lIcRKo0KPew&s", price: 23.00, synopsis: "Denji luta contra demônios.", genres: ["Ação", "Terror"] },
     { id: 5, title: "hinowa ga crush", author: "Takahiro", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsywFjT7bIZog2WuDgiZzHXWmJQ-MCJn7p5A&s", price: 25.00, synopsis: "Sung Jin-Woo se torna o caçador mais forte.", genres: ["Ação", "Fantasia", "Aventura"] },
     { id: 6, title: "Naruto", author: " Masashi Kishimoto", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8e1DlDZr7nX6IrpR7EhMdNQiva3ckFjw9cA&s", price: 35.00, synopsis: "voltado para o público infantiu", genres: ["Ação", " comédia", "Shonen","Aventura", "Fantasia"] },
      { id: 7, title: "Dragon Ball Super Vol. 24", author: "Akira Toriyama e Toyotaro", cover: "https://preview.redd.it/dragon-ball-super-vol-24-on-sale-early-at-b-n-v0-491jcmncgwkg1.jpeg?auto=webp&s=188f11d88232a2af531eb1d48385099b5a0cb01a", price: 35.00, synopsis: "voltado para o público infantiu e adutros ", genres: ["Ação", " Artes Marciais", "Aventura", " Artes Marciais"," Comédia", "Fantasia", "Shonen"] },
];

let cart = [];
let currentGenreFilter = "all";
let searchTerm = "";

// Renderizar Mangás
function renderMangas(filteredMangas) {
    const grid = document.getElementById('mangaGrid');
    grid.innerHTML = '';

    if (filteredMangas.length === 0) {
        grid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color:#888; padding:50px;">Nenhum mangá encontrado 😢</p>`;
        return;
    }

    filteredMangas.forEach(manga => {
        const card = document.createElement('div');
        card.className = 'manga-card';
        card.innerHTML = `
            <img src="${manga.cover}" alt="${manga.title}">
            <div class="manga-info">
                <h3>${manga.title}</h3>
                <p>${manga.author}</p>
                <p class="price">R$ ${manga.price.toFixed(2)}</p>
                <button class="add-to-cart" onclick="addToCart(${manga.id}); event.stopImmediatePropagation();">Adicionar ao Carrinho</button>
            </div>
        `;
        card.onclick = (e) => {
            if (!e.target.classList.contains('add-to-cart')) showMangaModal(manga.id);
        };
        grid.appendChild(card);
    });
}

function applyFilters() {
    const filtered = mangas.filter(manga => {
        const matchesSearch = searchTerm === '' || 
            manga.title.toLowerCase().includes(searchTerm) || 
            manga.author.toLowerCase().includes(searchTerm);
        const matchesGenre = currentGenreFilter === 'all' || manga.genres.includes(currentGenreFilter);
        return matchesSearch && matchesGenre;
    });
    renderMangas(filtered);
}

function filterMangas() {
    searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    applyFilters();
}

function filterByGenre(btn) {
    document.querySelectorAll('.genre-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentGenreFilter = btn.dataset.genre;
    applyFilters();
}

// Modal de Detalhes
function showMangaModal(id) {
    const manga = mangas.find(m => m.id === id);
    if (!manga) return;

    document.getElementById('modalBody').innerHTML = `
        <img src="${manga.cover}" alt="${manga.title}">
        <h2>${manga.title}</h2>
        <p><strong>Autor:</strong> ${manga.author}</p>
        <p class="price-big">R$ ${manga.price.toFixed(2)}</p>
        <p>${manga.synopsis}</p>
        <div class="genres">${manga.genres.map(g => `<span class="genre-tag">${g}</span>`).join('')}</div>
        <button onclick="addToCart(${manga.id}); closeModal()" class="btn-primary" style="width:100%; margin-top:20px;">Adicionar ao Carrinho</button>
    `;
    document.getElementById('modal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('modal').style.display = 'none';
}

// Carrinho
function addToCart(id) {
    const manga = mangas.find(m => m.id === id);
    const existing = cart.find(item => item.id === id);
    
    if (existing) existing.quantity += 1;
    else cart.push({ ...manga, quantity: 1 });

    updateCartCount();
    alert(`${manga.title} adicionado ao carrinho!`);
}

function updateCartCount() {
    const count = cart.reduce((a, b) => a + b.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

function toggleCart() {
    const modal = document.getElementById('cartModal');
    const container = document.getElementById('cartItems');
    let html = '';

    if (cart.length === 0) {
        html = `<p style="text-align:center; padding:50px; color:#888;">Carrinho vazio</p>`;
    } else {
        cart.forEach((item, i) => {
            html += `
                <div class="cart-item">
                    <img src="${item.cover}" alt="${item.title}">
                    <div>
                        <h4>${item.title}</h4>
                        <p>R$ ${item.price.toFixed(2)} × ${item.quantity}</p>
                    </div>
                    <div class="cart-item-actions">
                        <button onclick="changeQuantity(${i}, -1)">–</button>
                        <span>${item.quantity}</span>
                        <button onclick="changeQuantity(${i}, 1)">+</button>
                        <button onclick="removeFromCart(${i})" class="remove-btn">🗑</button>
                    </div>
                </div>
            `;
        });
    }
    container.innerHTML = html;
    updateCartTotal();
    modal.style.display = 'flex';
}

function changeQuantity(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity < 1) cart[index].quantity = 1;
    toggleCart();
    updateCartCount();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    toggleCart();
    updateCartCount();
}

function updateCartTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('cartTotal').textContent = total.toFixed(2);
}

function finalizePurchase() {
    if (cart.length === 0) return;
    toggleCart();
    document.getElementById('contactScreen').style.display = 'flex';
}

function closeContactScreen() {
    document.getElementById('contactScreen').style.display = 'none';
    cart = [];
    updateCartCount();
}

function showRandomManga() {
    const random = Math.floor(Math.random() * mangas.length);
    showMangaModal(mangas[random].id);
}

function scrollToLibrary() {
    document.getElementById('library').scrollIntoView({ behavior: 'smooth' });
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    applyFilters();

    // Fechar modais clicando fora
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    });
});