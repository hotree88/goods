(() => {
  // 商品資料集中管理，商品卡片、搜尋、分類及價格排序皆以此資料為準。
  const products = Object.freeze([
    Object.freeze({
      id: 'P001',
      name: '無線藍牙耳機',
      categoryId: 'digital',
      category: '3C 數位用品',
      originalPrice: 1590,
      salePrice: 1290,
      description: '輕巧便攜的無線藍牙耳機，適合通勤、工作與娛樂使用。',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
      imageAlt: '無線藍牙耳機商品示意圖',
      featuredOrder: 1,
      gallery: Object.freeze([
        Object.freeze({
          src: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=85',
          thumbnail: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=180&q=75',
          alt: '無線藍牙耳機正面商品示意圖'
        }),
        Object.freeze({
          src: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=1000&q=85',
          thumbnail: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=180&q=75',
          alt: '無線藍牙耳機佩戴使用示意圖'
        })
      ]),
      variants: Object.freeze([
        Object.freeze({ id: 'black', label: '曜石黑' }),
        Object.freeze({ id: 'white', label: '雲霧白' }),
        Object.freeze({ id: 'blue', label: '深海藍' })
      ]),
      specifications: Object.freeze([
        Object.freeze({ label: '藍牙版本', value: 'Bluetooth 5.3' }),
        Object.freeze({ label: '續航時間', value: '單次約 8 小時，搭配充電盒約 32 小時' }),
        Object.freeze({ label: '充電介面', value: 'USB-C' }),
        Object.freeze({ label: '保固期限', value: '一年保固' })
      ])
    }),
    Object.freeze({
      id: 'P002',
      name: 'LED 桌上檯燈',
      categoryId: 'home',
      category: '居家生活用品',
      originalPrice: 990,
      salePrice: 790,
      description: '簡約護眼檯燈，適合閱讀、辦公及居家桌面使用。',
      image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80',
      imageAlt: 'LED 桌上檯燈商品示意圖',
      featuredOrder: 2,
      gallery: Object.freeze([
        Object.freeze({
          src: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=85',
          thumbnail: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=180&q=75',
          alt: 'LED 桌上檯燈商品示意圖'
        })
      ]),
      variants: Object.freeze([Object.freeze({ id: 'standard', label: '標準規格' })]),
      specifications: Object.freeze([])
    }),
    Object.freeze({
      id: 'P003',
      name: '智能保溫杯',
      categoryId: 'home',
      category: '居家生活用品',
      originalPrice: 850,
      salePrice: 650,
      description: '智慧溫度顯示與長效保溫設計，適合通勤及日常攜帶。',
      image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80',
      imageAlt: '智能保溫杯商品示意圖',
      featuredOrder: 3,
      gallery: Object.freeze([
        Object.freeze({
          src: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=1000&q=85',
          thumbnail: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=180&q=75',
          alt: '智能保溫杯商品示意圖'
        })
      ]),
      variants: Object.freeze([Object.freeze({ id: 'standard', label: '標準規格' })]),
      specifications: Object.freeze([])
    }),
    Object.freeze({
      id: 'P004',
      name: '多功能料理鍋',
      categoryId: 'kitchen',
      category: '廚房用品',
      originalPrice: 1990,
      salePrice: 1690,
      description: '多功能料理鍋可用於煎、炒、煮與燉，適合家庭日常料理。',
      image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80',
      imageAlt: '多功能料理鍋商品示意圖',
      featuredOrder: 4,
      gallery: Object.freeze([
        Object.freeze({
          src: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1000&q=85',
          thumbnail: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=180&q=75',
          alt: '多功能料理鍋商品示意圖'
        })
      ]),
      variants: Object.freeze([Object.freeze({ id: 'standard', label: '標準規格' })]),
      specifications: Object.freeze([])
    }),
    Object.freeze({
      id: 'P005',
      name: '精品咖啡禮盒',
      categoryId: 'food',
      category: '日常食品',
      originalPrice: 680,
      salePrice: 550,
      description: '精選咖啡豆禮盒，兼具風味與送禮質感。',
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80',
      imageAlt: '精品咖啡禮盒商品示意圖',
      featuredOrder: 5,
      gallery: Object.freeze([
        Object.freeze({
          src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=85',
          thumbnail: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=180&q=75',
          alt: '精品咖啡禮盒商品示意圖'
        })
      ]),
      variants: Object.freeze([Object.freeze({ id: 'standard', label: '標準規格' })]),
      specifications: Object.freeze([])
    }),
    Object.freeze({
      id: 'P006',
      name: '人體工學無線滑鼠',
      categoryId: 'digital',
      category: '3C 數位用品',
      originalPrice: 990,
      salePrice: 790,
      description: '握感舒適的無線滑鼠，適合居家辦公與日常使用。',
      image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=600&q=80',
      imageAlt: '人體工學無線滑鼠商品示意圖',
      featuredOrder: 6,
      gallery: Object.freeze([
        Object.freeze({
          src: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=1000&q=85',
          thumbnail: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=180&q=75',
          alt: '人體工學無線滑鼠商品示意圖'
        })
      ]),
      variants: Object.freeze([Object.freeze({ id: 'standard', label: '標準規格' })]),
      specifications: Object.freeze([
        Object.freeze({ label: '連線方式', value: '2.4GHz 無線接收器' }),
        Object.freeze({ label: '供電方式', value: 'AA 電池一顆' }),
        Object.freeze({ label: '商品材質', value: 'ABS 塑料' })
      ])
    }),
    Object.freeze({
      id: 'P007',
      name: '木質調香氛擴香組',
      categoryId: 'home',
      category: '居家生活用品',
      originalPrice: 1090,
      salePrice: 890,
      description: '以溫暖木質香氣營造放鬆氛圍，適合客廳與臥室擺設。',
      image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=600&q=80',
      imageAlt: '木質調香氛擴香組商品示意圖',
      featuredOrder: 7,
      gallery: Object.freeze([
        Object.freeze({
          src: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1000&q=85',
          thumbnail: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=180&q=75',
          alt: '木質調香氛擴香組商品示意圖'
        })
      ]),
      variants: Object.freeze([Object.freeze({ id: 'standard', label: '標準組合' })]),
      specifications: Object.freeze([
        Object.freeze({ label: '香調', value: '溫暖木質調' }),
        Object.freeze({ label: '商品材質', value: '玻璃瓶與擴香藤枝' }),
        Object.freeze({ label: '注意事項', value: '請遠離火源並避免孩童觸及。' })
      ])
    }),
    Object.freeze({
      id: 'P008',
      name: '手作陶瓷馬克杯',
      categoryId: 'kitchen',
      category: '廚房用品',
      originalPrice: 590,
      salePrice: 480,
      description: '簡約手作風格陶瓷杯，適合享用咖啡、茶飲與日常飲品。',
      image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=600&q=80',
      imageAlt: '手作陶瓷馬克杯商品示意圖',
      featuredOrder: 8,
      gallery: Object.freeze([
        Object.freeze({
          src: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=1000&q=85',
          thumbnail: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=180&q=75',
          alt: '手作陶瓷馬克杯商品示意圖'
        })
      ]),
      variants: Object.freeze([Object.freeze({ id: 'standard', label: '標準規格' })]),
      specifications: Object.freeze([
        Object.freeze({ label: '商品材質', value: '陶瓷' }),
        Object.freeze({ label: '容量', value: '約 350 ml' }),
        Object.freeze({ label: '注意事項', value: '請避免劇烈碰撞。' })
      ])
    }),
    Object.freeze({
      id: 'P009',
      name: '高山烏龍茶禮盒',
      categoryId: 'food',
      category: '日常食品',
      originalPrice: 980,
      salePrice: 780,
      description: '茶香清雅的烏龍茶禮盒，適合日常品茗與親友送禮。',
      image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80',
      imageAlt: '高山烏龍茶禮盒商品示意圖',
      featuredOrder: 9,
      gallery: Object.freeze([
        Object.freeze({
          src: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1000&q=85',
          thumbnail: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=180&q=75',
          alt: '高山烏龍茶禮盒商品示意圖'
        })
      ]),
      variants: Object.freeze([Object.freeze({ id: 'standard', label: '標準禮盒' })]),
      specifications: Object.freeze([
        Object.freeze({ label: '商品內容', value: '高山烏龍茶葉' }),
        Object.freeze({ label: '保存方式', value: '置於陰涼乾燥處，避免陽光直射。' }),
        Object.freeze({ label: '注意事項', value: '實際包裝以商品標示為準。' })
      ])
    }),
    Object.freeze({
      id: 'P010',
      name: '綠意室內植栽組',
      categoryId: 'home',
      category: '居家生活用品',
      originalPrice: 850,
      salePrice: 690,
      description: '以清新綠意點綴居家空間，為桌面與窗邊增添自然氣息。',
      image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=600&q=80',
      imageAlt: '綠意室內植栽組商品示意圖',
      featuredOrder: 10,
      gallery: Object.freeze([
        Object.freeze({
          src: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=1000&q=85',
          thumbnail: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=180&q=75',
          alt: '綠意室內植栽組商品示意圖'
        })
      ]),
      variants: Object.freeze([Object.freeze({ id: 'standard', label: '標準組合' })]),
      specifications: Object.freeze([
        Object.freeze({ label: '商品內容', value: '室內觀葉植栽與盆器' }),
        Object.freeze({ label: '養護方式', value: '置於明亮散射光處，土壤乾燥時適量澆水。' }),
        Object.freeze({ label: '注意事項', value: '植栽外觀會因生長狀態略有差異。' })
      ])
    })
  ]);
  const categoryIds = new Set(['digital', 'home', 'kitchen', 'food']);
  const PRODUCTS_PER_PAGE = 6;

  // 將同一份目錄提供給後續商品詳細頁等前端功能使用。
  window.GoodChoiceProducts = products;

  function initializeProductDetail() {
    const productImage = document.querySelector('#product-main-image');
    const productName = document.querySelector('#product-name');
    const thumbnailList = document.querySelector('#product-thumbnails');
    const thumbnailSection = document.querySelector('#product-thumbnail-section');
    const purchaseForm = document.querySelector('#product-purchase-form');
    const quantityInput = document.querySelector('#product-quantity');
    const variantSelect = document.querySelector('#product-variant');
    const subtotal = document.querySelector('#product-subtotal');
    const actionStatus = document.querySelector('#product-action-status');
    const specifications = document.querySelector('#product-specifications');
    const relatedProducts = document.querySelector('#related-products');

    if (
      !(productImage instanceof HTMLImageElement) ||
      !(productName instanceof HTMLElement) ||
      !(thumbnailList instanceof HTMLUListElement) ||
      !(thumbnailSection instanceof HTMLElement) ||
      !(purchaseForm instanceof HTMLFormElement) ||
      !(quantityInput instanceof HTMLInputElement) ||
      !(variantSelect instanceof HTMLSelectElement) ||
      !(subtotal instanceof HTMLElement) ||
      !(actionStatus instanceof HTMLElement) ||
      !(specifications instanceof HTMLTableSectionElement) ||
      !(relatedProducts instanceof HTMLElement)
    ) {
      throw new Error('商品詳細頁缺少必要的商品圖片、表單或狀態欄位。');
    }

    const requestedId = new URLSearchParams(window.location.search).get('product')?.toUpperCase() ?? 'P001';
    const product = products.find((item) => item.id === requestedId);

    if (!product) {
      document.title = '優選販物 | 商品不存在 - GOOD CHOICE';
      document.querySelector('meta[name="description"]').content = '查無指定商品，請返回優選販物商品總覽重新選購。';
      productName.textContent = '找不到此商品';
      document.querySelector('[data-current-product-name]').textContent = '商品不存在';
      document.querySelector('[data-product-category]').textContent = '';
      document.querySelector('[data-product-number]').textContent = '';
      document.querySelector('[data-product-original-price]').textContent = '';
      document.querySelector('[data-product-sale-price]').textContent = '';
      document.querySelector('[data-product-stock]').textContent = '';
      document.querySelector('#product-name + figure').hidden = true;
      thumbnailSection.hidden = true;
      purchaseForm.hidden = true;
      document.querySelector('[data-product-description]').textContent = '請返回商品總覽，選擇有效的商品。';
      document.querySelector('#product-specification-caption').textContent = '商品規格資料';
      specifications.replaceChildren();
      relatedProducts.replaceChildren();
      actionStatus.textContent = `查無商品編號 ${requestedId}，請返回商品總覽重新選購。`;
      return;
    }

    const categoryField = document.querySelector('[data-product-category]');
    const numberField = document.querySelector('[data-product-number]');
    const originalPriceField = document.querySelector('[data-product-original-price]');
    const salePriceField = document.querySelector('[data-product-sale-price]');
    const stockField = document.querySelector('[data-product-stock]');
    const descriptionField = document.querySelector('[data-product-description]');
    const breadcrumbName = document.querySelector('[data-current-product-name]');
    const imageCaption = document.querySelector('#product-image-caption');
    const specificationCaption = document.querySelector('#product-specification-caption');
    const numberFormatter = new Intl.NumberFormat('zh-TW');

    function formatPrice(price) {
      return `${numberFormatter.format(price)} 元`;
    }

    function createTableRow(label, value) {
      const row = document.createElement('tr');
      const heading = document.createElement('th');
      heading.scope = 'row';
      heading.textContent = label;
      const cell = document.createElement('td');
      cell.textContent = value;
      row.append(heading, cell);
      return row;
    }

    document.title = `優選販物 | ${product.name}商品詳細 - GOOD CHOICE`;
    document.querySelector('meta[name="description"]').content =
      `查看優選販物${product.name} ${product.id} 的商品分類、價格、規格與購買選項。`;
    productName.textContent = product.name;
    breadcrumbName.textContent = product.name;
    categoryField.textContent = `商品分類：${product.category}`;
    numberField.textContent = `商品編號：${product.id}`;
    originalPriceField.replaceChildren('原價：');
    const deletedPrice = document.createElement('del');
    deletedPrice.textContent = formatPrice(product.originalPrice);
    originalPriceField.append(deletedPrice);
    salePriceField.replaceChildren('優惠價：');
    const highlightedPrice = document.createElement('strong');
    highlightedPrice.textContent = formatPrice(product.salePrice);
    salePriceField.append(highlightedPrice);
    stockField.textContent = '庫存資訊：模擬有現貨（僅供前端示範）';
    descriptionField.textContent = product.description;
    imageCaption.textContent = `${product.name} ${product.id} 商品示意圖`;
    specificationCaption.textContent = `${product.name} ${product.id} 詳細規格表`;

    function setMainImage(imageData) {
      productImage.src = imageData.src;
      productImage.alt = imageData.alt;
      imageCaption.textContent = `${product.name} ${product.id} 商品示意圖`;

      thumbnailList.querySelectorAll('a[data-product-image]').forEach((link) => {
        if (link.getAttribute('href') === imageData.src) {
          link.setAttribute('aria-current', 'true');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    const thumbnailItems = product.gallery.map((imageData, index) => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = imageData.src;
      link.dataset.productImage = String(index);
      link.setAttribute('aria-label', `查看${product.name}圖片 ${index + 1}`);
      if (index === 0) {
        link.setAttribute('aria-current', 'true');
      }

      const image = document.createElement('img');
      image.src = imageData.thumbnail;
      image.alt = `${imageData.alt}縮圖`;
      image.loading = 'lazy';
      link.append(image);
      item.append(link);
      return item;
    });
    thumbnailList.replaceChildren(...thumbnailItems);
    setMainImage(product.gallery[0]);

    thumbnailList.addEventListener('click', (event) => {
      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }

      const link = target.closest('a[data-product-image]');
      if (!(link instanceof HTMLAnchorElement)) {
        return;
      }

      event.preventDefault();
      const imageData = product.gallery[Number(link.dataset.productImage)];
      if (imageData) {
        setMainImage(imageData);
      }
    });

    const variants = product.variants.length > 0
      ? product.variants
      : [{ id: 'standard', label: '標準規格' }];
    variantSelect.replaceChildren(...variants.map((variant) => {
      const option = document.createElement('option');
      option.value = variant.id;
      option.textContent = variant.label;
      return option;
    }));

    const specificationRows = [
      createTableRow('商品編號', product.id),
      createTableRow('商品分類', product.category),
      createTableRow('原價', formatPrice(product.originalPrice)),
      createTableRow('優惠價', formatPrice(product.salePrice)),
      createTableRow('商品規格', variants.map((variant) => variant.label).join('、')),
      ...product.specifications.map((specification) =>
        createTableRow(specification.label, specification.value)
      )
    ];
    specifications.replaceChildren(...specificationRows);

    const related = products
      .filter((item) => item.id !== product.id)
      .sort((first, second) => {
        const firstSameCategory = first.categoryId === product.categoryId ? 0 : 1;
        const secondSameCategory = second.categoryId === product.categoryId ? 0 : 1;
        return firstSameCategory - secondSameCategory || first.featuredOrder - second.featuredOrder;
      })
      .slice(0, 2);

    relatedProducts.replaceChildren(...related.map((item) => {
      const card = document.createElement('article');
      const image = document.createElement('img');
      image.src = item.image;
      image.alt = `${item.name}相關商品示意圖`;
      image.loading = 'lazy';
      const heading = document.createElement('h3');
      heading.textContent = item.name;
      const price = createTextElement('p', `${item.id}｜優惠價 ${formatPrice(item.salePrice)}`);
      const link = document.createElement('a');
      link.href = `product-detail.html?product=${encodeURIComponent(item.id)}`;
      link.textContent = '查看商品詳細';
      card.append(image, heading, price, link);
      return card;
    }));

    function updateSubtotal() {
      const quantity = quantityInput.valueAsNumber;
      const isValid = Number.isSafeInteger(quantity) && quantity >= 1 && quantity <= 99;
      const message = '商品數量請輸入 1 至 99 的整數。';
      quantityInput.setCustomValidity(isValid ? '' : message);
      subtotal.textContent = isValid ? formatPrice(product.salePrice * quantity) : '—';

      if (!isValid) {
        actionStatus.textContent = message;
      }
      return isValid;
    }

    function setQuantity(quantity) {
      const boundedQuantity = Math.max(1, Math.min(99, quantity));
      quantityInput.value = String(boundedQuantity);
      quantityInput.setCustomValidity('');
      updateSubtotal();
    }

    quantityInput.addEventListener('input', updateSubtotal);
    quantityInput.addEventListener('change', updateSubtotal);
    quantityInput.addEventListener('invalid', () => {
      actionStatus.textContent = '商品數量請輸入 1 至 99 的整數。';
    });

    purchaseForm.querySelector('[data-quantity-decrease]').addEventListener('click', () => {
      const current = quantityInput.valueAsNumber;
      setQuantity((Number.isSafeInteger(current) ? current : 1) - 1);
      actionStatus.textContent = '';
    });
    purchaseForm.querySelector('[data-quantity-increase]').addEventListener('click', () => {
      const current = quantityInput.valueAsNumber;
      setQuantity((Number.isSafeInteger(current) ? current : 1) + 1);
      actionStatus.textContent = '';
    });

    function addToCart(quantity) {
      const storageApi = window.GoodChoice;
      if (!storageApi) {
        actionStatus.textContent = '購物車功能尚未載入，請重新整理頁面後再試。';
        return false;
      }

      const storedCart = storageApi.getStorageItem(storageApi.storageKeys.cart);
      if (!storedCart.ok) {
        actionStatus.textContent = '讀取購物車失敗，商品尚未加入。';
        return false;
      }

      const cart = storedCart.value ?? [];
      const validCart = Array.isArray(cart) && cart.every((item) =>
        item &&
        typeof item.key === 'string' &&
        Number.isSafeInteger(item.quantity) &&
        item.quantity >= 1 &&
        item.quantity <= 99
      );
      if (!validCart) {
        console.error('[優選販物] 購物車資料格式錯誤，無法新增商品。');
        actionStatus.textContent = '購物車資料格式錯誤，請先清除或修正購物車資料。';
        return false;
      }

      const selectedVariant = variants.find((variant) => variant.id === variantSelect.value);
      if (!selectedVariant) {
        actionStatus.textContent = '請先選擇有效的商品規格。';
        return false;
      }

      const itemKey = `${product.id}:${selectedVariant.id}`;
      const existingItem = cart.find((item) => item.key === itemKey);
      const updatedQuantity = Math.min(99, (existingItem?.quantity ?? 0) + quantity);
      const nextItem = {
        key: itemKey,
        productId: product.id,
        name: product.name,
        category: product.category,
        originalPrice: product.originalPrice,
        unitPrice: product.salePrice,
        image: product.image,
        imageAlt: product.imageAlt,
        variantId: selectedVariant.id,
        variantName: selectedVariant.label,
        quantity: updatedQuantity
      };
      const nextCart = existingItem
        ? cart.map((item) => item.key === itemKey ? nextItem : item)
        : [...cart, nextItem];
      const saved = storageApi.setStorageItem(storageApi.storageKeys.cart, nextCart);

      if (!saved.ok) {
        actionStatus.textContent = '無法儲存購物車，請確認瀏覽器儲存空間後再試。';
        return false;
      }

      actionStatus.textContent = updatedQuantity < (existingItem?.quantity ?? 0) + quantity
        ? `購物車同規格商品已達 99 件上限，目前數量為 ${updatedQuantity}。`
        : `已將 ${product.name}（${selectedVariant.label}）${quantity} 件加入購物車。`;
      return true;
    }

    purchaseForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!updateSubtotal()) {
        quantityInput.reportValidity();
        return;
      }

      const quantity = quantityInput.valueAsNumber;
      const added = addToCart(quantity);
      const action = event.submitter instanceof HTMLButtonElement
        ? event.submitter.value
        : 'add-to-cart';

      if (added && action === 'buy-now') {
        window.location.assign('cart.html');
      }
    });

    updateSubtotal();
  }

  const productContainer = document.querySelector('#popular-products');
  const productListSection = document.querySelector('#product-list-title')?.closest('section');
  const productDetailSection = document.querySelector('main > section[aria-labelledby="product-name"]');

  // 若此檔案日後在其他頁面共用，只初始化商品總覽頁的篩選功能。
  if (!productContainer && !productListSection) {
    if (productDetailSection) {
      initializeProductDetail();
    }
    return;
  }

  const countStatus = document.querySelector('#product-count-status');
  const filterStatus = document.querySelector('#product-filter-status');
  const minimumPriceInput = document.querySelector('#minimum-price');
  const maximumPriceInput = document.querySelector('#maximum-price');
  const sortInput = document.querySelector('#product-sort');
  const paginationNavigation = document.querySelector('nav[aria-label="商品分頁"]');
  const paginationList = paginationNavigation?.querySelector('#product-pagination');
  const keywordInputs = Array.from(document.querySelectorAll('input[name="keyword"]'));
  const priceRangeErrorMessage = '價格範圍無效，請修正價格後再套用篩選。';

  if (
    !productContainer ||
    !countStatus ||
    !filterStatus ||
    !(minimumPriceInput instanceof HTMLInputElement) ||
    !(maximumPriceInput instanceof HTMLInputElement) ||
    !(sortInput instanceof HTMLSelectElement) ||
    !(paginationNavigation instanceof HTMLElement) ||
    !(paginationList instanceof HTMLOListElement)
  ) {
    throw new Error('商品篩選介面缺少必要的 HTML 欄位。');
  }

  const query = new URLSearchParams(window.location.search);
  const requestedCategory = query.get('category') ?? 'all';
  const selectedCategory = requestedCategory === 'all' || categoryIds.has(requestedCategory)
    ? requestedCategory
    : 'all';
  const requestedPageValue = Number(query.get('page') ?? '1');
  const requestedPage = Number.isSafeInteger(requestedPageValue) && requestedPageValue > 0
    ? requestedPageValue
    : 1;
  const supportedSorts = new Set(['popular', 'price-low', 'price-high', 'name-asc']);
  const requestedSort = query.get('sort') ?? 'popular';

  keywordInputs.forEach((input) => {
    input.value = query.get('keyword') ?? '';
  });
  minimumPriceInput.value = query.get('minimum_price') ?? '';
  maximumPriceInput.value = query.get('maximum_price') ?? '';
  sortInput.value = supportedSorts.has(requestedSort) ? requestedSort : 'popular';

  document.querySelectorAll('[data-category-filter]').forEach((link) => {
    const isCurrent = link.dataset.categoryFilter === selectedCategory;
    if (isCurrent) {
      link.setAttribute('aria-current', 'true');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  function formatPrice(price) {
    return `${new Intl.NumberFormat('zh-TW').format(price)} 元`;
  }

  function createTextElement(tagName, text) {
    const element = document.createElement(tagName);
    element.textContent = text;
    return element;
  }

  function createPaginationItem(label, pageNumber, ariaLabel, isCurrent = false, isDisabled = false) {
    const item = document.createElement('li');

    if (isCurrent || isDisabled) {
      const text = createTextElement('span', label);
      if (isCurrent) {
        text.setAttribute('aria-current', 'page');
      } else {
        text.setAttribute('aria-disabled', 'true');
      }
      item.append(text);
      return item;
    }

    const link = createTextElement('a', label);
    const params = new URLSearchParams(window.location.search);
    if (pageNumber === 1) {
      params.delete('page');
    } else {
      params.set('page', String(pageNumber));
    }

    const search = params.toString();
    link.href = `${window.location.pathname}${search ? `?${search}` : ''}#popular-products`;
    link.setAttribute('aria-label', ariaLabel);
    item.append(link);
    return item;
  }

  function renderPagination(currentPage, totalPages) {
    const pageItems = [
      createPaginationItem(
        '上一頁',
        currentPage - 1,
        `前往商品第 ${currentPage - 1} 頁`,
        false,
        currentPage === 1
      )
    ];

    for (let pageNumber = 1; pageNumber <= totalPages; pageNumber += 1) {
      pageItems.push(createPaginationItem(
        `第 ${pageNumber} 頁`,
        pageNumber,
        `前往商品第 ${pageNumber} 頁`,
        pageNumber === currentPage
      ));
    }

    pageItems.push(createPaginationItem(
      '下一頁',
      currentPage + 1,
      `前往商品第 ${currentPage + 1} 頁`,
      false,
      currentPage === totalPages
    ));

    paginationList.replaceChildren(...pageItems);
    paginationNavigation.hidden = totalPages <= 1;
  }

  // 以 DOM API 組成商品卡片，商品文字不透過 innerHTML 插入。
  function createProductCard(product) {
    const card = document.createElement('article');
    card.id = `product-${product.id.toLowerCase()}`;
    card.dataset.productId = product.id;

    const image = document.createElement('img');
    image.src = product.image;
    image.alt = product.imageAlt;
    image.loading = 'lazy';
    image.decoding = 'async';
    card.append(image);

    card.append(createTextElement('p', `分類：${product.category}`));
    card.append(createTextElement('h3', product.name));
    card.append(createTextElement('p', `商品編號：${product.id}`));

    const originalPrice = document.createElement('p');
    originalPrice.append('原始價格：');
    const deletedPrice = document.createElement('del');
    deletedPrice.textContent = formatPrice(product.originalPrice);
    originalPrice.append(deletedPrice);
    card.append(originalPrice);

    card.append(createTextElement('p', `優惠價格：${formatPrice(product.salePrice)}`));
    card.append(createTextElement('p', product.description));

    const detailLink = document.createElement('a');
    detailLink.href = `product-detail.html?product=${encodeURIComponent(product.id)}`;
    detailLink.textContent = `查看商品詳細：${product.name}`;
    card.append(detailLink);

    const addToCartButton = document.createElement('button');
    addToCartButton.type = 'button';
    addToCartButton.dataset.addToCart = product.id;
    addToCartButton.textContent = '加入購物車';
    card.append(addToCartButton);

    const favoriteButton = document.createElement('button');
    favoriteButton.type = 'button';
    favoriteButton.dataset.favoriteProduct = product.id;
    favoriteButton.setAttribute('aria-label', `收藏${product.name}`);
    favoriteButton.textContent = '收藏商品';
    card.append(favoriteButton);

    return card;
  }

  function validatePriceRange() {
    const minimum = minimumPriceInput.value.trim();
    const maximum = maximumPriceInput.value.trim();
    let message = '';

    if (
      (minimum !== '' && (!Number.isFinite(Number(minimum)) || Number(minimum) < 0)) ||
      (maximum !== '' && (!Number.isFinite(Number(maximum)) || Number(maximum) < 0))
    ) {
      message = '價格必須是大於或等於 0 的有效數字。';
    } else if (minimum !== '' && maximum !== '' && Number(minimum) > Number(maximum)) {
      message = '最低價格不可高於最高價格。';
    }

    minimumPriceInput.setCustomValidity(message);
    maximumPriceInput.setCustomValidity(message);
    return message === '';
  }

  function applyFilters() {
    const rangeIsValid = validatePriceRange();
    const keyword = (keywordInputs[0]?.value.trim() ?? '').toLocaleLowerCase();
    const minimum = minimumPriceInput.value === '' ? null : Number(minimumPriceInput.value);
    const maximum = maximumPriceInput.value === '' ? null : Number(maximumPriceInput.value);
    const category = selectedCategory;
    const sort = sortInput.value;

    const matches = products.filter((product) => {
      const searchableText = `${product.name} ${product.id} ${product.category}`.toLocaleLowerCase();
      const matchesKeyword = keyword === '' || searchableText.includes(keyword);
      const matchesCategory = category === 'all' || product.categoryId === category;
      const matchesMinimum = !rangeIsValid || minimum === null || product.salePrice >= minimum;
      const matchesMaximum = !rangeIsValid || maximum === null || product.salePrice <= maximum;

      return matchesKeyword && matchesCategory && matchesMinimum && matchesMaximum;
    });

    const orderedProducts = [...matches].sort((first, second) => {
      if (sort === 'price-low') {
        return first.salePrice - second.salePrice || first.featuredOrder - second.featuredOrder;
      }

      if (sort === 'price-high') {
        return second.salePrice - first.salePrice || first.featuredOrder - second.featuredOrder;
      }

      if (sort === 'name-asc') {
        return first.name.localeCompare(second.name, 'zh-Hant');
      }

      return first.featuredOrder - second.featuredOrder;
    });

    const totalPages = Math.max(1, Math.ceil(orderedProducts.length / PRODUCTS_PER_PAGE));
    const currentPage = Math.min(requestedPage, totalPages);
    const firstProductIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
    const pageProducts = orderedProducts.slice(firstProductIndex, firstProductIndex + PRODUCTS_PER_PAGE);

    productContainer.replaceChildren(...pageProducts.map(createProductCard));
    countStatus.textContent =
      `本頁顯示商品數量：${pageProducts.length} 件（共 ${orderedProducts.length} 件）`;
    renderPagination(currentPage, totalPages);

    if (!rangeIsValid) {
      filterStatus.textContent = priceRangeErrorMessage;
    } else if (orderedProducts.length === 0) {
      filterStatus.textContent = '查無符合商品，請調整搜尋關鍵字、分類或價格範圍。';
    } else {
      filterStatus.textContent = '';
    }
  }

  function updateQueryFromForm(form) {
    const params = new URLSearchParams(window.location.search);
    const filterNames = ['keyword', 'minimum_price', 'maximum_price', 'sort'];

    filterNames.forEach((name) => {
      const field = form.elements.namedItem(name);
      if (field && 'value' in field) {
        const value = field.value.trim();
        if (value) {
          params.set(name, value);
        } else {
          params.delete(name);
        }
      }
    });

    params.delete('page');
    const search = params.toString();
    window.location.assign(`${window.location.pathname}${search ? `?${search}` : ''}#popular-products`);
  }

  function updateCategory(category) {
    const params = new URLSearchParams(window.location.search);
    if (category === 'all') {
      params.delete('category');
    } else {
      params.set('category', category);
    }

    params.delete('page');
    const search = params.toString();
    window.location.assign(`${window.location.pathname}${search ? `?${search}` : ''}#popular-products`);
  }

  const filterNames = new Set(['keyword', 'minimum_price', 'maximum_price', 'sort']);
  document.querySelectorAll('form').forEach((form) => {
    const hasFilterField = Array.from(form.elements).some((field) => filterNames.has(field.name));
    if (!hasFilterField) {
      return;
    }

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!validatePriceRange()) {
        filterStatus.textContent = priceRangeErrorMessage;
        (minimumPriceInput.value && Number(minimumPriceInput.value) > Number(maximumPriceInput.value)
          ? minimumPriceInput
          : maximumPriceInput
        ).reportValidity();
        return;
      }
      updateQueryFromForm(form);
    });
  });

  document.querySelectorAll('[data-category-filter]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (!(link instanceof HTMLAnchorElement)) {
        return;
      }

      event.preventDefault();
      const category = link.dataset.categoryFilter;
      if (category === 'all' || (category && categoryIds.has(category))) {
        updateCategory(category);
      }
    });
  });

  minimumPriceInput.addEventListener('input', validatePriceRange);
  maximumPriceInput.addEventListener('input', validatePriceRange);
  [minimumPriceInput, maximumPriceInput].forEach((input) => {
    input.addEventListener('invalid', () => {
      filterStatus.textContent = priceRangeErrorMessage;
    });
  });
  applyFilters();
})();
