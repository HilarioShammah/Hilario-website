(function () {
    var bars = {
        mini:    { name: "Mini",    size: "20 g",  price: 20,  img: "images/bar-mini-painterly.svg",    kcal: "105 kcal", fat: "5 g",  carbs: "12 g",  sugars: "11 g",  protein: "1 g",  sodium: "31 mg" },
        classic: { name: "Classic", size: "45 g",  price: 45,  img: "images/gentle-giant-bar-painterly.svg", kcal: "235 kcal", fat: "12 g", carbs: "28 g",  sugars: "25 g",  protein: "3 g",  sodium: "70 mg" },
        share:   { name: "Share",   size: "90 g",  price: 85,  img: "images/bar-share-painterly.svg",   kcal: "470 kcal", fat: "24 g", carbs: "56 g",  sugars: "50 g",  protein: "6 g",  sodium: "140 mg" },
        family:  { name: "Family",  size: "180 g", price: 160, img: "images/bar-family-painterly.svg",  kcal: "940 kcal", fat: "48 g", carbs: "112 g", sugars: "100 g", protein: "12 g", sodium: "280 mg" }
    };

    var buttons = document.querySelectorAll(".size-picker .pick");   
    if (!buttons.length) { return; }                                  

    function setText(id, text) {
        var el = document.getElementById(id);
        if (el) { el.textContent = text; }
    }

    function showBar(key) {
        var b = bars[key];
        if (!b) { return; }

        setText("bar-price", "\u20B1" + b.price);          
        setText("bar-col", "Per " + b.name + " bar");        
        setText("n-size", b.size);
        setText("n-kcal", b.kcal);
        setText("n-fat", b.fat);
        setText("n-carbs", b.carbs);
        setText("n-sugars", b.sugars);
        setText("n-protein", b.protein);
        setText("n-sodium", b.sodium);
        setText("bar-chip", b.size);                        
        var img = document.getElementById("bar-img");        
        if (img) {
            img.src = b.img;
            img.alt = b.name + " Gentle Giant Bar, " + b.size;
        }


        buttons.forEach(function (btn) {
            var on = btn.getAttribute("data-size") === key;
            btn.classList.toggle("active", on);
            btn.setAttribute("aria-pressed", on ? "true" : "false");
        });
    }

    buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            showBar(btn.getAttribute("data-size"));
        });
    });
})();

const themeButton = document.querySelector(".theme-toggle");

function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    themeButton.textContent = theme === "dark" ? "\u2600" : "\u263E";
    themeButton.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    themeButton.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
}

let savedTheme = null;
try { savedTheme = localStorage.getItem("theme"); } catch (e) {}
applyTheme(savedTheme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));

themeButton.addEventListener("click", function () {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("theme", next); } catch (e) {}
});

const menuButton = document.querySelector(".menu-toggle");
const navList = document.querySelector("nav ul");

menuButton.addEventListener("click", function () {
    const isOpen = navList.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu"); // CHANGED (Next Steps: hamburger fix)

});

navList.addEventListener("click", function (event) {
    if (event.target.tagName === "A") {
        navList.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
    }
});

const topButton = document.getElementById("topBtn");

window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
        topButton.classList.add("show");
    } else {
        topButton.classList.remove("show");
    }
});

topButton.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

function isEmail(text) {
    return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(text);
}

function showError(input, errorId, message) {
    document.getElementById(errorId).textContent = message;
    input.setAttribute("aria-invalid", message ? "true" : "false");
    return message === "";
}

const orderForm = document.getElementById("order-form");
const qtyInput = document.getElementById("qty");
const sizeSelect = document.getElementById("size");

function updateTotal() {
    const price = parseInt(sizeSelect.selectedOptions[0].dataset.price, 10);
    const qty = parseInt(qtyInput.value, 10);
    const total = qty >= 1 ? qty * price : 0;
    document.getElementById("total").textContent = "Estimated total: \u20B1" + total;
}

qtyInput.addEventListener("input", updateTotal);
sizeSelect.addEventListener("change", updateTotal);

document.querySelectorAll("[data-size]").forEach(function (button) {
    button.addEventListener("click", function () {
        sizeSelect.value = button.dataset.size;
        updateTotal();
    });
});

orderForm.addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page from reloading

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");

    const nameOk = showError(nameInput, "name-err", nameInput.value.trim() ? "" : "Enter your name.");
    const emailOk = showError(emailInput, "email-err", isEmail(emailInput.value.trim()) ? "" : "Enter a valid email address.");
    const qtyOk = showError(qtyInput, "qty-err", parseInt(qtyInput.value, 10) >= 1 ? "" : "Enter at least 1 bar.");

    if (nameOk && emailOk && qtyOk) {
        document.getElementById("order-ok").style.display = "block";
        orderForm.reset();
        updateTotal();
    }
});

document.getElementById("news-form").addEventListener("submit", function (event) {
    event.preventDefault();
    const input = document.getElementById("news-email");
    const message = document.getElementById("news-msg");

    if (isEmail(input.value.trim())) {
        message.textContent = "You are signed up. Thank you!";
        input.value = "";
    } else {
        message.textContent = "Enter a valid email address.";
    }
});
