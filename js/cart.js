(() => {
  const storageApi = window.GoodChoice;
  const cartItems = document.querySelector('#cart-items');
  const cartSection = document.querySelector('#cart-list-section');
  const couponSection = document.querySelector('#coupon-section');
  const couponForm = document.querySelector('#coupon-form');
  const couponCodeInput = document.querySelector('#coupon-code');
  const couponStatus = document.querySelector('#coupon-status');
  const removeCouponButton = document.querySelector('#remove-coupon');
  const cartSummary = document.querySelector('#cart-summary');
  const emptyCartMessage = document.querySelector('#empty-cart-message');
  const cartStatus = document.querySelector('#cart-status');
  const totalQuantityElement = document.querySelector('#cart-total-quantity');
  const subtotalElement = document.querySelector('#cart-subtotal');
  const discountElement = document.querySelector('#cart-discount');
  const shippingElement = document.querySelector('#cart-shipping');
  const totalElement = document.querySelector('#cart-total strong');
  const numberFormatter = new Intl.NumberFormat('zh-TW');

  if (
    !storageApi ||
    !(cartItems instanceof HTMLTableSectionElement) ||
    !(cartSection instanceof HTMLElement) ||
    !(couponSection instanceof HTMLElement) ||
    !(couponForm instanceof HTMLFormElement) ||
    !(couponCodeInput instanceof HTMLInputElement) ||
    !(couponStatus instanceof HTMLElement) ||
    !(removeCouponButton instanceof HTMLButtonElement) ||
    !(cartSummary instanceof HTMLElement) ||
    !(emptyCartMessage instanceof HTMLElement) ||
    !(cartStatus instanceof HTMLElement) ||
    !(totalQuantityElement instanceof HTMLElement) ||
    !(subtotalElement instanceof HTMLElement) ||
    !(discountElement instanceof HTMLElement) ||
    !(shippingElement instanceof HTMLElement) ||
    !(totalElement instanceof HTMLElement)
  ) {
    throw new Error('購物車頁缺少必要的購物清單、優惠券或金額欄位。');
  }

  function formatPrice(price) {
    return `${numberFormatter.format(price)} 元`;
  }

  function createTextElement(tagName, text) {
    const element = document.createElement(tagName);
    element.textContent = text;
    return element;
  }

  function validateCartItems(cart) {
    return storageApi.validateCartItems(cart);
  }

  // 讀取並驗證 localStorage，資料格式錯誤時不覆寫原有內容。
  function readCart() {
    const storedCart = storageApi.getStorageItem(storageApi.storageKeys.cart);
    if (!storedCart.ok) {
      return { ok: false, cart: [] };
    }

    const cart = storedCart.exists ? storedCart.value : [];
    if (!validateCartItems(cart)) {
      console.error('[優選販物] 購物車資料格式錯誤，無法顯示或更新商品。');
      return { ok: false, cart: [] };
    }

    return { ok: true, cart };
  }

  function readCoupon() {
    const storedCoupon = storageApi.getStorageItem(storageApi.storageKeys.coupon);
    if (!storedCoupon.ok) {
      return { ok: false, exists: false, coupon: null };
    }

    if (!storedCoupon.exists) {
      return { ok: true, exists: false, coupon: null };
    }

    const value = storedCoupon.value;
    if (
      !value ||
      typeof value !== 'object' ||
      value.code !== storageApi.cartRules.couponCode ||
      value.discount !== storageApi.cartRules.couponDiscount
    ) {
      console.error('[優選販物] 優惠券資料格式錯誤。');
      return { ok: false, exists: true, coupon: null };
    }

    return { ok: true, exists: true, coupon: value };
  }

  // 以 DOM API 建立每筆商品列，避免把儲存資料當作 HTML 插入。
  function createCartRow(item, index) {
    const row = document.createElement('tr');
    row.dataset.cartItemKey = item.key;

    const imageCell = document.createElement('td');
    const image = document.createElement('img');
    image.src = item.image;
    image.alt = item.imageAlt;
    image.loading = 'lazy';
    imageCell.append(image);

    const productCell = document.createElement('td');
    productCell.append(createTextElement('h3', item.name));
    productCell.append(createTextElement('p', `商品編號：${item.productId}`));
    productCell.append(createTextElement('p', `規格：${item.variantName}`));

    const priceCell = createTextElement('td', formatPrice(item.unitPrice));
    const quantityCell = document.createElement('td');
    const quantityLabel = document.createElement('label');
    const quantityId = `cart-quantity-${index + 1}`;
    quantityLabel.htmlFor = quantityId;
    quantityLabel.textContent = `${item.name} 商品數量`;

    const quantityControl = document.createElement('div');
    quantityControl.className = 'cart-quantity-control';

    const decreaseButton = document.createElement('button');
    decreaseButton.type = 'button';
    decreaseButton.dataset.cartAction = 'decrease';
    decreaseButton.setAttribute('aria-label', `減少${item.name}數量`);
    decreaseButton.textContent = '−';

    const quantityInput = document.createElement('input');
    quantityInput.type = 'number';
    quantityInput.id = quantityId;
    quantityInput.name = `quantity_${index + 1}`;
    quantityInput.value = String(item.quantity);
    quantityInput.min = '1';
    quantityInput.max = '99';
    quantityInput.step = '1';
    quantityInput.required = true;
    quantityInput.inputMode = 'numeric';
    quantityInput.dataset.cartQuantity = item.key;

    const increaseButton = document.createElement('button');
    increaseButton.type = 'button';
    increaseButton.dataset.cartAction = 'increase';
    increaseButton.setAttribute('aria-label', `增加${item.name}數量`);
    increaseButton.textContent = '+';

    quantityControl.append(decreaseButton, quantityInput, increaseButton);
    quantityCell.append(quantityLabel, quantityControl);

    const lineTotal = createTextElement('td', formatPrice(item.unitPrice * item.quantity));
    const actionCell = document.createElement('td');
    const removeButton = document.createElement('button');
    removeButton.type = 'button';
    removeButton.dataset.cartAction = 'remove';
    removeButton.setAttribute('aria-label', `刪除${item.name} ${item.productId}`);
    removeButton.textContent = '刪除商品';
    actionCell.append(removeButton);

    row.append(imageCell, productCell, priceCell, quantityCell, lineTotal, actionCell);
    return row;
  }

  function setSummary(cart, coupon) {
    // 優惠先折抵商品小計，再依折扣後金額判斷是否免運。
    const totals = storageApi.calculateCartTotals(cart, coupon);
    if (!totals.ok) {
      cartStatus.textContent = '無法計算訂單金額，請檢查商品或優惠券資料。';
      cartSummary.hidden = true;
      return false;
    }

    totalQuantityElement.textContent = `${totals.quantity} 件`;
    subtotalElement.textContent = formatPrice(totals.subtotal);
    discountElement.textContent = coupon ? `-${formatPrice(totals.discount)}` : formatPrice(0);
    shippingElement.textContent = totals.shipping === 0 ? '免運費' : formatPrice(totals.shipping);
    totalElement.textContent = formatPrice(totals.total);
    return true;
  }

  function renderCart() {
    const cartResult = readCart();
    if (!cartResult.ok) {
      emptyCartMessage.hidden = true;
      cartSection.hidden = true;
      couponSection.hidden = true;
      cartSummary.hidden = true;
      cartStatus.textContent = '無法讀取購物車資料，請檢查瀏覽器儲存資料後再重新整理。';
      return;
    }

    const { cart } = cartResult;
    cartStatus.textContent = '';
    cartItems.replaceChildren(...cart.map(createCartRow));

    if (cart.length === 0) {
      const removedCoupon = storageApi.removeStorageItem(storageApi.storageKeys.coupon);
      emptyCartMessage.hidden = false;
      cartSection.hidden = true;
      couponSection.hidden = true;
      cartSummary.hidden = true;
      totalQuantityElement.textContent = '0 件';
      subtotalElement.textContent = formatPrice(0);
      discountElement.textContent = formatPrice(0);
      shippingElement.textContent = formatPrice(0);
      totalElement.textContent = formatPrice(0);
      couponCodeInput.value = '';
      removeCouponButton.hidden = true;

      if (!removedCoupon.ok) {
        cartStatus.textContent = '購物車已空，但無法清除優惠券資料。';
      }
      return;
    }

    emptyCartMessage.hidden = true;
    cartSection.hidden = false;
    couponSection.hidden = false;
    cartSummary.hidden = false;

    const couponResult = readCoupon();
    if (!couponResult.ok) {
      couponStatus.dataset.state = 'error';
      couponStatus.textContent = couponResult.exists
        ? '優惠券資料格式錯誤，請移除後重新套用。'
        : '無法讀取優惠券狀態，請重新整理頁面或移除優惠券後再試。';
      couponCodeInput.value = '';
      removeCouponButton.hidden = false;
      setSummary(cart, null);
      return;
    }

    const coupon = couponResult.coupon;
    if (coupon) {
      couponCodeInput.value = coupon.code;
      removeCouponButton.hidden = false;
      couponStatus.dataset.state = 'success';
      couponStatus.textContent = `已套用優惠碼 ${coupon.code}，折抵 ${formatPrice(coupon.discount)}。`;
    } else {
      removeCouponButton.hidden = true;
      couponStatus.removeAttribute('data-state');
    }

    setSummary(cart, coupon);
  }

  // 購物車每次變更都寫回共用儲存 API，由它同步更新全站數量徽章。
  function saveCart(cart, successMessage) {
    const saved = storageApi.setStorageItem(storageApi.storageKeys.cart, cart);
    if (!saved.ok) {
      cartStatus.textContent = '無法儲存購物車，請確認瀏覽器儲存空間後再試。';
      return false;
    }

    cartStatus.textContent = successMessage;
    return true;
  }

  function updateQuantity(itemKey, quantity) {
    const cartResult = readCart();
    if (!cartResult.ok) {
      cartStatus.textContent = '無法更新購物車，請先檢查購物車資料。';
      return;
    }

    const updatedCart = cartResult.cart.map((item) =>
      item.key === itemKey ? { ...item, quantity } : item
    );
    saveCart(updatedCart, '購物車商品數量已更新。');
  }

  cartItems.addEventListener('input', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement) || !target.matches('[data-cart-quantity]')) {
      return;
    }

    const quantity = target.valueAsNumber;
    const isValid = Number.isSafeInteger(quantity) && quantity >= 1 && quantity <= 99;
    target.setCustomValidity(isValid ? '' : '商品數量請輸入 1 至 99 的整數。');
    if (!isValid) {
      cartStatus.textContent = '商品數量請輸入 1 至 99 的整數。';
    }
  });

  cartItems.addEventListener('change', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement) || !target.matches('[data-cart-quantity]')) {
      return;
    }

    const quantity = target.valueAsNumber;
    if (!Number.isSafeInteger(quantity) || quantity < 1 || quantity > 99) {
      target.setCustomValidity('商品數量請輸入 1 至 99 的整數。');
      target.reportValidity();
      cartStatus.textContent = '商品數量請輸入 1 至 99 的整數。';
      return;
    }

    target.setCustomValidity('');
    updateQuantity(target.dataset.cartQuantity, quantity);
  });

  cartItems.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) {
      return;
    }

    const button = target.closest('button[data-cart-action]');
    const row = button?.closest('tr[data-cart-item-key]');
    if (!(button instanceof HTMLButtonElement) || !row) {
      return;
    }

    const itemKey = row.dataset.cartItemKey;
    const cartResult = readCart();
    if (!cartResult.ok) {
      cartStatus.textContent = '無法更新購物車，請先檢查購物車資料。';
      return;
    }

    if (button.dataset.cartAction === 'remove') {
      const updatedCart = cartResult.cart.filter((item) => item.key !== itemKey);
      saveCart(updatedCart, '商品已從購物車移除。');
      return;
    }

    const item = cartResult.cart.find((cartItem) => cartItem.key === itemKey);
    if (!item) {
      cartStatus.textContent = '找不到要更新的購物車商品。';
      return;
    }

    const difference = button.dataset.cartAction === 'increase' ? 1 : -1;
    const nextQuantity = Math.max(1, Math.min(99, item.quantity + difference));
    updateQuantity(itemKey, nextQuantity);
  });

  // 套用或移除優惠券時同步更新摘要與 localStorage。
  couponForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const cartResult = readCart();
    if (!cartResult.ok) {
      couponStatus.dataset.state = 'error';
      couponStatus.textContent = '無法讀取購物車，暫時不能套用優惠券。';
      return;
    }

    if (cartResult.cart.length === 0) {
      couponStatus.dataset.state = 'error';
      couponStatus.textContent = '購物車沒有商品，無法套用優惠券。';
      return;
    }

    const enteredCode = couponCodeInput.value.trim().toUpperCase();
    if (enteredCode !== storageApi.cartRules.couponCode) {
      couponStatus.dataset.state = 'error';
      couponStatus.textContent = '優惠券代碼無效，請確認後重新輸入。';
      return;
    }

    const currentCoupon = readCoupon();
    if (!currentCoupon.ok) {
      couponStatus.dataset.state = 'error';
      couponStatus.textContent = '優惠券資料錯誤，請先移除再重新套用。';
      return;
    }

    if (currentCoupon.coupon) {
      couponStatus.dataset.state = 'error';
      couponStatus.textContent = '此購物車已使用優惠券，每個購物車僅能套用一次。';
      return;
    }

    const saved = storageApi.setStorageItem(storageApi.storageKeys.coupon, {
      code: storageApi.cartRules.couponCode,
      discount: storageApi.cartRules.couponDiscount
    });
    if (!saved.ok) {
      couponStatus.dataset.state = 'error';
      couponStatus.textContent = '無法儲存優惠券狀態，請確認瀏覽器儲存空間後再試。';
      return;
    }

    couponCodeInput.value = storageApi.cartRules.couponCode;
    couponStatus.dataset.state = 'success';
    couponStatus.textContent =
      `已套用優惠碼 ${storageApi.cartRules.couponCode}，折抵 ${formatPrice(storageApi.cartRules.couponDiscount)}。`;
    renderCart();
  });

  removeCouponButton.addEventListener('click', () => {
    const removed = storageApi.removeStorageItem(storageApi.storageKeys.coupon);
    if (!removed.ok) {
      couponStatus.dataset.state = 'error';
      couponStatus.textContent = '無法移除優惠券，請稍後再試。';
      return;
    }

    couponCodeInput.value = '';
    couponStatus.removeAttribute('data-state');
    couponStatus.textContent = '優惠券已移除，訂單金額已恢復。';
    renderCart();
  });

  window.addEventListener('goodchoice:cartchange', renderCart);
  window.addEventListener('storage', (event) => {
    if (
      event.key === storageApi.storageKeys.cart ||
      event.key === storageApi.storageKeys.coupon ||
      event.key === null
    ) {
      renderCart();
    }
  });

  renderCart();
})();
