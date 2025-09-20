// httpService.js
export async function httpFetch(url, options = {}) {
  // اضافه کردن هدر پیش‌فرض و توکن
  const token = localStorage.getItem("token");
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  try {
    const response = await fetch(url, { ...options, headers });

    // بررسی وضعیت پاسخ
    if (!response.ok) {
      // استخراج json اگر قابل parse بود
      let errorData = {};
      try {
        errorData = await response.json();
      } catch (e) {
        errorData = { message: response.statusText };
      }

      // هندل کردن بر اساس status code
      switch (response.status) {
        case 401:
          console.error("Unauthorized - لطفاً دوباره وارد شوید");
          // مثلا redirect به login
          break;
        case 403:
          console.error("Forbidden - دسترسی ندارید");
          break;
        case 404:
          console.error("Not Found - آدرس مورد نظر موجود نیست");
          break;
        case 500:
          console.error("Server Error - مشکلی در سرور پیش آمده");
          break;
        default:
          console.error(`HTTP Error ${response.status}`, errorData);
      }

      // پرتاب خطا به caller
      throw { status: response.status, ...errorData };
    }

    // اگر همه چیز درست بود، json رو return کن
    return response.json().catch(() => ({}));
  } catch (err) {
    // مدیریت network error یا exception
    console.error("Network or fetch error", err);
    throw err;
  }
}
