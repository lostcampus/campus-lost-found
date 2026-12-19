// قائمة الأغراض
const items = [
    {
        id: 1,
        name: "حقيبة جلدية",
        category: "bags",
        color: "brown",
        location: "المكتبة المركزية",
        date: "2026-12-15",
        description: "حقيبة جلدية بنية اللون."
    },
    {
        id: 2,
        name: "سماعات لاسلكية",
        category: "electronics",
        color: "white",
        location: "مختبر الحاسوب",
        date: "2026-12-14",
        description: "سماعات لاسلكية بيضاء داخل علبة."
    },
    {
        id: 3,
        name: "محفظة صغيرة",
        category: "accessories",
        color: "black",
        location: "الكافتيريا",
        date: "2026-12-13",
        description: "محفظة سوداء صغيرة."
    },
    {
        id: 4,
        name: "دفتر ملاحظات",
        category: "other",
        color: "blue",
        location: "قاعة المحاضرات",
        date: "2026-12-12",
        description: "دفتر أزرق يحتوي على ملاحظات دراسية."
    },
    {
        id: 5,
        name: "هاتف محمول",
        category: "electronics",
        color: "black",
        location: "حدائق الجامعة",
        date: "2026-12-11",
        description: "هاتف أسود اللون."
    },
    {
        id: 6,
        name: "حقيبة ظهر",
        category: "bags",
        color: "blue",
        location: "موقف السيارات",
        date: "2026-12-10",
        description: "حقيبة ظهر زرقاء."
    }
];

// أسماء الفئات باللغة العربية
const categoryNames = {
    electronics: "إلكترونيات",
    bags: "حقائب",
    accessories: "إكسسوارات",
    other: "أخرى"
};

// أسماء الألوان باللغة العربية
const colorNames = {
    black: "أسود",
    blue: "أزرق",
    brown: "بني",
    white: "أبيض"
};

// الوصول إلى عناصر HTML
const categoryFilter = document.getElementById("categoryFilter");
const colorFilter = document.getElementById("colorFilter");
const itemsContainer = document.getElementById("itemsContainer");
const noResults = document.getElementById("noResults");

// دالة عرض الأغراض
function displayItems(itemsToDisplay) {

    itemsContainer.innerHTML = "";

    itemsToDisplay.forEach(function(item) {

        const card = document.createElement("div");

        card.className = "item-card";

        card.innerHTML = `
            <div class="item-card-header">
                <span class="item-category">
                    ${categoryNames[item.category]}
                </span>

                <span class="item-id">
                    رقم الغرض: ${item.id}
                </span>
            </div>

            <h3>${item.name}</h3>

            <p class="item-description">
                ${item.description}
            </p>

            <div class="item-info">
                <p>اللون: ${colorNames[item.color]}</p>
                <p>مكان العثور: ${item.location}</p>
                <p>تاريخ التسجيل: ${item.date}</p>
            </div>
        `;

        itemsContainer.appendChild(card);

    });
}
// دالة فلترة الأغراض
function filterItems() {

    const selectedCategory = categoryFilter.value;
    const selectedColor = colorFilter.value;

    const filteredItems = items.filter(function(item) {

        const matchesCategory =
            selectedCategory === "all" ||
            item.category === selectedCategory;

        const matchesColor =
            selectedColor === "all" ||
            item.color === selectedColor;

        return matchesCategory && matchesColor;
    });

    displayItems(filteredItems);
}

// الاستجابة لتغيير الفئة واللون
categoryFilter.addEventListener("change", filterItems);
colorFilter.addEventListener("change", filterItems);

// عرض جميع الأغراض عند فتح الموقع
displayItems(items);
