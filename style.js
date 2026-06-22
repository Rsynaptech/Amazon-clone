let cartCount = Number(localStorage.getItem("cart")) || 0;

const cartElement = document.getElementById("cartCount");

if (cartElement) {
    cartElement.textContent = cartCount;
}

function addToCart() {
    cartCount++;
    localStorage.setItem("cart", cartCount);

    if (cartElement) {
        cartElement.textContent = cartCount;
    }

    alert("Product Added To Cart!");
}

function searchProducts() {
    const searchInput = document.getElementById("searchInput");

    if (!searchInput) return;

    const searchText = searchInput.value.toLowerCase();
    const products = document.querySelectorAll(".item");

    products.forEach((product) => {
        const name = product.querySelector("p").textContent.toLowerCase();

        if (name.includes(searchText)) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }
    });
}

const searchBox = document.getElementById("searchInput");

if (searchBox) {
    searchBox.addEventListener("keyup", (event) => {
        if (event.key === "Enter") {
            searchProducts();
        }
    });
}

const banners = [
    "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1400",
    "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=1400",
    "https://images.unsplash.com/photo-1607082350899-7e105aa886ae?w=1400"
];

let currentBanner = 0;

const hero = document.querySelector(".hero");

if (hero) {
    setInterval(() => {
        currentBanner = (currentBanner + 1) % banners.length;
        hero.style.backgroundImage = `url(${banners[currentBanner]})`;
    }, 4000);
}

document.querySelectorAll(".item").forEach((item) => {
    item.addEventListener("mouseenter", () => {
        item.style.transform = "scale(1.03)";
        item.style.transition = "0.3s ease";
    });

    item.addEventListener("mouseleave", () => {
        item.style.transform = "scale(1)";
    });
});

console.log("Amazon Clone Loaded Successfully");