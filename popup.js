const toggle = document.getElementById("toggleFix");

// تحميل الحالة وعرضها على الزر عند فتح القائمة
chrome.storage.local.get("isArabicDirectionFixerActive", (data) => {
  toggle.checked = data.isArabicDirectionFixerActive || false;
});

// عند تغيير حالة الزر يدوياً، قم بتحديث التخزين فقط
// (ملف content.js سيلاحظ التغيير ويطبق التنسيق فوراً)
toggle.addEventListener("change", () => {
  chrome.storage.local.set({ isArabicDirectionFixerActive: toggle.checked });
});
