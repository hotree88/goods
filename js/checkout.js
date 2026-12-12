(() => {
  const storageApi = window.GoodChoice;
  const checkoutForm = document.querySelector('#checkout-form');
  const checkoutItems = document.querySelector('#checkout-items');
  const checkoutEmpty = document.querySelector('#checkout-empty');
  const checkoutStatus = document.querySelector('#checkout-status');
  const checkoutSuccess = document.querySelector('#checkout-success');
  const orderNumber = document.querySelector('#checkout-order-number');
  const subtotalElement = document.querySelector('#checkout-subtotal');
  const discountElement = document.querySelector('#checkout-discount');
  const shippingElement = document.querySelector('#checkout-shipping');
  const totalElement = document.querySelector('#checkout-total strong');
  const phoneInput = document.querySelector('#recipient-phone');
  const orderNote = document.querySelector('#order-note');
  const numberFormatter = new Intl.NumberFormat('zh-TW');
  const recipientFields = {
    name: document.querySelector('#recipient-name'),
    phone: phoneInput,
    email: document.querySelector('#recipient-email'),
    city: document.querySelector('#recipient-city'),
    district: document.querySelector('#recipient-district'),
    address: document.querySelector('#recipient-address')
  };

  if (
    !storageApi ||
    !(checkoutForm instanceof HTMLFormElement) ||
    !(checkoutItems instanceof HTMLTableSectionElement) ||
    !(checkoutEmpty instanceof HTMLElement) ||
    !(checkoutStatus instanceof HTMLElement) ||
    !(checkoutSuccess instanceof HTMLElement) ||
    !(orderNumber instanceof HTMLElement) ||
    !(subtotalElement instanceof HTMLElement) ||
    !(discountElement instanceof HTMLElement) ||
    !(shippingElement instanceof HTMLElement) ||
    !(totalElement instanceof HTMLElement) ||
    !(orderNote instanceof HTMLTextAreaElement) ||
    !Object.values(recipientFields).every((field) => field instanceof HTMLInputElement)
  ) {
    throw new Error('結帳頁缺少必要的表單、商品清單或金額欄位。');
  }

  function formatPrice(price) {
    return `${numberFormatter.format(price)} 元`;
  }

  function createCell(text, header = false) {
    const cell = document.createElement(header ? 'th' : 'td');
    cell.textContent = text;
    if (header) {
      cell.scope = 'row';
    }
    return cell;
  }

  // 結帳頁與購物車共用商品驗證、優惠券規則及運費計算。
  function readCheckoutData() {
    const storedCart = storageApi.getStorageItem(storageApi.storageKeys.cart);
    if (!storedCart.ok) {
      return { ok: false, message: '無法讀取購物車資料，請返回購物車頁確認。' };
    }

    const cart = storedCart.exists ? storedCart.value : [];
    if (!storageApi.validateCartItems(cart)) {
      return { ok: false, message: '購物車商品資料格式錯誤，請返回購物車頁檢查。' };
    }

    if (cart.length === 0) {
      return { ok: true, empty: true, cart, coupon: null, totals: null };
    }

    const storedCoupon = storageApi.getStorageItem(storageApi.storageKeys.coupon);
    if (!storedCoupon.ok) {
      return { ok: false, message: '無法讀取優惠券狀態，請返回購物車頁重新整理。' };
    }

    const coupon = storedCoupon.exists ? storedCoupon.value : null;
    const totals = storageApi.calculateCartTotals(cart, coupon);
    if (!totals.ok) {
      return {
        ok: false,
        message: '購物車或優惠券資料有誤，請返回購物車頁檢查或移除優惠券。'
      };
    }

    return { ok: true, empty: false, cart, coupon, totals };
  }

  function createItemRow(item) {
    const row = document.createElement('tr');
    row.append(
      createCell(item.name, true),
      createCell(item.productId),
      createCell(String(item.quantity)),
      createCell(formatPrice(item.unitPrice)),
      createCell(formatPrice(item.unitPrice * item.quantity))
    );
    return row;
  }

  function renderTotals(totals) {
    subtotalElement.textContent = formatPrice(totals.subtotal);
    discountElement.textContent = totals.discount > 0
      ? `-${formatPrice(totals.discount)}`
      : formatPrice(0);
    shippingElement.textContent = totals.shipping === 0
      ? '免運費'
      : formatPrice(totals.shipping);
    totalElement.textContent = formatPrice(totals.total);
  }

  function renderCheckout() {
    const data = readCheckoutData();
    if (!data.ok) {
      checkoutForm.hidden = true;
      checkoutEmpty.hidden = true;
      checkoutStatus.textContent = data.message;
      return;
    }

    if (data.empty) {
      checkoutForm.hidden = true;
      checkoutEmpty.hidden = false;
      checkoutStatus.textContent = '';
      return;
    }

    checkoutForm.hidden = false;
    checkoutEmpty.hidden = true;
    checkoutStatus.textContent = '請確認必填欄位及訂單資訊後再送出訂購。';
    checkoutItems.replaceChildren(...data.cart.map(createItemRow));
    renderTotals(data.totals);
  }

  function prefillRecipient() {
    const storedMember = storageApi.getStorageItem(storageApi.storageKeys.member);
    if (!storedMember.ok) {
      checkoutStatus.textContent = '無法讀取既有會員資料；仍可手動填寫本次收件資訊。';
      return;
    }

    if (!storedMember.exists || !storedMember.value || typeof storedMember.value !== 'object') {
      return;
    }

    const member = storedMember.value;
    const values = {
      name: member.name,
      phone: member.phone,
      email: member.email,
      city: member.city,
      district: member.district,
      address: member.address
    };

    Object.entries(values).forEach(([key, value]) => {
      if (typeof value === 'string') {
        recipientFields[key].value = value;
      }
    });
  }

  function getPhoneError(value) {
    const normalized = value.replace(/[\s()-]/g, '');
    if (!normalized) {
      return '';
    }

    return /^(09\d{8}|0[2-8]\d{7,8})$/.test(normalized)
      ? ''
      : '請輸入有效的台灣手機或市話號碼。';
  }

  function updatePhoneValidity() {
    const message = getPhoneError(phoneInput.value);
    phoneInput.setCustomValidity(message);
    if (message) {
      checkoutStatus.textContent = message;
    }
  }

  function getFormValues() {
    const formData = new FormData(checkoutForm);
    return {
      name: recipientFields.name.value.trim(),
      phone: recipientFields.phone.value.trim(),
      email: recipientFields.email.value.trim(),
      city: recipientFields.city.value.trim(),
      district: recipientFields.district.value.trim(),
      address: recipientFields.address.value.trim(),
      shippingMethod: formData.get('shipping_method'),
      paymentMethod: formData.get('payment_method'),
      note: orderNote.value.trim()
    };
  }

  function createOrderId() {
    const suffix = Math.random().toString(36).slice(2, 7).toUpperCase();
    return `GC${Date.now()}${suffix}`;
  }

  function readOrders() {
    const storedOrders = storageApi.getStorageItem(storageApi.storageKeys.orders);
    if (!storedOrders.ok) {
      return { ok: false, orders: [] };
    }

    if (!storedOrders.exists) {
      return { ok: true, orders: [] };
    }

    const orders = storedOrders.value;
    const isValid = Array.isArray(orders) &&
      orders.length <= 1000 &&
      orders.every((order) =>
        order &&
        typeof order === 'object' &&
        !Array.isArray(order) &&
        typeof order.orderId === 'string' &&
        typeof order.createdAt === 'string'
      );

    return isValid ? { ok: true, orders } : { ok: false, orders: [] };
  }

  function showOrderSuccess(id, cartSaved, couponRemoved) {
    orderNumber.textContent = id;
    checkoutSuccess.hidden = false;
    checkoutForm.hidden = true;
    checkoutEmpty.hidden = true;

    const progress = document.querySelector('nav[aria-label="結帳流程進度"] ol');
    const currentStep = progress?.querySelector('[aria-current="step"]');
    const completedStep = progress?.querySelector('li:last-child span');
    currentStep?.removeAttribute('aria-current');
    completedStep?.setAttribute('aria-current', 'step');

    if (!cartSaved) {
      checkoutStatus.textContent =
        `模擬訂單 ${id} 已成立，但購物車未能清空。請勿重複送出，並先返回購物車檢查。`;
      return;
    }

    if (!couponRemoved) {
      checkoutStatus.textContent =
        `模擬訂單 ${id} 已成立，購物車已清空，但優惠券資料未能移除。`;
      return;
    }

    checkoutStatus.textContent =
      `模擬訂單 ${id} 已成立；此訂單不代表真實付款或實際出貨。`;
  }

  phoneInput.addEventListener('input', updatePhoneValidity);
  checkoutForm.addEventListener('invalid', (event) => {
    if (event.target === phoneInput && phoneInput.validity.customError) {
      checkoutStatus.textContent = phoneInput.validationMessage;
    } else {
      checkoutStatus.textContent = '請依欄位提示完成所有必填資料，再確認訂購。';
    }
  }, true);

  checkoutForm.addEventListener('submit', (event) => {
    event.preventDefault();
    updatePhoneValidity();

    if (!checkoutForm.checkValidity()) {
      checkoutForm.reportValidity();
      checkoutStatus.textContent = '請依欄位提示完成所有必填資料，再確認訂購。';
      return;
    }

    const values = getFormValues();
    const textValues = [
      values.name,
      values.phone,
      values.email,
      values.city,
      values.district,
      values.address
    ];
    if (textValues.some((value) => value === '')) {
      checkoutStatus.textContent = '收件人資料不可只輸入空白，請檢查所有必填欄位。';
      return;
    }

    const data = readCheckoutData();
    if (!data.ok) {
      checkoutStatus.textContent = data.message;
      return;
    }

    if (data.empty) {
      renderCheckout();
      checkoutStatus.textContent = '購物車已沒有商品，無法建立訂單。';
      return;
    }

    const previousOrders = readOrders();
    if (!previousOrders.ok) {
      checkoutStatus.textContent =
        '既有模擬訂單資料格式錯誤或無法讀取；為避免覆寫資料，本次訂單未建立。';
      return;
    }
    if (previousOrders.orders.length >= 1000) {
      checkoutStatus.textContent = '模擬訂單資料已達保存上限，請先清理測試訂單後再試。';
      return;
    }

    const address = `${values.city}${values.district}${values.address}`;
    const member = {
      name: values.name,
      email: values.email,
      phone: values.phone,
      city: values.city,
      district: values.district,
      address: values.address,
      fullAddress: address
    };
    const memberSaved = storageApi.setStorageItem(storageApi.storageKeys.member, member);
    if (!memberSaved.ok) {
      checkoutStatus.textContent = '無法儲存模擬會員資料，訂單未建立；請檢查瀏覽器儲存空間。';
      return;
    }

    const shippingLabels = {
      home: '宅配到府',
      store: '超商取貨'
    };
    const paymentLabels = {
      credit: '信用卡付款（模擬）',
      cod: '貨到付款（模擬）',
      transfer: '銀行轉帳（模擬）'
    };
    const orderId = createOrderId();
    const order = {
      orderId,
      createdAt: new Date().toISOString(),
      status: '訂單成立',
      items: data.cart.map((item) => ({ ...item })),
      subtotal: data.totals.subtotal,
      discount: data.totals.discount,
      shipping: data.totals.shipping,
      total: data.totals.total,
      couponCode: data.coupon ? data.coupon.code : null,
      recipient: member,
      shippingMethod: values.shippingMethod,
      shippingLabel: shippingLabels[values.shippingMethod],
      paymentMethod: values.paymentMethod,
      paymentLabel: paymentLabels[values.paymentMethod],
      note: values.note
    };

    const ordersSaved = storageApi.setStorageItem(
      storageApi.storageKeys.orders,
      [...previousOrders.orders, order]
    );
    if (!ordersSaved.ok) {
      checkoutStatus.textContent =
        '模擬會員資料已更新，但訂單無法儲存；購物車保留未變動，請確認儲存空間後再試。';
      return;
    }

    const cartSaved = storageApi.setStorageItem(storageApi.storageKeys.cart, []);
    const couponRemoved = cartSaved.ok
      ? storageApi.removeStorageItem(storageApi.storageKeys.coupon)
      : { ok: false };
    showOrderSuccess(orderId, cartSaved.ok, couponRemoved.ok);
  });

  renderCheckout();
  if (!checkoutForm.hidden) {
    prefillRecipient();
  }
})();
