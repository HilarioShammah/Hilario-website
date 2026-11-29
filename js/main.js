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
