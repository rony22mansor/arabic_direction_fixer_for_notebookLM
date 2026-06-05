// دالة لتطبيق أو إزالة التنسيق من الصفحة
function applyStyle(isArabicDirectionFixerActive) {
  if (isArabicDirectionFixerActive) {
    document.body.classList.add("rtl-fix-active");
  } else {
    document.body.classList.remove("rtl-fix-active");
  }
}

// 1. عند تحميل الصفحة، تحقق من الحالة المحفوظة وطبقها
chrome.storage.local.get("isArabicDirectionFixerActive", (data) => {
  applyStyle(data.isArabicDirectionFixerActive);
});

// 2. الاستماع لتغيرات التخزين لتحديث الصفحة فوراً
chrome.storage.onChanged.addListener((changes) => {
  if (changes.isArabicDirectionFixerActive) {
    applyStyle(changes.isArabicDirectionFixerActive.newValue);
  }
});

// 3. الاستماع لاختصارات لوحة المفاتيح
let isRightCtrlPressed = false;
let isLeftCtrlPressed = false;

document.addEventListener("keydown", (event) => {
  // تتبع الضغط على أزرار Ctrl (يمين ويسار)
  if (event.code === "ControlRight") {
    isRightCtrlPressed = true;
  }
  if (event.code === "ControlLeft") {
    isLeftCtrlPressed = true;
  }

  // التشغيل: Right Ctrl + Right Shift
  if (event.code === "ShiftRight" && isRightCtrlPressed) {
    chrome.storage.local.set({ isArabicDirectionFixerActive: true });
  }

  // الإيقاف: Left Ctrl + Left Shift
  if (event.code === "ShiftLeft" && isLeftCtrlPressed) {
    chrome.storage.local.set({ isArabicDirectionFixerActive: false });
  }
});

// تصفير حالة الأزرار عند إفلاتها (لتجنب الأخطاء)
document.addEventListener("keyup", (event) => {
  if (event.code === "ControlRight") {
    isRightCtrlPressed = false;
  }
  if (event.code === "ControlLeft") {
    isLeftCtrlPressed = false;
  }
});
