// 1. KO'P TILLI LUG'AT (UZ / RU / EN)
const translations = {
  uz: {
    nav_dashboard: "Boshqaruv",
    nav_properties: "Mulklar",
    nav_analytics: "Tahlil",
    nav_agents: "Agentlar",
    nav_tx: "To'lovlar",
    kpi_rev: "Oylik daromad",
    kpi_props: "Jami obyektlar",
    units: "ta bino",
    kpi_occ: "O'rtacha bandlik",
    kpi_deals: "Faol shartnomalar",
    revenue_title: "Daromad",
    vs_last_week: "o'tgan haftaga nisbatan",
    mon: "Du", tue: "Se", wed: "Ch", thu: "Pa", fri: "Ju", sat: "Sh", sun: "Ya",
    property_overview: "Top mulklar sharhi",
    explore: "Ko'rish ↗",
    status_offer: "Taklif ostida",
    status_rented: "Ijarada",
    status_vacant: "Bo'sh",
    occupancy_rate: "Bandlik darajasi",
    houses: "Uylar",
    rented: "Ijarada",
    maintenance: "Ta'mirda",
    vacant: "Bo'sh",
    market_trends: "Bozor tendensiyalari",
    jan: "Yan", mar: "Mar",
    avg_2025: "2025 o'rtacha",
    avg_2026: "2026 o'rtacha",
    lead_agents: "Yetakchi agentlar",
    all_properties: "Barcha ko'chmas mulklar katalogi",
    prop_subtitle: "Faol obyektlarni boshqaring, filtrlang va yangi e'lon qo'shing",
    add_property: "+ Yangi mulk qo'shish",
    search_placeholder: "Nomi yoki manzil bo'yicha qidirish...",
    filter_all: "Barcha holatlar",
    our_agents: "Jamoa va Agentlar reytingi",
    agents_sub: "Mutaxassislarning savdo ko'rsatkichlari va faol bitimlari",
    sales: "Savdo",
    deals: "Bitimlar",
    recent_tx: "So'nggi moliyaviy operatsiyalar",
    th_property: "Mulk nomi",
    th_tenant: "Mijoz",
    th_date: "Sana",
    th_amount: "Summa",
    th_status: "Holati",
    paid: "To'langan",
    pending: "Kutilmoqda",
    upcoming_viewings: "Bugungi ko'riklar jadvali",
    mo: "/oy",
    close: "Yopish",
    save: "Saqlash"
  },
  ru: {
    nav_dashboard: "Дашборд",
    nav_properties: "Объекты",
    nav_analytics: "Аналитика",
    nav_agents: "Агенты",
    nav_tx: "Платежи",
    kpi_rev: "Месячный доход",
    kpi_props: "Всего объектов",
    units: "зданий",
    kpi_occ: "Средняя занятость",
    kpi_deals: "Активные сделки",
    revenue_title: "Доход",
    vs_last_week: "к прошлой неделе",
    mon: "Пн", tue: "Вт", wed: "Ср", thu: "Чт", fri: "Пт", sat: "Сб", sun: "Вс",
    property_overview: "Топ объекты",
    explore: "Открыть ↗",
    status_offer: "В предложении",
    status_rented: "Арендовано",
    status_vacant: "Свободно",
    occupancy_rate: "Занятость",
    houses: "Домов",
    rented: "Сдано",
    maintenance: "На ремонте",
    vacant: "Свободно",
    market_trends: "Тренды рынка",
    jan: "Янв", mar: "Мар",
    avg_2025: "Среднее за 2025",
    avg_2026: "Среднее за 2026",
    lead_agents: "Ведущие агенты",
    all_properties: "Каталог всей недвижимости",
    prop_subtitle: "Управляйте объектами, фильтруйте и добавляйте новые",
    add_property: "+ Добавить объект",
    search_placeholder: "Поиск по названию или адресу...",
    filter_all: "Все статусы",
    our_agents: "Команда и рейтинг агентов",
    agents_sub: "Показатели продаж и активные сделки специалистов",
    sales: "Продажи",
    deals: "Сделки",
    recent_tx: "Последние финансовые операции",
    th_property: "Объект",
    th_tenant: "Клиент",
    th_date: "Дата",
    th_amount: "Сумма",
    th_status: "Статус",
    paid: "Оплачено",
    pending: "Ожидается",
    upcoming_viewings: "Расписание показов на сегодня",
    mo: "/мес",
    close: "Закрыть",
    save: "Сохранить"
  },
  en: {
    nav_dashboard: "Dashboard",
    nav_properties: "Properties",
    nav_analytics: "Analytics",
    nav_agents: "Agents",
    nav_tx: "Payments",
    kpi_rev: "Monthly Revenue",
    kpi_props: "Total Properties",
    units: "buildings",
    kpi_occ: "Avg Occupancy",
    kpi_deals: "Active Contracts",
    revenue_title: "Revenue",
    vs_last_week: "vs last week",
    mon: "Mon", tue: "Tue", wed: "Wed", thu: "Thu", fri: "Fri", sat: "Sat", sun: "Sun",
    property_overview: "Featured Properties",
    explore: "Explore ↗",
    status_offer: "Under Offer",
    status_rented: "Rented",
    status_vacant: "Vacant",
    occupancy_rate: "Occupancy Rate",
    houses: "Houses",
    rented: "Rented",
    maintenance: "Maintenance",
    vacant: "Vacant",
    market_trends: "Market Trends",
    jan: "Jan", mar: "Mar",
    avg_2025: "Average for 2025",
    avg_2026: "Average for 2026",
    lead_agents: "Lead Performing Agents",
    all_properties: "Full Property Catalog",
    prop_subtitle: "Manage active listings, filter, and add new properties",
    add_property: "+ Add Property",
    search_placeholder: "Search by name or address...",
    filter_all: "All Statuses",
    our_agents: "Team & Agent Rankings",
    agents_sub: "Sales performance and active deals by specialist",
    sales: "Sales",
    deals: "Deals",
    recent_tx: "Recent Financial Transactions",
    th_property: "Property",
    th_tenant: "Client",
    th_date: "Date",
    th_amount: "Amount",
    th_status: "Status",
    paid: "Paid",
    pending: "Pending",
    upcoming_viewings: "Today's Viewing Schedule",
    mo: "/mo",
    close: "Close",
    save: "Save"
  }
};

// 2. MULKLAR RO'YXATI (8 TA BOYITILGAN OBYEKT)
let properties = [
  {
    id: 1,
    title: "Azure Horizon Villa",
    address: "118 Ocean Vista Drive, Malibu",
    price: "$5,4k",
    status: "offer",
    beds: 5,
    area: "420 m²",
    img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    title: "The Cedar Pavilion",
    address: "42 Silver Birch Lane, Aspen",
    price: "$4,8k",
    status: "offer",
    beds: 4,
    area: "360 m²",
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    title: "Metropolitan Edge",
    address: "12 Industrial Loft Way, Brooklyn",
    price: "$3,2k",
    status: "rented",
    beds: 3,
    area: "210 m²",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    title: "Glasshouse Residence",
    address: "89 Sunset Ridge, Beverly Hills",
    price: "$6,9k",
    status: "vacant",
    beds: 6,
    area: "510 m²",
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    title: "Skyline Penthouse",
    address: "740 Fifth Avenue, Manhattan",
    price: "$8,1k",
    status: "rented",
    beds: 4,
    area: "390 m²",
    img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    title: "Nordic Pine Chalet",
    address: "15 Alpine Trail, Park City",
    price: "$4,1k",
    status: "vacant",
    beds: 4,
    area: "295 m²",
    img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=600&q=80"
  }
];

let currentLang = "uz";

// 3. MOBIL MENYU VA NAVBAR AKTIV HOLATI
const mobileToggle = document.getElementById("mobileToggle");
const navLinks = document.getElementById("navLinks");

mobileToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    navLinks.classList.remove("open");
  });
});

// 4. MULK KARTALARINI RENDER QILISH
function createPropertyCard(item) {
  const t = translations[currentLang];
  const statusLabel = t[`status_${item.status}`];
  return `
    <div class="prop-item">
      <div class="prop-img-wrap">
        <img src="${item.img}" alt="${item.title}">
        <span class="prop-status ${item.status}">${statusLabel}</span>
      </div>
      <div class="prop-body">
        <div>
          <h4>${item.title}</h4>
          <p class="muted">${item.address}</p>
        </div>
        <div class="prop-footer">
          <div class="prop-price">${item.price}<small>${t.mo}</small></div>
          <button class="btn-explore" onclick="openPropertyModal(${item.id})">${t.explore}</button>
        </div>
      </div>
    </div>
  `;
}

function renderProperties() {
  // Yuqori bento blokda 3 ta top mulk
  document.getElementById("featuredProperties").innerHTML =
    properties.slice(0, 3).map(createPropertyCard).join("");

  // Pastki katalogda barcha filtrlangan mulklar
  const query = document.getElementById("searchInput").value.toLowerCase();
  const status = document.getElementById("statusFilter").value;

  const filtered = properties.filter(p => {
    const matchText = p.title.toLowerCase().includes(query) || p.address.toLowerCase().includes(query);
    const matchStatus = status === "all" || p.status === status;
    return matchText && matchStatus;
  });

  document.getElementById("allPropertiesGrid").innerHTML =
    filtered.map(createPropertyCard).join("");
}

// 5. TILNI ALMASHTIRISH (UZ / RU / EN)
function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang][key]) el.textContent = translations[lang][key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (translations[lang][key]) el.placeholder = translations[lang][key];
  });

  renderProperties();
}

document.querySelectorAll(".lang-btn").forEach(btn => {
  btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
});

// 6. AGENT SEGMENT BARLARI
document.querySelectorAll(".segment-bar").forEach(bar => {
  const filled = Number(bar.dataset.filled);
  const total = Number(bar.dataset.total);
  for (let i = 0; i < total; i++) {
    const span = document.createElement("span");
    if (i < filled) span.classList.add("filled");
    bar.appendChild(span);
  }
});

// 7. MODAL OYNA (TAFSILOTLAR VA YANGI MULK QO'SHISH)
const modalBackdrop = document.getElementById("modalBackdrop");
const modalContent = document.getElementById("modalContent");

function openPropertyModal(id) {
  const item = properties.find(p => p.id === id);
  const t = translations[currentLang];
  modalContent.innerHTML = `
    <img src="${item.img}" style="width:100%; height:190px; object-fit:cover; border-radius:14px; margin-bottom:14px;">
    <h3>${item.title}</h3>
    <p class="muted" style="margin-bottom:10px;">${item.address}</p>
    <p style="margin-bottom:16px;"><strong>${item.price}${t.mo}</strong> • ${item.beds} xona • ${item.area}</p>
    <button class="btn-primary" style="width:100%" onclick="closeModal()">${t.close}</button>
  `;
  modalBackdrop.classList.add("open");
}

document.getElementById("openAddModal").addEventListener("click", () => {
  const t = translations[currentLang];
  modalContent.innerHTML = `
    <h3 style="margin-bottom:12px;">${t.add_property}</h3>
    <form id="addPropForm">
      <input type="text" id="newTitle" placeholder="Villa / Loft nomi" required>
      <input type="text" id="newAddress" placeholder="Manzil" required>
      <input type="text" id="newPrice" placeholder="Narxi (masalan: $4,5k)" required>
      <select id="newStatus">
        <option value="vacant">${t.status_vacant}</option>
        <option value="offer">${t.status_offer}</option>
        <option value="rented">${t.status_rented}</option>
      </select>
      <button type="submit" class="btn-primary" style="width:100%">${t.save}</button>
    </form>
  `;
  modalBackdrop.classList.add("open");

  document.getElementById("addPropForm").addEventListener("submit", (e) => {
    e.preventDefault();
    properties.unshift({
      id: Date.now(),
      title: document.getElementById("newTitle").value,
      address: document.getElementById("newAddress").value,
      price: document.getElementById("newPrice").value,
      status: document.getElementById("newStatus").value,
      beds: 4,
      area: "310 m²",
      img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80"
    });
    renderProperties();
    closeModal();
  });
});

function closeModal() {
  modalBackdrop.classList.remove("open");
}

modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) closeModal();
});

document.getElementById("searchInput").addEventListener("input", renderProperties);
document.getElementById("statusFilter").addEventListener("change", renderProperties);

// Dastlabki ishga tushirish
renderProperties();