(() => {
  const STORAGE_KEYS = Object.freeze({
    cart: 'goodchoice:cart',
    coupon: 'goodchoice:coupon',
    member: 'goodchoice:member',
    orders: 'goodchoice:orders'
  });
  const CART_RULES = Object.freeze({
    couponCode: 'WELCOME100',
    couponDiscount: 100,
    shippingThreshold: 1000,
    shippingFee: 80
  });

  // 統一記錄儲存錯誤，讓除錯資訊與後續頁面通知都有明確來源。
  function reportStorageError(operation, key, error) {
    console.error(`[優選販物] localStorage ${operation} 失敗（${key}）`, error);
    window.dispatchEvent(new CustomEvent('goodchoice:storageerror', {
      detail: { operation, key, error }
    }));
  }

  // 讀取 JSON 格式的專案資料；資料不存在與讀取失敗會分別回報。
  function getStorageItem(key) {
    let serializedValue;

    try {
      serializedValue = window.localStorage.getItem(key);
    } catch (error) {
      reportStorageError('讀取', key, error);
      return { ok: false, error };
    }

    if (serializedValue === null) {
      return { ok: true, exists: false, value: null };
    }

    try {
      return { ok: true, exists: true, value: JSON.parse(serializedValue) };
    } catch (error) {
      reportStorageError('解析', key, error);
      return { ok: false, error };
    }
  }

  function notifyCartChanged() {
    window.dispatchEvent(new CustomEvent('goodchoice:cartchange'));
  }

  // 儲存資料並回傳明確結果，不讓 localStorage 例外靜默失敗。
  function setStorageItem(key, value) {
    let serializedValue;

    try {
      serializedValue = JSON.stringify(value);
      if (serializedValue === undefined) {
        throw new TypeError('無法將 undefined 儲存為 JSON。');
      }
    } catch (error) {
      reportStorageError('序列化', key, error);
      return { ok: false, error };
    }

    try {
      window.localStorage.setItem(key, serializedValue);
    } catch (error) {
      reportStorageError('寫入', key, error);
      return { ok: false, error };
    }

    if (key === STORAGE_KEYS.cart) {
      notifyCartChanged();
    }

    return { ok: true };
  }

  function updateStorageItem(key, updateValue) {
    if (typeof updateValue !== 'function') {
      const error = new TypeError('更新資料時必須提供函式。');
      reportStorageError('更新', key, error);
      return { ok: false, error };
    }

    const storedValue = getStorageItem(key);
    if (!storedValue.ok) {
      return storedValue;
    }

    let nextValue;
    try {
      nextValue = updateValue(storedValue.value);
    } catch (error) {
      reportStorageError('更新', key, error);
      return { ok: false, error };
    }

    return setStorageItem(key, nextValue);
  }

  function removeStorageItem(key) {
    try {
      window.localStorage.removeItem(key);
    } catch (error) {
      reportStorageError('清除', key, error);
      return { ok: false, error };
    }

    if (key === STORAGE_KEYS.cart) {
      notifyCartChanged();
    }

    return { ok: true };
  }

  // 只清除 GOOD CHOICE 使用的資料，不影響瀏覽器內其他網站資料。
  function clearProjectStorage() {
    const results = Object.values(STORAGE_KEYS).map(removeStorageItem);
    return { ok: results.every((result) => result.ok) };
  }

  function showCartCountError(message) {
    document.querySelectorAll('[data-cart-count]').forEach((counter) => {
      counter.textContent = '!';
      counter.setAttribute('aria-label', message);
      counter.title = message;
    });
  }

  // 驗證購物車共用資料結構，避免摘要、結帳及數量徽章各自接受不同格式。
  function validateCartItems(cart) {
    if (!Array.isArray(cart) || cart.length > 1000) {
      return false;
    }

    const keys = new Set();
    let totalQuantity = 0;
    let subtotal = 0;

    for (const item of cart) {
      if (
        !item ||
        typeof item !== 'object' ||
        Array.isArray(item) ||
        typeof item.key !== 'string' ||
        item.key === '' ||
        keys.has(item.key) ||
        typeof item.productId !== 'string' ||
        typeof item.name !== 'string' ||
        typeof item.category !== 'string' ||
        typeof item.image !== 'string' ||
        typeof item.imageAlt !== 'string' ||
        typeof item.variantName !== 'string' ||
        !Number.isSafeInteger(item.originalPrice) ||
        item.originalPrice < 0 ||
        !Number.isSafeInteger(item.unitPrice) ||
        item.unitPrice < 0 ||
        !Number.isSafeInteger(item.quantity) ||
        item.quantity < 1 ||
        item.quantity > 99 ||
        !Number.isSafeInteger(item.unitPrice * item.quantity)
      ) {
        return false;
      }

      keys.add(item.key);
      totalQuantity += item.quantity;
      subtotal += item.unitPrice * item.quantity;
      if (!Number.isSafeInteger(totalQuantity) || !Number.isSafeInteger(subtotal)) {
        return false;
      }
    }

    return true;
  }

  // 共用結帳金額規則：優惠先折抵商品小計，再依折扣後金額計算運費。
  function calculateCartTotals(cart, coupon) {
    if (!validateCartItems(cart)) {
      const error = new TypeError('購物車商品資料格式錯誤，無法計算訂單金額。');
      reportStorageError('驗證', STORAGE_KEYS.cart, error);
      return { ok: false, error };
    }

    if (
      coupon !== null &&
      (
        !coupon ||
        typeof coupon !== 'object' ||
        coupon.code !== CART_RULES.couponCode ||
        coupon.discount !== CART_RULES.couponDiscount
      )
    ) {
      const error = new TypeError('優惠券資料格式錯誤，無法計算訂單金額。');
      reportStorageError('驗證', STORAGE_KEYS.coupon, error);
      return { ok: false, error };
    }

    const quantity = cart.reduce((total, item) => total + item.quantity, 0);
    const subtotal = cart.reduce((total, item) => total + item.unitPrice * item.quantity, 0);
    const discount = coupon ? Math.min(coupon.discount, subtotal) : 0;
    const discountedSubtotal = subtotal - discount;
    const shipping = discountedSubtotal >= CART_RULES.shippingThreshold ? 0 : CART_RULES.shippingFee;
    const total = discountedSubtotal + shipping;

    if (![quantity, subtotal, discount, shipping, total].every(Number.isSafeInteger)) {
      const error = new RangeError('訂單金額超出可安全計算的範圍。');
      reportStorageError('計算', STORAGE_KEYS.cart, error);
      return { ok: false, error };
    }

    return { ok: true, quantity, subtotal, discount, shipping, total };
  }

  // 以購物車各商品數量總和更新所有頁面的購物車徽章。
  function updateCartCount() {
    const counters = document.querySelectorAll('[data-cart-count]');
    if (counters.length === 0) {
      return;
    }

    const storedCart = getStorageItem(STORAGE_KEYS.cart);
    if (!storedCart.ok) {
      showCartCountError('無法讀取購物車資料');
      return;
    }

    const cart = storedCart.exists ? storedCart.value : [];
    if (!validateCartItems(cart)) {
      const error = new TypeError('購物車商品資料格式錯誤或金額超出安全範圍。');
      reportStorageError('驗證', STORAGE_KEYS.cart, error);
      showCartCountError('購物車商品資料格式錯誤');
      return;
    }

    const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0);
    counters.forEach((counter) => {
      counter.textContent = String(totalQuantity);
      counter.setAttribute('aria-label', `購物車商品總數：${totalQuantity}`);
      counter.title = `${totalQuantity} 件商品`;
    });
  }

  // 手機版導覽採用展開／收合按鈕，點擊導覽連結或按 Escape 後收合。
  function initializeMobileNavigation() {
    const siteHeader = document.querySelector('body > header');
    const toggleButton = document.querySelector('body > #menu-toggle');
    const primaryNavigation = document.querySelector('body > #primary-navigation');

    if (siteHeader && toggleButton && primaryNavigation && !document.querySelector('.site-header')) {
      const headerShell = document.createElement('div');
      headerShell.className = 'site-header';
      siteHeader.before(headerShell);
      headerShell.append(siteHeader, toggleButton, primaryNavigation);
    }

    const navigation = document.querySelector('#primary-navigation');

    if (!toggleButton || !navigation) {
      return;
    }

    const mobileViewport = window.matchMedia('(max-width: 767px)');

    function setMenuOpen(isOpen) {
      navigation.classList.toggle('is-open', isOpen);
      toggleButton.setAttribute('aria-expanded', String(isOpen));
      toggleButton.setAttribute(
        'aria-label',
        isOpen ? '收合主要導覽' : '開啟主要導覽'
      );
    }

    document.body.classList.add('menu-ready');
    setMenuOpen(false);

    toggleButton.addEventListener('click', () => {
      const isOpen = toggleButton.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isOpen);
    });

    navigation.addEventListener('click', (event) => {
      if (
        mobileViewport.matches &&
        event.target instanceof Element &&
        event.target.closest('a')
      ) {
        setMenuOpen(false);
      }
    });

    navigation.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mobileViewport.matches) {
        setMenuOpen(false);
        toggleButton.focus();
      }
    });

    mobileViewport.addEventListener('change', (event) => {
      if (!event.matches) {
        setMenuOpen(false);
      }
    });
  }

  // 暴露一致的資料介面，供商品、購物車、結帳及會員功能共用。
  window.GoodChoice = Object.freeze({
    storageKeys: STORAGE_KEYS,
    cartRules: CART_RULES,
    getStorageItem,
    setStorageItem,
    updateStorageItem,
    removeStorageItem,
    clearProjectStorage,
    validateCartItems,
    calculateCartTotals,
    updateCartCount
  });

  window.addEventListener('goodchoice:cartchange', updateCartCount);
  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEYS.cart || event.key === null) {
      updateCartCount();
    }
  });

  initializeMobileNavigation();
  updateCartCount();
})();
