// ================= SEARCH FUNCTION =================

const searchInput = document.getElementById("searchInput");

if (searchInput) {
    searchInput.addEventListener("keyup", () => {
        const value = searchInput.value.toLowerCase();
        const books = document.querySelectorAll(".book-card");

        books.forEach(book => {
            const title = book.querySelector("h3").textContent.toLowerCase();

            if (title.includes(value)) {
                book.style.display = "block";
            } else {
                book.style.display = "none";
            }
        });
    });
}


// ================= WISHLIST FUNCTION =================

function addWishlist(bookName) {
    const wishlist = document.getElementById("wishlistItems");

    if (!wishlist) return;

    const item = document.createElement("li");
    item.textContent = bookName;
    wishlist.appendChild(item);

    let books = JSON.parse(localStorage.getItem("wishlist")) || [];
    books.push(bookName);

    localStorage.setItem("wishlist", JSON.stringify(books));

    alert(bookName + " added to wishlist!");
}


// Load wishlist on page load
window.addEventListener("DOMContentLoaded", () => {
    let books = JSON.parse(localStorage.getItem("wishlist")) || [];
    const wishlist = document.getElementById("wishlistItems");

    if (wishlist) {
        books.forEach(book => {
            const item = document.createElement("li");
            item.textContent = book;
            wishlist.appendChild(item);
        });
    }

    // ================= BUY BUTTON FIX =================
    document.querySelectorAll(".buy-btn").forEach(button => {
        button.addEventListener("click", function () {
            const bookCard = this.closest(".book-card");
            const bookName = bookCard.querySelector("h3").textContent;
            const price = bookCard.querySelector(".price").textContent;

            // Save selected book (optional)
            localStorage.setItem("selectedBook", bookName);

            alert(`You selected:\n${bookName}\nPrice: ${price}`);
            
            // OPTIONAL: redirect to checkout page
            // window.location.href = "checkout.html";
        });
    });
});


// ================= CATEGORY FILTER =================

function filterBooks(category) {
    const books = document.querySelectorAll(".book-card");

    books.forEach(book => {
        if (category === "All") {
            book.style.display = "block";
        } else if (book.dataset.category === category) {
            book.style.display = "block";
        } else {
            book.style.display = "none";
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".buy-btn").forEach(button => {
        button.addEventListener("click", function () {

            const bookCard = this.closest(".book-card");

            const bookName = bookCard.querySelector("h3").textContent;
            const price = bookCard.querySelector(".price").textContent;

            // save data
            localStorage.setItem("selectedBook", bookName);
            localStorage.setItem("selectedPrice", price);

            // go to payment page
            window.location.href = "payment.html";
        });
    });
});