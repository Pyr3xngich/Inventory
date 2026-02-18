document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('add-book-form');
    const tableBody = document.getElementById('books-body');
    const totalTitlesEl    = document.getElementById('total-titles');
    const totalStockEl     = document.getElementById('total-stock');
    const inStockTitlesEl  = document.getElementById('in-stock-titles');
    const outOfStockTitlesEl = document.getElementById('out-of-stock-titles');

    const STORAGE_KEY = 'libraryBooksStock';

    // Load from localStorage or use defaults
    let books = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [
        { title: "The Great Gatsby", stock: 5 },
        { title: "1984", stock: 3 },
        { title: "To Kill a Mockingbird", stock: 7 }
    ];

    function saveBooks() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
    }

    function renderBooks() {
        tableBody.innerHTML = '';

        // Sort alphabetically by title (optional but nice)
        books.sort((a, b) => a.title.localeCompare(b.title));

        books.forEach(book => {
            const row = document.createElement('tr');
            const stockClass = book.stock > 0 ? 'stock-positive' : 'stock-zero';
            row.innerHTML = `
                <td>${book.title}</td>
                <td class="stock-cell ${stockClass}">${book.stock}</td>
            `;
            tableBody.appendChild(row);
        });

        updateSummary();
    }

    function updateSummary() {
        const totalTitles = books.length;
        const totalStock = books.reduce((sum, b) => sum + b.stock, 0);
        const inStock = books.filter(b => b.stock > 0).length;
        const outOfStock = totalTitles - inStock;

        totalTitlesEl.textContent = totalTitles;
        totalStockEl.textContent = totalStock;
        inStockTitlesEl.textContent = inStock;
        outOfStockTitlesEl.textContent = outOfStock;
    }

    // Handle form submit (add new or update existing)
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const title = document.getElementById('title').value.trim();
        const stockInput = parseInt(document.getElementById('stock').value, 10);

        if (!title) {
            alert('Please enter a book title.');
            return;
        }
        if (isNaN(stockInput) || stockInput < 0) {
            alert('Please enter a valid number of copies (0 or more).');
            return;
        }

        // Check if book already exists → update stock
        const existing = books.find(b => b.title.toLowerCase() === title.toLowerCase());
        if (existing) {
            existing.stock = stockInput;
            alert(`Updated stock for "${title}" to ${stockInput} copies.`);
        } else {
            books.push({ title, stock: stockInput });
            alert(`Added "${title}" with ${stockInput} copies.`);
        }

        saveBooks();
        renderBooks();
        form.reset();
    });

    // Initial render
    renderBooks();
});