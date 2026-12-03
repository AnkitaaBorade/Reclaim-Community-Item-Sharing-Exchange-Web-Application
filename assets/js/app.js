
/* RECLAIM FRONTEND APPLICATION
   Demo-only data is saved in this browser's localStorage.
   No real authentication, payments, messaging or AI service is connected.
*/

(() => {
  'use strict';

  const DB = {
    listings: 'reclaimListingsV2',
    user: 'reclaimUser',
    favourites: 'reclaimFavourites',
    requests: 'reclaimRequests',
    messages: 'reclaimMessages',
    notifications: 'reclaimNotifications',
    transactions: 'reclaimTransactions'
  };

  const categories = [
    'Books & Study Material',
    'School & College Supplies',
    'Academic & Lab Equipment',
    'Electronics & Gadgets',
    'Furniture',
    'Home & Kitchen',
    'Clothing & Accessories',
    'Footwear',
    'Sports & Fitness',
    'Musical Instruments',
    'Tools & Hardware',
    'Toys & Games',
    'Student Essentials',
    'Beauty & Personal Care',
    'Baby & Kids',
    'Automotive',
    'Kitchen Appliances',
    'Office Supplies',
    'Gardening & Outdoor',
    'Pet Supplies',
    'Other'
  ];

  const seed = [
    ['r101','Engineering Mathematics textbook','Books & Study Material','Donate',0,'Good','Pune','Shivajinagar','411005','Useful engineering mathematics textbook with clear notes and a few highlighted pages.','engineering maths college textbook study','assets/images/m3-book.png','Aarav',1],
    ['r102','Casio scientific calculator','School & College Supplies','Sell',500,'Like New','Mumbai','Andheri','400053','Scientific calculator in excellent working condition. Ideal for school and engineering courses.','calculator school college exam','assets/images/scientific-calculator.jpg','Meera',2],
    ['r103','Arduino starter kit','Academic & Lab Equipment','Exchange',null,'Good','Bengaluru','Indiranagar','560038','Arduino board with sensors and jumper wires. Looking to exchange for a Raspberry Pi accessory kit.','arduino electronics engineering project','assets/images/arduino-starter-kit.jpg','Rohan',3],
    ['r104','Wooden study table','Furniture','Sell',1500,'Good','Delhi','Saket','110017','Compact study table with storage shelf. Minor signs of use.','desk furniture study','assets/images/wooden-table.jpg','Nisha',4],
    ['r105','Engineering drawing kit','School & College Supplies','Borrow',null,'Good','Pune','Kothrud','411038','Complete drawing instruments set available to borrow for up to one week.','drawing geometry engineering college','assets/images/engineering-drawing-kit.jpg','Kabir',5],
    ['r106','Indoor monstera plant','Home & Kitchen','Donate',0,'Good','Mumbai','Bandra','400050','Healthy indoor plant. Please bring a small carrier.','plant home decor','assets/images/plant.jpg','Isha',6],
    ['r107','Wireless headphones','Electronics & Gadgets','Exchange',null,'Like New','Hyderabad','Madhapur','500081','Bluetooth headphones. Open to exchanging for a mechanical keyboard.','audio electronics headphones','assets/images/wireless-headphones.jpg','Dev',7],
    ['r108','Lab coat, size M','Academic & Lab Equipment','Sell',250,'Good','Chennai','Guindy','600032','Clean white lab coat suitable for college laboratory sessions.','lab coat safety college','assets/images/lab-coat.jpeg','Ananya',8],
    ['r109','Hostel study lamp','Student Essentials','Sell',350,'Like New','Pune','Viman Nagar','411014','LED study lamp with adjustable neck and multiple brightness levels.','hostel student lamp study','assets/images/hostel-lamp.avif','Ira',9],
['r110','Carrom Board','Toys & Games','Sell',500,'Good','Navi Mumbai','Vashi','400703','Wooden carrom board in good condition with smooth surface, coins, and striker.','carrom board indoor game coins striker','assets/images/carrom-board.webp','Samar',10],    ['r111','City bicycle','Sports & Fitness','Sell',4200,'Good','Mumbai','Powai','400076','Comfortable city bicycle, recently serviced.','cycle bicycle sports','assets/images/bicycle.jpeg','Tara',11],
    ['r112','Backpack for school or college','School & College Supplies','Donate',0,'Fair','Bengaluru','Jayanagar','560041','Large backpack with multiple compartments. Zips work well.','school bag backpack student','assets/images/backpacks.webp','Vikram',12],
    ['r113','Digital multimeter','Academic & Lab Equipment','Borrow',null,'Good','Pune','Baner','411045','Digital multimeter available for a short project or lab assignment.','multimeter electronics lab','assets/images/digital-multimeter.jpg','Neel',13],
    ['r114','Mechanical keyboard','Electronics & Gadgets','Sell',1200,'Like New','Mumbai','Goregaon','400062','Compact mechanical keyboard, fully functional.','keyboard computer electronics','assets/images/keyboard.webp','Riya',14],
    ['r115','Acoustic guitar','Musical Instruments','Exchange',null,'Good','Bengaluru','Koramangala','560034','Acoustic guitar. Open to exchanging for a keyboard or music gear.','guitar music instrument','assets/images/acoustic-guitar.jpg','Arjun',15],
    ['r116','Power drill','Tools & Hardware','Borrow',null,'Good','Delhi','Dwarka','110075','Corded power drill for a weekend home project.','drill tools hardware','assets/images/power-drill.webp','Maya',16],
    ['r117','Novel collection','Books & Study Material','Donate',0,'Good','Chennai','Adyar','600020','A bundle of fiction and non-fiction books looking for another reader.','books novels reading','assets/images/novels.jpg','Sana',17],
    ['r118','Office chair','Furniture','Sell',900,'Fair','Hyderabad','Kondapur','500084','Adjustable office chair with visible signs of use.','chair office furniture','assets/images/office-chair.avif','Kiran',18],
    ['r119','DSLR camera bag','Electronics & Gadgets','Sell',700,'Good','Mumbai','Dadar','400014','Padded camera bag with adjustable dividers.','camera bag photography','assets/images/camera-bag.jpg','Om',19],
    ['r120','Sports badminton racket','Sports & Fitness','Donate',0,'Good','Pune','Aundh','411007','One badminton racket in good condition.','badminton sports racket','assets/images/badminton.jpg','Anvi',20]
  ].map(x => ({
    id:x[0], title:x[1], category:x[2], type:x[3], price:x[4],
    condition:x[5], city:x[6], area:x[7], pin:x[8],
    description:x[9], tags:x[10], image:x[11], owner:x[12],
    distance:x[13]*0.7,
    createdAt:Date.now()-x[13]*3600000,
    status:'active'
  }));

  const read = (key, fallback) => {
    try {
      const v = localStorage.getItem(key);
      return v === null ? fallback : JSON.parse(v);
    } catch {
      return fallback;
    }
  };

  const write = (key, value) =>
    localStorage.setItem(key, JSON.stringify(value));

  const safe = value =>
    String(value ?? '').replace(/[&<>"']/g, c => ({
      '&':'&amp;',
      '<':'&lt;',
      '>':'&gt;',
      '"':'&quot;',
      "'":'&#39;'
    }[c]));

  const money = n =>
    '₹' + Number(n || 0).toLocaleString('en-IN');

  const date = n =>
    new Date(n || Date.now()).toLocaleDateString('en-IN', {
      day:'numeric',
      month:'short',
      year:'numeric'
    });

 const listings = () => {
    let a = read(DB.listings, null);
    if (!Array.isArray(a)) {
      write(DB.listings, seed);
      return seed;
    }
    const seedMap = new Map(seed.map(item => [item.id, item]));
    const updated = a.map(item =>
      seedMap.has(item.id)
        ? { ...item, ...seedMap.get(item.id), status: item.status }
        : item
    );
    seed.forEach(seedItem => {
      if (!updated.some(item => item.id === seedItem.id)) {
        updated.push(seedItem);
      }
    });
    write(DB.listings, updated);
    return updated;
  };

  const active = () =>
    listings().filter(x => x.status === 'active');

  const user = () =>
    read(DB.user, {name:'You', email:'', city:''});

  // Keep the shared navigation in sync with the demo session on every page.
  function syncAuthNav() {
    const actions = document.querySelector(
      '.site-nav .navbar-collapse > .d-flex'
    );
    if (!actions) return;

    const current = read(DB.user, null);
    if (!current || !current.email) return;

    actions.innerHTML = `
      <a class="btn btn-outline-forest" href="profile.html">
        <i class="bi bi-person-circle me-1"></i>
        ${safe(current.name || 'My profile')}
      </a>
      <button class="btn btn-reclaim" type="button" id="navLogoutBtn">
        Log out
      </button>
    `;

    actions.querySelector('#navLogoutBtn')?.addEventListener('click', () => {
      localStorage.removeItem(DB.user);
      toast('You have logged out of the Reclaim demo.');
      location.href = 'index.html';
    });
  }

  const toast = message => {
    if (typeof window.showToast === 'function') {
      window.showToast(message);
    } else {
      const el = document.createElement('div');
      el.textContent = message;
      el.style.cssText =
        'position:fixed;right:20px;bottom:20px;background:#174D3A;color:white;padding:14px 20px;border-radius:12px;z-index:99999';
      document.body.append(el);
      setTimeout(() => el.remove(), 2600);
    }
  };

  const addNotification = message => {
    const n = read(DB.notifications, []);
    n.unshift({
      id:'n' + Date.now(),
      message,
      createdAt:Date.now(),
      read:false
    });
    write(DB.notifications, n);
  };

  const getMine = () =>
    listings().filter(i => i.owner === 'You' || i.owner === user().name);

  const itemCost = i =>
    i.type === 'Donate' ? 'Free' :
    i.type === 'Sell' ? money(i.price) :
    i.type === 'Borrow' ? 'Borrow' : 'Exchange';

  const imageHTML = i => {
  const src = i.image || i.images?.[0] || '';

  if (!src) {
    return '<div class="d-flex align-items-center justify-content-center h-100 text-muted">No image</div>';
  }

  return `<img
    src="${safe(src)}"
    alt="${safe(i.title)}"
    style="width:100%;height:100%;object-fit:cover;"
    onerror="this.alt='Image not loading'; this.style.display='none';"
  >`;
};

  const card = i => `
    <article class="listing-card">
      <a href="item-details.html?id=${encodeURIComponent(i.id)}" class="text-decoration-none">
        <div class="listing-photo">${imageHTML(i)}</div>
      </a>
      <div class="listing-body">
        <div class="d-flex justify-content-between align-items-center">
          <span class="type-pill type-${i.type.toLowerCase()}">${safe(i.type)}</span>
          <button class="btn btn-sm btn-light" type="button"
            data-fav="${safe(i.id)}" aria-label="Save ${safe(i.title)}">
            <i class="bi bi-heart"></i>
          </button>
        </div>
        <h3>
          <a href="item-details.html?id=${encodeURIComponent(i.id)}"
            class="text-decoration-none">${safe(i.title)}</a>
        </h3>  
        <div class="price" style="font-weight:800;color:#c2410c;">${itemCost(i)}</div>
        <div class="listing-meta mt-2">
          <i class="bi bi-geo-alt"></i>
          ${safe(i.area)}, ${safe(i.city)} · ${safe(i.condition)}
        </div>
        <div class="listing-meta mt-1">Listed ${date(i.createdAt)}</div>
      </div>
    </article>`;

  function bindFavourites(root = document) {
    root.querySelectorAll('[data-fav]').forEach(btn => {
      const id = btn.dataset.fav;

      const refresh = () => {
        const f = read(DB.favourites, []);
        btn.innerHTML = f.includes(id)
          ? '<i class="bi bi-heart-fill text-danger"></i>'
          : '<i class="bi bi-heart"></i>';
        btn.setAttribute('aria-pressed', String(f.includes(id)));
      };

      refresh();

      btn.onclick = () => {
        let f = read(DB.favourites, []);
        f = f.includes(id) ? f.filter(x => x !== id) : [...f, id];
        write(DB.favourites, f);
        refresh();
        toast(f.includes(id) ? 'Added to wishlist' : 'Removed from wishlist');
      };
    });
  }

  function renderGrid(el, items) {
    if (!el) return;

    el.innerHTML = items.length
      ? `<div class="listing-grid">${items.map(card).join('')}</div>`
      : `<div class="empty-state">
           <i class="bi bi-search"></i>
           <h3 class="mt-3">No items found</h3>
           <p class="text-muted">Try changing your search or clearing filters.</p>
           <a class="btn btn-outline-forest" href="explore.html">Explore all items</a>
         </div>`;

    bindFavourites(el);
  }

  function pageRoot(name) {
    return document.querySelector(`[data-page="${name}"]`);
  }

  function setupExplore() {
    const root = pageRoot('explore');
    const app = root?.querySelector('#appContent');
    if (!app) return;

    app.innerHTML = `
      <div class="row g-4">
        <aside class="col-lg-3">
          <div class="filter-panel">
            <div class="d-flex justify-content-between align-items-center">
              <h2 class="h5 filter-title">Filters</h2>
              <button class="btn btn-sm btn-link" id="clearFilters">Clear all</button>
            </div>

            <div class="filter-group">
              <label class="form-label" for="q">Search items</label>
              <input id="q" class="form-control" placeholder="Books, calculator, lamp...">
            </div>

            <div class="filter-group">
              <label class="form-label" for="category">Categories</label>
              <select id="category" class="form-select" multiple size="7">
                ${categories.map(c => `<option>${safe(c)}</option>`).join('')}
              </select>
              <small class="text-muted">Use Ctrl/Cmd to choose more than one.</small>
            </div>

            <div class="filter-group">
              <label class="form-label" for="type">Listing type</label>
              <select id="type" class="form-select">
                <option value="">All types</option>
                ${['Donate','Sell','Exchange','Borrow'].map(t => `<option>${t}</option>`).join('')}
              </select>
            </div>

            <div class="filter-group">
              <label class="form-label" for="priceMode">Price</label>
              <select id="priceMode" class="form-select mb-2">
                <option value="">All prices</option>
                <option value="free">Free only</option>
                <option value="range">Paid items by price</option>
              </select>
              <div class="row g-2">
                <div class="col">
                  <input id="min" type="number" min="0" class="form-control" placeholder="Min ₹">
                </div>
                <div class="col">
                  <input id="max" type="number" min="0" class="form-control" placeholder="Max ₹">
                </div>
              </div>
            </div>

            <div class="filter-group">
              <label class="form-label" for="condition">Condition</label>
              <select id="condition" class="form-select">
                <option value="">Any condition</option>
                ${['New','Like New','Good','Fair'].map(t => `<option>${t}</option>`).join('')}
              </select>
            </div>

            <div class="filter-group">
              <label class="form-label" for="dateFilter">Date listed</label>
              <select id="dateFilter" class="form-select">
                <option value="0">Any time</option>
                <option value="1">Today</option>
                <option value="7">Last 7 days</option>
                <option value="30">Last 30 days</option>
              </select>
            </div>

            <div class="filter-group">
              <label class="form-label">Location</label>
              <input id="city" class="form-control mb-2" placeholder="City">
              <input id="area" class="form-control mb-2" placeholder="Area / locality">
              <input id="pin" class="form-control mb-2" placeholder="PIN code">
              <label class="form-label" for="radius">Distance</label>
              <select id="radius" class="form-select">
                <option value="">Any distance</option>
                <option value="5">Within 5 km</option>
                <option value="10">Within 10 km</option>
                <option value="25">Within 25 km</option>
                <option value="50">Within 50 km</option>
              </select>
              <small class="text-muted">Sample distances in this frontend demo.</small>
            </div>
          </div>
        </aside>

        <section class="col-lg-9">
          <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3">
            <div>
              <h2 class="h4 mb-1">Available items</h2>
              <span id="resultCount" class="text-muted small"></span>
            </div>
            <select id="sort" class="form-select" style="max-width:220px">
              <option value="new">Newest first</option>
              <option value="old">Oldest first</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
              <option value="near">Nearest first</option>
              <option value="updated">Recently updated</option>
            </select>
          </div>
          <div id="chips" class="active-chips mb-3"></div>
          <div id="results"></div>
          <div class="text-center mt-4">
            <button class="btn btn-outline-forest" id="loadMore">Load more</button>
          </div>
        </section>
      </div>`;

    const ids = [
      'q','category','type','priceMode','min','max','condition',
      'dateFilter','city','area','pin','radius','sort'
    ];

    const params = new URLSearchParams(location.search);
    if (params.get('search')) {
      app.querySelector('#q').value = params.get('search');
    }

    const typeMap = {
      swap:'Exchange',
      exchange:'Exchange',
      lend:'Borrow',
      donate:'Donate',
      sell:'Sell'
    };

    if (params.get('type')) {
      app.querySelector('#type').value =
        typeMap[params.get('type').toLowerCase()] || params.get('type');
    }

    if (params.get('category')) {
      const term = params.get('category').toLowerCase();
      [...app.querySelector('#category').options].forEach(o => {
        if (o.text.toLowerCase().includes(term)) o.selected = true;
      });
    }

    let pageSize = 9;
    let shown = pageSize;

    function apply() {
      const v = id => app.querySelector('#' + id).value;
      const q = v('q').trim().toLowerCase();
      const cats = [...app.querySelector('#category').selectedOptions].map(o => o.value);
      const type = v('type');
      const mode = v('priceMode');
      const min = v('min') === '' ? 0 : Number(v('min'));
      const max = v('max') === '' ? Infinity : Number(v('max'));
      const cond = v('condition');
      const days = Number(v('dateFilter'));
      const city = v('city').trim().toLowerCase();
      const area = v('area').trim().toLowerCase();
      const pin = v('pin').trim();
      const radius = v('radius') === '' ? Infinity : Number(v('radius'));
      const sort = v('sort');

      let found = active().filter(i => {
        const hay = [
          i.title, i.category, i.description, i.tags, i.city, i.area
        ].join(' ').toLowerCase();

        const paid = i.type === 'Sell';

        return (!q || hay.includes(q)) &&
          (!cats.length || cats.includes(i.category)) &&
          (!type || i.type === type) &&
          (!cond || i.condition === cond) &&
          (!city || i.city.toLowerCase().includes(city)) &&
          (!area || i.area.toLowerCase().includes(area)) &&
          (!pin || String(i.pin || '').includes(pin)) &&
          (!days || Date.now() - i.createdAt <= days * 86400000) &&
          (radius === Infinity || Number(i.distance || 0) <= radius) &&
          (mode !== 'free' || i.type === 'Donate') &&
          (mode !== 'range' || (paid && Number(i.price) >= min && Number(i.price) <= max)) &&
          ((mode === 'range' || (!min && max === Infinity)) ||
            (paid && Number(i.price) >= min && Number(i.price) <= max));
      });

      found.sort((a, b) =>
        sort === 'old' ? a.createdAt - b.createdAt :
        sort === 'low' ? priceVal(a) - priceVal(b) :
        sort === 'high' ? priceVal(b) - priceVal(a) :
        sort === 'near' ? a.distance - b.distance :
        sort === 'updated'
          ? (b.updatedAt || b.createdAt) - (a.updatedAt || a.createdAt)
          : b.createdAt - a.createdAt
      );

      app.querySelector('#resultCount').textContent =
        `${found.length} matching item${found.length === 1 ? '' : 's'}`;

      const chips = [
        q ? 'Search: ' + q : '',
        ...cats,
        type,
        mode === 'free' ? 'Free only' : mode === 'range' ? 'Price range' : '',
        cond, city, area, pin,
        days ? 'Last ' + days + ' days' : ''
      ].filter(Boolean);

      app.querySelector('#chips').innerHTML =
        chips.map(x => `<span class="filter-chip">${safe(x)}</span>`).join('');

      renderGrid(app.querySelector('#results'), found.slice(0, shown));
      app.querySelector('#loadMore').hidden = shown >= found.length;
    }

    const priceVal = i =>
      i.type === 'Sell' ? Number(i.price) :
      i.type === 'Donate' ? 0 : 999999;

    ids.forEach(id => {
      const el = app.querySelector('#' + id);
      el.addEventListener('input', () => {
        shown = pageSize;
        apply();
      });
      el.addEventListener('change', () => {
        shown = pageSize;
        apply();
      });
    });

    app.querySelector('#clearFilters').onclick = () => {
      ids.forEach(id => {
        const el = app.querySelector('#' + id);
        if (id === 'category') {
          [...el.options].forEach(o => o.selected = false);
        } else {
          el.value = '';
        }
      });
      shown = pageSize;
      apply();
    };

    app.querySelector('#loadMore').onclick = () => {
      shown += pageSize;
      apply();
    };

    apply();
  }

  function setupCreate() {
    const app = pageRoot('create')?.querySelector('#appContent');
    if (!app) return;

    const params = new URLSearchParams(location.search);
    const editId = params.get('edit');
    const allAtStart = listings();
    const editingItem = editId
      ? allAtStart.find(item =>
          item.id === editId &&
          (item.owner === 'You' || item.owner === user().name)
        )
      : null;

    if (editId && !editingItem) {
      app.innerHTML = `
        <div class="empty-state">
          <i class="bi bi-exclamation-circle"></i>
          <h3 class="mt-3">Listing not found</h3>
          <p class="text-muted">This listing may have been removed or may not belong to your account.</p>
          <a class="btn btn-reclaim" href="my-listings.html">Back to My Listings</a>
        </div>`;
      return;
    }

    app.innerHTML = `
      <div class="row g-4">
        <div class="col-lg-8">
          <form class="form-card" id="listingForm">
            <div class="row g-3">
              <div class="col-md-8">
                <label class="form-label" for="listingTitle">Item name *</label>
                <input id="listingTitle" class="form-control" name="title"
                  maxlength="90" required placeholder="e.g. Scientific calculator">
              </div>
              <div class="col-md-4">
                <label class="form-label">Category *</label>
                <select class="form-select" name="category" required>
                  ${categories.map(c => `<option>${safe(c)}</option>`).join('')}
                </select>
              </div>
              <div class="col-md-6">
                <label class="form-label">Listing type *</label>
                <select class="form-select" name="type" id="listingType">
                  <option>Donate</option>
                  <option>Sell</option>
                  <option>Exchange</option>
                  <option>Borrow</option>
                </select>
              </div>
              <div class="col-md-6">
                <label class="form-label">Condition *</label>
                <select class="form-select" name="condition">
                  <option>New</option>
                  <option>Like New</option>
                  <option selected>Good</option>
                  <option>Fair</option>
                </select>
              </div>
              <div class="col-md-6" id="priceWrap" hidden>
                <label class="form-label">Selling price (₹) *</label>
                <input class="form-control" name="price" type="number"
                  min="1" placeholder="500">
              </div>
              <div class="col-md-6" id="extraWrap">
                <label class="form-label" id="extraLabel">Extra details</label>
                <input class="form-control" name="extra"
                  placeholder="What would you like in exchange? / Borrow duration">
              </div>
              <div class="col-12">
                <label class="form-label">Description *</label>
                <textarea class="form-control" name="description" rows="4"
                  required placeholder="Describe condition, features and what is included."></textarea>
              </div>
              <div class="col-md-4">
                <label class="form-label">City *</label>
                <input class="form-control" name="city" required placeholder="Pune">
              </div>
              <div class="col-md-4">
                <label class="form-label">Area / locality *</label>
                <input class="form-control" name="area" required placeholder="Kothrud">
              </div>
              <div class="col-md-4">
                <label class="form-label">PIN code</label>
                <input class="form-control" name="pin" inputmode="numeric"
                  maxlength="6" placeholder="411038">
              </div>

              <div class="col-12">
                <label class="form-label d-block">
                  Item photos <span class="text-muted fw-normal">(up to 5)</span>
                </label>
                <p class="small text-muted mb-2">
                  Take a photo with your camera or choose existing photos from your device.
                </p>
                <div class="d-flex flex-wrap gap-2">
                  <button class="btn btn-outline-forest" type="button" id="takePhotoBtn">
                    <i class="bi bi-camera me-1"></i> Take photo
                  </button>
                  <button class="btn btn-outline-forest" type="button" id="choosePhotosBtn">
                    <i class="bi bi-images me-1"></i> Upload from gallery
                  </button>
                </div>
                <input class="d-none" type="file" id="cameraInput"
                  accept="image/*" capture="environment">
                <input class="d-none" type="file" id="galleryInput"
                  accept="image/*" multiple>
                <div id="photoPreview" class="d-flex flex-wrap gap-3 mt-3"
                  aria-live="polite"></div>
                <small class="text-muted d-block mt-2">
                  Use clear photos of the actual item. Images are resized in this demo before being saved in your browser.
                </small>
              </div>

              <div class="col-12">
                <label class="form-label">Search tags</label>
                <input class="form-control" name="tags"
                  placeholder="college, textbook, engineering">
              </div>
              <div class="col-12">
                <div class="app-alert small">
                  Share only an approximate area publicly. Arrange exact pickup details privately after a request is accepted.
                </div>
              </div>
              <div class="col-12 d-flex gap-2 flex-wrap">
                <button class="btn btn-reclaim" id="publishListingBtn" type="submit">
                  ${editingItem ? 'Save Changes' : 'Publish listing'}
                </button>
                <a class="btn btn-outline-forest" href="my-listings.html">Cancel</a>
              </div>
            </div>
          </form>
        </div>

        <div class="col-lg-4">
          <div class="app-panel">
            <h3 class="h5">Make your listing useful</h3>
            <ul class="small text-muted">
              <li>Choose the closest category.</li>
              <li>Describe any wear or missing parts.</li>
              <li>Upload clear photos from different angles.</li>
              <li>For Borrow, mention the return duration.</li>
              <li>For Exchange, mention what you want.</li>
            </ul>
            <a href="ai-studio.html">Try AI Listing Studio →</a>
          </div>
        </div>
      </div>`;

    const form = app.querySelector('#listingForm');
    const type = form.querySelector('#listingType');
    const priceWrap = form.querySelector('#priceWrap');
    const extraLabel = form.querySelector('#extraLabel');
    const priceInput = form.querySelector('[name="price"]');
    const cameraInput = form.querySelector('#cameraInput');
    const galleryInput = form.querySelector('#galleryInput');
    const preview = form.querySelector('#photoPreview');
    const selectedPhotos = [];

    function toggle() {
      priceWrap.hidden = type.value !== 'Sell';
      priceInput.required = type.value === 'Sell';
      extraLabel.textContent = type.value === 'Borrow'
        ? 'Borrow duration / return details'
        : type.value === 'Exchange'
          ? 'What would you like in exchange?'
          : 'Additional details (optional)';
    }

    type.addEventListener('change', toggle);

    function renderPhotoPreviews() {
      preview.innerHTML = selectedPhotos.map((photo, index) => `
        <div class="position-relative" style="width:112px">
          <img src="${safe(photo.data)}"
            alt="Selected item photo ${index + 1}"
            class="rounded-3 border"
            style="width:112px;height:104px;object-fit:cover">
          <button type="button"
            class="btn btn-sm btn-danger rounded-circle position-absolute top-0 end-0 translate-middle"
            data-remove-photo="${index}"
            aria-label="Remove photo ${index + 1}"
            style="width:28px;height:28px;padding:0">×</button>
          <span class="small text-muted d-block text-truncate">
            ${safe(photo.name)}
          </span>
        </div>`).join('');

      preview.querySelectorAll('[data-remove-photo]').forEach(button => {
        button.addEventListener('click', () => {
          selectedPhotos.splice(Number(button.dataset.removePhoto), 1);
          renderPhotoPreviews();
        });
      });
    }

    // When editing, prefill the existing listing and its saved photos.
    if (editingItem) {
      form.elements.title.value = editingItem.title || '';
      form.elements.category.value = editingItem.category || 'Other';
      form.elements.type.value = editingItem.type || 'Donate';
      form.elements.condition.value = editingItem.condition || 'Good';
      form.elements.price.value = editingItem.price ?? '';
      form.elements.extra.value = editingItem.extra || '';
      form.elements.description.value = editingItem.description || '';
      form.elements.city.value = editingItem.city || '';
      form.elements.area.value = editingItem.area || '';
      form.elements.pin.value = editingItem.pin || '';
      form.elements.tags.value = editingItem.tags || '';

      const oldPhotos =
        Array.isArray(editingItem.images) && editingItem.images.length
          ? editingItem.images
          : (editingItem.image ? [editingItem.image] : []);

      oldPhotos.slice(0, 5).forEach((src, index) => {
        selectedPhotos.push({
          data: src,
          name: `Existing photo ${index + 1}`
        });
      });
    }

    toggle();
    renderPhotoPreviews();

    form.querySelector('#takePhotoBtn').addEventListener('click', () => cameraInput.click());
    form.querySelector('#choosePhotosBtn').addEventListener('click', () => galleryInput.click());

    function compressImage(file) {
      return new Promise((resolve, reject) => {
        if (!file.type.startsWith('image/')) {
          reject(new Error('Please select an image file.'));
          return;
        }
        if (file.size > 12 * 1024 * 1024) {
          reject(new Error('Each image must be smaller than 12 MB.'));
          return;
        }

        const reader = new FileReader();
        reader.onerror = () => reject(new Error('Could not read this image.'));
        reader.onload = () => {
          const image = new Image();
          image.onerror = () => reject(new Error('This image could not be opened.'));
          image.onload = () => {
            const maxSide = 1280;
            const scale = Math.min(
              1,
              maxSide / Math.max(image.width, image.height)
            );
            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, Math.round(image.width * scale));
            canvas.height = Math.max(1, Math.round(image.height * scale));
            const context = canvas.getContext('2d');
            context.drawImage(image, 0, 0, canvas.width, canvas.height);
            resolve({
              data: canvas.toDataURL('image/jpeg', 0.76),
              name: file.name
            });
          };
          image.src = reader.result;
        };
        reader.readAsDataURL(file);
      });
    }

    async function addFiles(fileList) {
      const files = Array.from(fileList || []);
      if (!files.length) return;

      const remaining = 5 - selectedPhotos.length;
      if (remaining <= 0) {
        toast('You can add up to 5 photos.');
        return;
      }
      if (files.length > remaining) {
        toast('Only the first ' + remaining + ' photo(s) will be added.');
      }

      for (const file of files.slice(0, remaining)) {
        try {
          const photo = await compressImage(file);
          selectedPhotos.push(photo);
          renderPhotoPreviews();
        } catch (error) {
          toast(error.message || 'Could not add this photo.');
        }
      }
    }

    cameraInput.addEventListener('change', async () => {
      await addFiles(cameraInput.files);
      cameraInput.value = '';
    });

    galleryInput.addEventListener('change', async () => {
      await addFiles(galleryInput.files);
      galleryInput.value = '';
    });

    form.onsubmit = event => {
      event.preventDefault();
      const f = new FormData(form);

      if (f.get('type') === 'Sell' && Number(f.get('price')) <= 0) {
        toast('Enter a selling price greater than zero.');
        return;
      }

      const all = listings();
      const now = Date.now();

      const common = {
        title: String(f.get('title')).trim(),
        category: f.get('category'),
        type: f.get('type'),
        price: f.get('type') === 'Sell' ? Number(f.get('price')) : null,
        condition: f.get('condition'),
        city: String(f.get('city')).trim(),
        area: String(f.get('area')).trim(),
        pin: String(f.get('pin')).trim(),
        description: String(f.get('description')).trim(),
        tags: String(f.get('tags')).trim(),
        image: selectedPhotos[0]?.data || '',
        images: selectedPhotos.map(photo => photo.data),
        extra: String(f.get('extra')).trim()
      };

      if (editingItem) {
        const index = all.findIndex(item =>
          item.id === editingItem.id &&
          (item.owner === 'You' || item.owner === user().name)
        );

        if (index === -1) {
          toast('This listing could not be found. Please refresh and try again.');
          return;
        }

        all[index] = {
          ...all[index],
          ...common,
          updatedAt: now
        };
      } else {
        all.unshift({
          id: 'u' + now,
          ...common,
          owner: user().name || 'You',
          createdAt: now,
          updatedAt: now,
          distance: 0,
          status: 'active'
        });
      }

      try {
        write(DB.listings, all);
      } catch (error) {
        toast('Listing could not be saved. Try fewer or smaller photos.');
        return;
      }

      if (editingItem) {
        addNotification('Your listing “' + common.title + '” has been updated.');
        toast('Listing updated successfully!');
      } else {
        addNotification('Your listing “' + common.title + '” has been published.');
        toast('Listing published successfully!');
      }

      location.href = 'my-listings.html';
    };
  }

  function setupDashboard() {
    const app = pageRoot('dashboard')?.querySelector('#appContent');
    if (!app) return;

    const mine = getMine();
    const req = read(DB.requests, []);
    const fav = read(DB.favourites, []);
    const tx = read(DB.transactions, []);

    app.innerHTML = `
      <div class="row g-3 mb-4">
        <div class="col-6 col-lg-3">
          <div class="stat-card">
            <div class="stat-value">${mine.filter(i => i.status === 'active').length}</div>
            <div class="stat-label">Active listings</div>
          </div>
        </div>
        <div class="col-6 col-lg-3">
          <div class="stat-card">
            <div class="stat-value">${req.length}</div>
            <div class="stat-label">Requests</div>
          </div>
        </div>
        <div class="col-6 col-lg-3">
          <div class="stat-card">
            <div class="stat-value">${fav.length}</div>
            <div class="stat-label">Saved items</div>
          </div>
        </div>
        <div class="col-6 col-lg-3">
          <div class="stat-card">
            <div class="stat-value">${tx.length}</div>
            <div class="stat-label">Demo transactions</div>
          </div>
        </div>
      </div>

      <div class="row g-4">
        <div class="col-lg-8">
          <div class="app-panel">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <h2 class="h5 mb-0">Your recent listings</h2>
              <a href="my-listings.html">Manage all</a>
            </div>
            <div id="dashListings"></div>
          </div>
          <div class="app-panel mt-4">
            <h2 class="h5">Recent activity</h2>
            ${req.length
              ? `<p class="mb-1">You have ${req.length} request(s) in your demo inbox.</p>`
              : '<p class="text-muted mb-0">Your listing and request activity will appear here.</p>'}
          </div>
        </div>

        <div class="col-lg-4">
          <div class="app-panel">
            <h2 class="h5">Quick actions</h2>
            <div class="d-grid gap-2">
              <a class="btn btn-reclaim" href="create-listing.html">+ List an item</a>
              <a class="btn btn-outline-forest" href="explore.html">Explore marketplace</a>
              <a class="btn btn-outline-forest" href="requests.html">View requests</a>
              <a class="btn btn-outline-forest" href="messages.html">Open messages</a>
              <a class="btn btn-outline-forest" href="wishlist.html">My wishlist</a>
              <a class="btn btn-outline-forest" href="profile.html">Edit profile</a>
            </div>
          </div>
        </div>
      </div>`;

    renderGrid(app.querySelector('#dashListings'), mine.slice(0, 3));
  }

  function setupMyListings() {
    const app = pageRoot('my-listings')?.querySelector('#appContent');
    if (!app) return;

    function draw() {
      const mine = getMine();

      app.innerHTML = `
        <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
          <p class="text-muted mb-0">${mine.length} listing(s) in your account</p>
          <a class="btn btn-reclaim" href="create-listing.html">+ Add listing</a>
        </div>

        <div class="table-wrap">
          <table class="table align-middle mb-0">
            <thead>
              <tr>
                <th>Item</th>
                <th>Type</th>
                <th>Price</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${mine.map(i => `
                <tr>
                  <td>
                    <strong>${safe(i.title)}</strong>
                    <div class="small text-muted">${safe(i.category)}</div>
                  </td>
                  <td>${safe(i.type)}</td>
                  <td>${itemCost(i)}</td>
                  <td>${safe(i.status)}</td>
                  <td class="text-nowrap">
                    <a class="btn btn-sm btn-outline-forest"
                      href="item-details.html?id=${encodeURIComponent(i.id)}">View</a>
                    <a class="btn btn-sm btn-outline-forest"
                      href="create-listing.html?edit=${encodeURIComponent(i.id)}">Edit</a>
                    <button class="btn btn-sm btn-outline-forest"
                      data-pause="${safe(i.id)}">
                      ${i.status === 'paused' ? 'Activate' : 'Pause'}
                    </button>
                    <button class="btn btn-sm btn-outline-danger"
                      data-delete="${safe(i.id)}">Delete</button>
                  </td>
                </tr>`).join('') || `
                <tr>
                  <td colspan="5" class="text-center p-4">
                    No listings yet. Create your first listing.
                  </td>
                </tr>`}
            </tbody>
          </table>
        </div>`;

      app.querySelectorAll('[data-pause]').forEach(button => {
        button.onclick = () => {
          const all = listings();
          const item = all.find(x => x.id === button.dataset.pause);
          if (item) {
            item.status = item.status === 'paused' ? 'active' : 'paused';
            write(DB.listings, all);
            draw();
          }
        };
      });

      app.querySelectorAll('[data-delete]').forEach(button => {
        button.onclick = () => {
          if (!confirm('Delete this listing?')) return;
          const all = listings();
          const item = all.find(x => x.id === button.dataset.delete);
          if (item) {
            item.status = 'deleted';
            write(DB.listings, all);
            draw();
          }
        };
      });
    }

    draw();
  }

  function setupDetails() {
    const app = pageRoot('details')?.querySelector('#appContent');
    if (!app) return;

    const id = new URLSearchParams(location.search).get('id');
    const item = active().find(x => x.id === id);

    if (!item) {
      app.innerHTML = `
        <div class="empty-state">
          <i class="bi bi-box-seam"></i>
          <h3>Item not found</h3>
          <p>This listing may have been removed or paused.</p>
          <a class="btn btn-reclaim" href="explore.html">Back to marketplace</a>
        </div>`;
      return;
    }

    const related = active()
      .filter(x => x.id !== item.id && x.category === item.category)
      .slice(0, 3);

    app.innerHTML = `
      <div class="row g-4">
        <div class="col-lg-6">
          <div class="listing-photo rounded-4" style="height:390px">
            ${imageHTML(item)}
          </div>
        </div>
        <div class="col-lg-6">
          <span class="type-pill type-${item.type.toLowerCase()}">${safe(item.type)}</span>
          <h2 class="mt-3">${safe(item.title)}</h2>
          <div class="price fs-3" style="font-weight:700;color:#4c1d95;">${itemCost(item)}</div>          <p class="text-muted mt-2">
            ${safe(item.condition)} · ${safe(item.area)}, ${safe(item.city)}
            ${item.pin ? '· ' + safe(item.pin) : ''}
          </p>
          <p>${safe(item.description)}</p>
          <p><strong>Category:</strong> ${safe(item.category)}</p>
          <p><strong>Listed by:</strong> ${safe(item.owner)}</p>
          ${item.extra
            ? `<p><strong>Additional details:</strong> ${safe(item.extra)}</p>`
            : ''}
          <div class="d-flex flex-wrap gap-2">
            <button class="btn btn-reclaim" id="sendRequest">
              ${item.type === 'Borrow' ? 'Request to borrow' :
                item.type === 'Exchange' ? 'Propose exchange' :
                item.type === 'Donate' ? 'Request this item' : 'Contact seller'}
            </button>
            <button class="btn btn-outline-forest" id="saveItem">
              <i class="bi bi-heart"></i> Save item
            </button>
            <a class="btn btn-outline-forest"
              href="messages.html?item=${encodeURIComponent(item.id)}">
              Message owner
            </a>
          </div>
          <p class="small text-muted mt-3">
            Demo only: this request is stored locally in this browser.
            Arrange exact pickup details privately after acceptance.
          </p>
        </div>
      </div>

      ${related.length ? `
        <section class="mt-5">
          <h2 class="h4 mb-3">Similar items</h2>
          <div id="relatedItems"></div>
        </section>` : ''}`;

    if (related.length) {
      renderGrid(app.querySelector('#relatedItems'), related);
    }

    app.querySelector('#sendRequest').onclick = () => {
      const requests = read(DB.requests, []);

      if (requests.some(x => x.itemId === item.id && x.status === 'Pending')) {
        toast('You already have a pending request for this item.');
        return;
      }

      requests.unshift({
        id: 'q' + Date.now(),
        itemId: item.id,
        title: item.title,
        type: item.type,
        status: 'Pending',
        date: Date.now(),
        owner: item.owner
      });

      write(DB.requests, requests);
      addNotification('Your request for “' + item.title + '” was sent.');
      toast('Request sent in this demo.');
    };

    app.querySelector('#saveItem').onclick = () => {
      let f = read(DB.favourites, []);
      f = f.includes(item.id)
        ? f.filter(x => x !== item.id)
        : [...f, item.id];

      write(DB.favourites, f);
      toast(f.includes(item.id) ? 'Saved to wishlist' : 'Removed from wishlist');
    };
  }

  function setupSimpleList(kind) {
    const app = pageRoot(kind)?.querySelector('#appContent');
    if (!app) return;

    if (kind === 'wishlist') {
      renderGrid(
        app,
        active().filter(i => read(DB.favourites, []).includes(i.id))
      );
      return;
    }

    if (kind === 'recommendations') {
      const mine = getMine();
      const prefs = mine.map(x => x.category);
      const rec = active()
        .filter(x => !mine.some(m => m.id === x.id))
        .map(x => ({
          ...x,
          match: prefs.includes(x.category) ? 35 : 10
        }))
        .sort((a, b) => b.match - a.match)
        .slice(0, 9);

      app.innerHTML = `
        <p class="text-muted mb-3">
          Demo recommendations based on listing categories and recent activity.
        </p>
        <div id="recommendationGrid"></div>`;

      renderGrid(app.querySelector('#recommendationGrid'), rec);
      return;
    }

    if (kind === 'requests') {
      const rows = read(DB.requests, []);

      app.innerHTML = rows.length ? `
        <div class="table-wrap">
          <table class="table align-middle mb-0">
            <thead>
              <tr>
                <th>Item</th><th>Type</th><th>Request date</th>
                <th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${rows.map(r => `
                <tr>
                  <td>${safe(r.title)}</td>
                  <td>${safe(r.type)}</td>
                  <td>${date(r.date)}</td>
                  <td>
                    <span class="badge text-bg-${
                      r.status === 'Accepted' ? 'success' :
                      r.status === 'Rejected' ? 'danger' : 'secondary'
                    }">${safe(r.status)}</span>
                  </td>
                  <td class="text-nowrap">
                    ${r.status === 'Pending' ? `
                      <button class="btn btn-sm btn-success" data-accept="${safe(r.id)}">Accept</button>
                      <button class="btn btn-sm btn-outline-danger" data-reject="${safe(r.id)}">Reject</button>
                      <button class="btn btn-sm btn-outline-secondary" data-cancel="${safe(r.id)}">Cancel</button>
                    ` : ''}
                  </td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>` : `
        <div class="empty-state">
          <i class="bi bi-inbox"></i>
          <h3>No requests yet</h3>
          <p>Request an item from the marketplace and it will appear here.</p>
          <a class="btn btn-reclaim" href="explore.html">Explore items</a>
        </div>`;

      app.querySelectorAll('[data-accept]').forEach(b => b.onclick = () => {
        const all = read(DB.requests, []);
        const r = all.find(x => x.id === b.dataset.accept);
        if (!r) return;

        r.status = 'Accepted';
        write(DB.requests, all);

        const tx = read(DB.transactions, []);
        if (!tx.some(x => x.requestId === r.id)) {
          tx.unshift({
            id: 't' + Date.now(),
            requestId: r.id,
            itemId: r.itemId,
            title: r.title,
            type: r.type,
            status: r.type === 'Borrow' ? 'Borrowing' : 'Handover pending',
            date: Date.now()
          });
        }

        write(DB.transactions, tx);
        addNotification('Your request for “' + r.title + '” was accepted.');
        toast('Request accepted; demo transaction created.');
        setupSimpleList('requests');
      });

      app.querySelectorAll('[data-reject]').forEach(b => b.onclick = () => {
        const all = read(DB.requests, []);
        const r = all.find(x => x.id === b.dataset.reject);
        if (r) {
          r.status = 'Rejected';
          write(DB.requests, all);
          addNotification('Your request for “' + r.title + '” was rejected.');
          setupSimpleList('requests');
        }
      });

      app.querySelectorAll('[data-cancel]').forEach(b => b.onclick = () => {
        write(
          DB.requests,
          read(DB.requests, []).filter(r => r.id !== b.dataset.cancel)
        );
        setupSimpleList('requests');
      });

      return;
    }

    if (kind === 'transactions') {
      const tx = read(DB.transactions, []);

      app.innerHTML = tx.length ? `
        <div class="table-wrap">
          <table class="table align-middle mb-0">
            <thead>
              <tr>
                <th>Item</th><th>Type</th><th>Status</th><th>Date</th><th>Action</th>
              </tr>
            </thead>
            <tbody>
              ${tx.map(t => `
                <tr>
                  <td>${safe(t.title)}</td>
                  <td>${safe(t.type)}</td>
                  <td>${safe(t.status)}</td>
                  <td>${date(t.date)}</td>
                  <td>
                    ${t.status === 'Completed' ? '—' : `
                      <button class="btn btn-sm btn-outline-forest" data-complete="${safe(t.id)}">
                        ${t.type === 'Borrow' ? 'Confirm return' : 'Confirm handover'}
                      </button>`}
                  </td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
        <p class="small text-muted mt-3">
          Demo confirmation only. No payment or physical handover is verified.
        </p>` : `
        <div class="empty-state">
          <i class="bi bi-arrow-left-right"></i>
          <h3>No transactions yet</h3>
          <p>Accepted requests will appear here.</p>
          <a href="explore.html" class="btn btn-reclaim">Find an item</a>
        </div>`;

      app.querySelectorAll('[data-complete]').forEach(b => b.onclick = () => {
        const all = read(DB.transactions, []);
        const t = all.find(x => x.id === b.dataset.complete);

        if (t) {
          t.status = 'Completed';
          t.completedAt = Date.now();
          write(DB.transactions, all);
          addNotification('Transaction completed for “' + t.title + '”.');
          toast('Demo transaction marked complete.');
          setupSimpleList('transactions');
        }
      });

      return;
    }

    if (kind === 'notifications') {
      const rows = read(DB.notifications, []);

      app.innerHTML = rows.length ? `
        <div class="app-panel">
          ${rows.map(n => `
            <div class="d-flex justify-content-between gap-3 py-3 border-bottom">
              <div>
                <strong>${safe(n.message)}</strong>
                <div class="small text-muted">${date(n.createdAt)}</div>
              </div>
              <span class="badge text-bg-${n.read ? 'secondary' : 'success'}">
                ${n.read ? 'Read' : 'New'}
              </span>
            </div>`).join('')}
          <button class="btn btn-outline-forest mt-3" id="readAll">
            Mark all as read
          </button>
        </div>` : `
        <div class="empty-state">
          <i class="bi bi-bell"></i>
          <h3>You are all caught up</h3>
          <p>New request and listing alerts will appear here.</p>
        </div>`;

      app.querySelector('#readAll')?.addEventListener('click', () => {
        write(DB.notifications, rows.map(n => ({...n, read:true})));
        setupSimpleList('notifications');
      });

      return;
    }

    if (kind === 'messages') {
      const rows = read(DB.messages, []);

      app.innerHTML = `
        <div class="row g-3">
          <div class="col-md-4">
            <div class="app-panel">
              <h2 class="h5">Inbox</h2>
              ${rows.length
                ? rows.map(m => `
                    <p class="border-bottom pb-2">
                      ${safe(m.itemTitle || 'Reclaim conversation')}<br>
                      <small class="text-muted">${safe(m.text)}</small>
                    </p>`).join('')
                : '<p class="text-muted">No conversations yet. Open an item and choose Message owner.</p>'}
            </div>
          </div>
          <div class="col-md-8">
            <form class="app-panel" id="messageForm">
              <h2 class="h5">Demo message</h2>
              <label class="form-label">Item / conversation</label>
              <input class="form-control mb-3" name="itemTitle"
                value="${safe(new URLSearchParams(location.search).get('item') || 'General enquiry')}"
                required>
              <label class="form-label">Message</label>
              <textarea class="form-control mb-3" name="text" rows="4"
                required placeholder="Write your message..."></textarea>
              <button class="btn btn-reclaim">Save message</button>
              <p class="small text-muted mt-3">
                Messages are stored only in this browser in this prototype.
              </p>
            </form>
          </div>
        </div>`;

      app.querySelector('#messageForm').onsubmit = e => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const m = read(DB.messages, []);

        m.unshift({
          id:'m' + Date.now(),
          itemTitle:f.get('itemTitle'),
          text:f.get('text'),
          date:Date.now()
        });

        write(DB.messages, m);
        addNotification('A demo message was saved.');
        toast('Message saved locally.');
        setupSimpleList('messages');
      };
    }
  }

  function setupAuth(kind) {
    const app = pageRoot(kind)?.querySelector('#appContent');
    if (!app) return;

    const reg = kind === 'register';

    app.innerHTML = `
      <div class="row justify-content-center">
        <div class="col-lg-6">
          <form class="form-card" id="authForm">
            <h2 class="h4 mb-3">${reg ? 'Create your Reclaim account' : 'Welcome back'}</h2>
            ${reg ? `
              <label class="form-label">Full name</label>
              <input class="form-control mb-3" name="name" required>` : ''}
            <label class="form-label">Email address</label>
            <input class="form-control mb-3" name="email" type="email" required>
            <label class="form-label">Password</label>
            <input class="form-control mb-3" name="password"
              type="password" minlength="6" required>
            ${reg ? `
              <label class="form-label">Phone number (optional)</label>
              <input class="form-control mb-3" name="phone" type="tel">
              <label class="form-label">City</label>
              <input class="form-control mb-3" name="city" placeholder="Mumbai">` : ''}
            <button class="btn btn-reclaim w-100">
              ${reg ? 'Create account' : 'Log in'}
            </button>
            <p class="small text-muted mt-3">
              Frontend demo only. Account details are saved in this browser and are not securely authenticated.
            </p>
            <p class="mt-3">
              ${reg
                ? 'Already a member? <a href="login.html">Log in</a>'
                : 'New to Reclaim? <a href="register.html">Create an account</a>'}
            </p>
          </form>
        </div>
      </div>`;

    app.querySelector('#authForm').onsubmit = e => {
      e.preventDefault();
      const f = new FormData(e.currentTarget);

      const u = {
        name:f.get('name') || 'Reclaim member',
        email:f.get('email'),
        phone:f.get('phone') || '',
        city:f.get('city') || ''
      };

      write(DB.user, u);
      syncAuthNav();
      toast(reg ? 'Demo account created' : 'Demo login successful');
      location.href = 'dashboard.html';
    };
  }

  function setupProfile(kind) {
    const app = pageRoot(kind)?.querySelector('#appContent');
    if (!app) return;

    const u = user();

    app.innerHTML = `
      <div class="row g-4">
        <div class="col-lg-8">
          <form class="form-card" id="profileForm">
            <h2 class="h5 mb-3">${kind === 'settings' ? 'Account settings' : 'Your profile'}</h2>
            <label class="form-label">Full name</label>
            <input class="form-control mb-3" name="name" value="${safe(u.name)}" required>
            <label class="form-label">Email</label>
            <input class="form-control mb-3" name="email" type="email" value="${safe(u.email)}">
            <label class="form-label">Phone</label>
            <input class="form-control mb-3" name="phone" value="${safe(u.phone || '')}">
            <label class="form-label">City</label>
            <input class="form-control mb-3" name="city" value="${safe(u.city)}">
            <label class="form-label">About you</label>
            <textarea class="form-control mb-3" name="bio" rows="3">${safe(u.bio || '')}</textarea>
            <button class="btn btn-reclaim">Save changes</button>
          </form>
        </div>

        <div class="col-lg-4">
          <div class="app-panel">
            <h3 class="h5">Account shortcuts</h3>
            <div class="d-grid gap-2">
              <a href="my-listings.html">My listings</a>
              <a href="wishlist.html">Wishlist</a>
              <a href="notifications.html">Notifications</a>
              <a href="dashboard.html">Dashboard</a>
              <button class="btn btn-outline-danger" id="logoutBtn">Log out</button>
            </div>
            <p class="small text-muted mt-3">
              Settings are demo-only and saved in local browser storage.
            </p>
          </div>
        </div>
      </div>`;

    app.querySelector('#profileForm').onsubmit = e => {
      e.preventDefault();
      const f = new FormData(e.currentTarget);

      write(DB.user, {
        ...u,
        name:f.get('name'),
        email:f.get('email'),
        phone:f.get('phone'),
        city:f.get('city'),
        bio:f.get('bio')
      });

      syncAuthNav();
      toast('Profile updated.');
    };

    app.querySelector('#logoutBtn').onclick = () => {
      localStorage.removeItem(DB.user);
      toast('Logged out of this demo.');
      location.href = 'index.html';
    };
  }

  function setupAI() {
    const app = pageRoot('ai')?.querySelector('#appContent');
    if (!app) return;

    app.innerHTML = `
      <div class="row g-4">
        <div class="col-lg-7">
          <form class="form-card" id="aiForm">
            <label class="form-label">Item name</label>
            <input id="aiTitle" class="form-control mb-3"
              placeholder="e.g. Engineering textbook" required>
            <label class="form-label">Describe the item and its condition</label>
            <textarea id="aiDesc" class="form-control mb-3" rows="5"
              placeholder="Mention age, condition, features and missing parts"></textarea>
            <label class="form-label">Listing type</label>
            <select id="aiType" class="form-select mb-3">
              <option>Donate</option>
              <option>Sell</option>
              <option>Exchange</option>
              <option>Borrow</option>
            </select>
            <button class="btn btn-reclaim" type="submit">
              Generate listing suggestions
            </button>
          </form>
          <div id="aiOutput" class="mt-3"></div>
        </div>

        <div class="col-lg-5">
          <div class="app-panel">
            <h2 class="h5">AI Listing Studio</h2>
            <p>This is a rule-based frontend simulation. It does not call IBM Cloud or another live AI service.</p>
            <ul class="small text-muted">
              <li>Suggest a clearer title</li>
              <li>Suggest a category</li>
              <li>Draft a description</li>
              <li>Generate searchable tags</li>
            </ul>
          </div>
        </div>
      </div>`;

    app.querySelector('#aiForm').onsubmit = e => {
      e.preventDefault();

      const title = app.querySelector('#aiTitle').value.trim();
      const desc = app.querySelector('#aiDesc').value.trim();
      const type = app.querySelector('#aiType').value;
      const lower = title.toLowerCase();

      const cat =
        lower.includes('book') || lower.includes('textbook')
          ? 'Books & Study Material'
          : lower.includes('calculator') || lower.includes('bag')
            ? 'School & College Supplies'
            : lower.includes('lab') || lower.includes('arduino')
              ? 'Academic & Lab Equipment'
              : lower.includes('laptop') || lower.includes('headphone')
                ? 'Electronics & Gadgets'
                : 'Other';

      const description = desc ||
        `${title} is available for ${type.toLowerCase()}. Please contact me for more details about its condition and handover.`;

      app.querySelector('#aiOutput').innerHTML = `
        <div class="app-panel">
          <h3 class="h5">Suggested listing</h3>
          <p><strong>Title:</strong> ${safe(title)}</p>
          <p><strong>Category:</strong> ${safe(cat)}</p>
          <p><strong>Type:</strong> ${safe(type)}</p>
          <p><strong>Description:</strong> ${safe(description)}</p>
          <p><strong>Tags:</strong>
            ${safe(title.toLowerCase().split(/\s+/).join(', '))}, reusable, pre-loved
          </p>
          <a class="btn btn-reclaim" href="create-listing.html">
            Continue to listing form
          </a>
        </div>`;
    };
  }

  function setupInfo(kind) {
    const app = pageRoot(kind)?.querySelector('#appContent');
    if (!app) return;

    const content = {
      about: `
        <section class="rounded-4 p-4 p-lg-5 mb-5"
          style="background:#174D3A;color:#fff;overflow:hidden">
          <div class="row align-items-center g-4">
            <div class="col-lg-7">
              <span class="eyebrow" style="color:#B7D9A8">
                THE IDEA BEHIND RECLAIM
              </span>
              <h2 class="display-5 fw-bold mt-3"
                style="font-family:'Plus Jakarta Sans',sans-serif">
                Good things deserve a second life.
              </h2>
              <p class="lead mt-3" style="color:#E5EEE7">
                Something you no longer need could be exactly what someone else is looking for.
                Reclaim makes it easier to pass useful things on instead of letting them go to waste.
              </p>
              <div class="d-flex flex-wrap gap-2 mt-4">
                <a href="explore.html" class="btn btn-light">
                  Explore items <i class="bi bi-arrow-up-right ms-1"></i>
                </a>
                <a href="create-listing.html" class="btn btn-outline-light">
                  List an item
                </a>
              </div>
            </div>

            <div class="col-lg-5">
              <div class="rounded-4 p-4 text-center"
                style="background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.2)">
                <i class="bi bi-recycle display-1" style="color:#F5B544"></i>
                <h3 class="h3 fw-bold mt-3">Give Items a Second Life.</h3>
                <p class="mb-0" style="color:#E5EEE7">
                  Reuse more. Waste less. Share better.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section class="mb-5">
          <div class="row align-items-end g-3 mb-4">
            <div class="col-lg-8">
              <p class="eyebrow">WHY WE EXIST</p>
              <h2 class="display-6 fw-bold"
                style="font-family:'Plus Jakarta Sans',sans-serif">
                A better way to make use of what we already have.
              </h2>
            </div>
            <div class="col-lg-4">
              <p class="text-muted mb-0">
                Reclaim brings people together around a simple idea:
                useful things should keep being useful.
              </p>
            </div>
          </div>

          <div class="row g-3">
            <div class="col-md-4">
              <div class="app-panel h-100 p-4" style="background:#F7E8D0">
                <div class="rounded-3 d-inline-flex p-3 mb-3" style="background:#fff">
                  <i class="bi bi-recycle fs-3" style="color:#174D3A"></i>
                </div>
                <h3 class="h5 fw-bold">Less waste</h3>
                <p class="mb-0">
                  Give usable items another chance instead of leaving them forgotten
                  or throwing them away too soon.
                </p>
              </div>
            </div>

            <div class="col-md-4">
              <div class="app-panel h-100 p-4" style="background:#DDF0E2">
                <div class="rounded-3 d-inline-flex p-3 mb-3" style="background:#fff">
                  <i class="bi bi-people fs-3" style="color:#174D3A"></i>
                </div>
                <h3 class="h5 fw-bold">Stronger connections</h3>
                <p class="mb-0">
                  Help people discover what they need while connecting with others
                  who have something useful to share.
                </p>
              </div>
            </div>

            <div class="col-md-4">
              <div class="app-panel h-100 p-4" style="background:#F5DDEB">
                <div class="rounded-3 d-inline-flex p-3 mb-3" style="background:#fff">
                  <i class="bi bi-arrow-repeat fs-3" style="color:#174D3A"></i>
                </div>
                <h3 class="h5 fw-bold">Smarter reuse</h3>
                <p class="mb-0">
                  Make donating, selling, exchanging and borrowing part of everyday life.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section class="mb-5">
          <div class="text-center mb-4">
            <p class="eyebrow">HOW RECLAIM WORKS</p>
            <h2 class="display-6 fw-bold"
              style="font-family:'Plus Jakarta Sans',sans-serif">
              Four ways to pass things forward.
            </h2>
            <p class="text-muted">
              Choose what works best for you and the item you want to share.
            </p>
          </div>

          <div class="row g-3">
            <div class="col-6 col-lg-3">
              <div class="app-panel text-center h-100 p-3">
                <i class="bi bi-heart fs-1" style="color:#F47C59"></i>
                <h3 class="h5 fw-bold mt-3">Donate</h3>
                <p class="small text-muted mb-0">
                  Give something away for free to someone who needs it.
                </p>
              </div>
            </div>

            <div class="col-6 col-lg-3">
              <div class="app-panel text-center h-100 p-3">
                <i class="bi bi-tag fs-1" style="color:#174D3A"></i>
                <h3 class="h5 fw-bold mt-3">Sell</h3>
                <p class="small text-muted mb-0">
                  Find a new owner and earn from items you no longer use.
                </p>
              </div>
            </div>

            <div class="col-6 col-lg-3">
              <div class="app-panel text-center h-100 p-3">
                <i class="bi bi-arrow-left-right fs-1" style="color:#D18A36"></i>
                <h3 class="h5 fw-bold mt-3">Exchange</h3>
                <p class="small text-muted mb-0">
                  Trade something you have for something you need.
                </p>
              </div>
            </div>

            <div class="col-6 col-lg-3">
              <div class="app-panel text-center h-100 p-3">
                <i class="bi bi-clock-history fs-1" style="color:#6A79A8"></i>
                <h3 class="h5 fw-bold mt-3">Borrow</h3>
                <p class="small text-muted mb-0">
                  Use an item when you need it without buying it permanently.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section class="rounded-4 p-4 p-lg-5 mb-5" style="background:#F7E8D0">
          <div class="row align-items-center g-4">
            <div class="col-lg-5">
              <p class="eyebrow">MADE FOR EVERYONE</p>
              <h2 class="display-6 fw-bold"
                style="font-family:'Plus Jakarta Sans',sans-serif">
                Useful things have no boundaries.
              </h2>
            </div>
            <div class="col-lg-7">
              <p>
                From textbooks and stationery to electronics, furniture,
                sports equipment and everyday essentials, Reclaim brings
                different kinds of listings together in one marketplace.
              </p>
              <p>
                Students, families and anyone looking for useful items can participate.
                You do not need a college registration to browse or list school and college supplies.
              </p>
              <a href="explore.html" class="btn btn-reclaim">
                Find something useful <i class="bi bi-arrow-right ms-1"></i>
              </a>
            </div>
          </div>
        </section>

        <section class="text-center rounded-4 p-4 p-lg-5"
          style="background:#DDF0E2">
          <p class="eyebrow">BE PART OF THE CHANGE</p>
          <h2 class="display-6 fw-bold"
            style="font-family:'Plus Jakarta Sans',sans-serif">
            Your unused item could mean a lot to someone.
          </h2>
          <p class="text-muted mx-auto mt-3" style="max-width:600px">
            Start with one item. List it, find something you need,
            and help make reuse a little more common.
          </p>
          <div class="d-flex flex-wrap justify-content-center gap-2 mt-4">
            <a href="create-listing.html" class="btn btn-reclaim btn-lg">
              List your first item
            </a>
            <a href="explore.html" class="btn btn-outline-forest btn-lg">
              Explore marketplace
            </a>
          </div>
        </section>
      `,

      how: `
        <section class="rounded-4 p-4 p-lg-5 mb-5"
          style="background:#174D3A;color:#fff;overflow:hidden">
          <div class="row align-items-center g-4">
            <div class="col-lg-8">
              <span class="eyebrow" style="color:#B7D9A8">
                A SIMPLE WAY TO SHARE
              </span>
              <h2 class="display-5 fw-bold mt-3"
                style="font-family:'Plus Jakarta Sans',sans-serif">
                From listed to loved again.
              </h2>
              <p class="lead mt-3" style="color:#E5EEE7">
                Find useful items, connect with their owners and give pre-loved
                things a new purpose. Getting started takes just a few steps.
              </p>
              <a href="explore.html" class="btn btn-light mt-3">
                Explore the marketplace <i class="bi bi-arrow-up-right ms-1"></i>
              </a>
            </div>
            <div class="col-lg-4 text-center">
              <i class="bi bi-arrow-repeat" style="font-size:7rem;color:#F5B544"></i>
              <p class="fw-semibold mb-0">Discover. Connect. Reuse.</p>
            </div>
          </div>
        </section>

        <section class="mb-5">
          <div class="mb-4">
            <p class="eyebrow">GETTING STARTED</p>
            <h2 class="display-6 fw-bold"
              style="font-family:'Plus Jakarta Sans',sans-serif">
              Your journey on Reclaim.
            </h2>
            <p class="text-muted">
              Whether you are looking for something or passing an item on,
              here is how it works.
            </p>
          </div>

          <div class="row g-3">
            <div class="col-md-6">
              <div class="app-panel h-100 p-4">
                <div class="d-flex align-items-center gap-3 mb-3">
                  <span class="rounded-circle d-inline-flex align-items-center justify-content-center fw-bold"
                    style="width:46px;height:46px;background:#DDF0E2;color:#174D3A">01</span>
                  <i class="bi bi-search fs-3" style="color:#174D3A"></i>
                </div>
                <h3 class="h5 fw-bold">Discover what you need</h3>
                <p class="text-muted mb-0">
                  Browse the marketplace or search by item name. Narrow results using
                  category, listing type, price, condition, date and location filters.
                </p>
              </div>
            </div>

            <div class="col-md-6">
              <div class="app-panel h-100 p-4">
                <div class="d-flex align-items-center gap-3 mb-3">
                  <span class="rounded-circle d-inline-flex align-items-center justify-content-center fw-bold"
                    style="width:46px;height:46px;background:#F7E8D0;color:#174D3A">02</span>
                  <i class="bi bi-card-checklist fs-3" style="color:#174D3A"></i>
                </div>
                <h3 class="h5 fw-bold">Check the listing</h3>
                <p class="text-muted mb-0">
                  Review the photos, description, condition, location and any extra details.
                  Check whether the item is being donated, sold, exchanged or borrowed.
                </p>
              </div>
            </div>

            <div class="col-md-6">
              <div class="app-panel h-100 p-4">
                <div class="d-flex align-items-center gap-3 mb-3">
                  <span class="rounded-circle d-inline-flex align-items-center justify-content-center fw-bold"
                    style="width:46px;height:46px;background:#F5DDEB;color:#174D3A">03</span>
                  <i class="bi bi-chat-dots fs-3" style="color:#174D3A"></i>
                </div>
                <h3 class="h5 fw-bold">Send a request</h3>
                <p class="text-muted mb-0">
                  Use the request or message option to express interest.
                  Discuss availability and agree on the next steps with the listing owner.
                </p>
              </div>
            </div>

            <div class="col-md-6">
              <div class="app-panel h-100 p-4">
                <div class="d-flex align-items-center gap-3 mb-3">
                  <span class="rounded-circle d-inline-flex align-items-center justify-content-center fw-bold"
                    style="width:46px;height:46px;background:#DCEEF0;color:#174D3A">04</span>
                  <i class="bi bi-geo-alt fs-3" style="color:#174D3A"></i>
                </div>
                <h3 class="h5 fw-bold">Arrange the handover</h3>
                <p class="text-muted mb-0">
                  Once both sides agree, decide on a suitable handover.
                  Share exact pickup details privately rather than posting personal information publicly.
                </p>
              </div>
            </div>

            <div class="col-md-12">
              <div class="app-panel p-4" style="background:#F7E8D0">
                <div class="d-flex align-items-center gap-3 mb-3">
                  <span class="rounded-circle d-inline-flex align-items-center justify-content-center fw-bold"
                    style="width:46px;height:46px;background:#fff;color:#174D3A">05</span>
                  <i class="bi bi-recycle fs-3" style="color:#174D3A"></i>
                </div>
                <h3 class="h5 fw-bold">Give the item another life</h3>
                <p class="text-muted mb-0">
                  Complete the exchange, collection or return arrangement.
                  A useful item gets to keep serving someone instead of sitting unused.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section class="mb-5">
          <div class="mb-4">
            <p class="eyebrow">PICK THE OPTION THAT FITS</p>
            <h2 class="display-6 fw-bold"
              style="font-family:'Plus Jakarta Sans',sans-serif">
              Four ways to take part.
            </h2>
          </div>

          <div class="row g-3">
            <div class="col-6 col-lg-3">
              <div class="app-panel h-100 p-3" style="background:#F7E8D0">
                <i class="bi bi-heart fs-2" style="color:#F47C59"></i>
                <h3 class="h5 fw-bold mt-3">Donate</h3>
                <p class="small mb-0">Offer an item for free.</p>
              </div>
            </div>

            <div class="col-6 col-lg-3">
              <div class="app-panel h-100 p-3" style="background:#DDF0E2">
                <i class="bi bi-tag fs-2" style="color:#174D3A"></i>
                <h3 class="h5 fw-bold mt-3">Sell</h3>
                <p class="small mb-0">Set a price for your item.</p>
              </div>
            </div>

            <div class="col-6 col-lg-3">
              <div class="app-panel h-100 p-3" style="background:#F5DDEB">
                <i class="bi bi-arrow-left-right fs-2" style="color:#174D3A"></i>
                <h3 class="h5 fw-bold mt-3">Exchange</h3>
                <p class="small mb-0">Trade for something you need.</p>
              </div>
            </div>

            <div class="col-6 col-lg-3">
              <div class="app-panel h-100 p-3" style="background:#DCEEF0">
                <i class="bi bi-clock-history fs-2" style="color:#174D3A"></i>
                <h3 class="h5 fw-bold mt-3">Borrow</h3>
                <p class="small mb-0">
                  Borrow for an agreed period and return it.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section class="rounded-4 p-4 p-lg-5 mb-4" style="background:#F7E8D0">
          <div class="row g-4 align-items-center">
            <div class="col-lg-7">
              <p class="eyebrow">A FEW THINGS TO KEEP IN MIND</p>
              <h2 class="h2 fw-bold"
                style="font-family:'Plus Jakarta Sans',sans-serif">
                Keep sharing simple and safe.
              </h2>
              <ul class="mb-0 ps-3">
                <li class="mb-2">Describe the item's actual condition honestly.</li>
                <li class="mb-2">Use clear photos and include important details.</li>
                <li class="mb-2">Do not publish your home address or sensitive information.</li>
                <li>Agree on price, duration and handover details before meeting.</li>
              </ul>
            </div>
            <div class="col-lg-5">
              <div class="rounded-4 bg-white p-4">
                <i class="bi bi-shield-check fs-1" style="color:#174D3A"></i>
                <h3 class="h5 fw-bold mt-2">Your safety matters</h3>
                <p class="small text-muted mb-0">
                  Choose a sensible public handover location where possible.
                  Reclaim's current prototype does not provide identity verification
                  or secure in-app payments.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section class="text-center rounded-4 p-4 p-lg-5"
          style="background:#DDF0E2">
          <p class="eyebrow">READY TO BEGIN?</p>
          <h2 class="display-6 fw-bold"
            style="font-family:'Plus Jakarta Sans',sans-serif">
            Find something useful. Or pass something on.
          </h2>
          <p class="text-muted">
            Every listing is a chance to keep a useful item in circulation.
          </p>
          <div class="d-flex flex-wrap justify-content-center gap-2 mt-3">
            <a href="explore.html" class="btn btn-reclaim">Explore items</a>
            <a href="create-listing.html" class="btn btn-outline-forest">List an item</a>
          </div>
        </section>

        <p class="small text-muted mt-4">
          Prototype note: Reclaim currently demonstrates the frontend flow.
          Payments, identity verification, real-time messaging and server-backed handovers are not connected.
        </p>
      `,

      impact: `
        <div class="row g-3">
          <div class="col-md-4">
            <div class="stat-card">
              <div class="stat-value">${active().length}</div>
              <div class="stat-label">Active demo listings</div>
            </div>
          </div>
          <div class="col-md-4">
            <div class="stat-card">
              <div class="stat-value">${read(DB.favourites, []).length}</div>
              <div class="stat-label">Saved items in this browser</div>
            </div>
          </div>
          <div class="col-md-4">
            <div class="stat-card">
              <div class="stat-value">${read(DB.requests, []).length}</div>
              <div class="stat-label">Demo requests</div>
            </div>
          </div>
        </div>

        <div class="app-panel mt-4">
          <h2 class="h5">Why reuse matters</h2>
          <p>
            Passing on usable items can reduce unnecessary purchases and help resources
            stay useful for longer. These counters are prototype activity counts,
            not verified carbon or waste measurements.
          </p>
        </div>
      `,

      passport: `
        <div class="app-panel">
          <span class="eyebrow">ITEM HISTORY</span>
          <h2 class="h4 mt-2">An item's journey</h2>
          <p class="text-muted">
            A passport can record the history of an item as it moves between people.
          </p>
          <ol class="mt-3">
            <li class="mb-2"><strong>Listed:</strong> owner adds item details and condition.</li>
            <li class="mb-2"><strong>Requested:</strong> another member expresses interest.</li>
            <li class="mb-2"><strong>Accepted:</strong> both parties agree on the next step.</li>
            <li class="mb-2"><strong>Handed over:</strong> item changes hands.</li>
            <li><strong>Reused:</strong> the new owner continues its useful life.</li>
          </ol>
        </div>
      `
    };

    app.innerHTML = content[kind] || '<div class="app-panel">Content coming soon.</div>';
  }

  function init() {
    syncAuthNav();

    const kind = document.querySelector('[data-page]')?.dataset.page;
    if (!kind) return;

    try {
      if (kind === 'explore') setupExplore();
      else if (kind === 'create') setupCreate();
      else if (kind === 'dashboard') setupDashboard();
      else if (kind === 'my-listings') setupMyListings();
      else if (kind === 'details') setupDetails();
      else if ([
        'wishlist','recommendations','requests',
        'transactions','messages','notifications'
      ].includes(kind)) setupSimpleList(kind);
      else if (['login','register'].includes(kind)) setupAuth(kind);
      else if (['profile','settings'].includes(kind)) setupProfile(kind);
      else if (kind === 'ai') setupAI();
      else if (['how','about','impact','passport'].includes(kind)) setupInfo(kind);

    } catch (error) {
      console.error('Reclaim page error:', error);
      const app = document.querySelector('[data-page] #appContent');
      if (app) {
        app.innerHTML = `
          <div class="app-alert">
            <strong>Something went wrong loading this page.</strong>
            <p class="mb-0">
              Open the browser developer console for the error,
              or check that assets/js/app.js is saved correctly.
            </p>
          </div>`;
      }
    }
  }

  document.addEventListener('DOMContentLoaded', init);

  window.ReclaimApp = {
    getListings: listings,
    getActiveListings: active,
    categories
  };

})();
