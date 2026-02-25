// Test script to verify dropdown menu translation
document.addEventListener('DOMContentLoaded', function() {
    console.log('=== DROPDOWN MENU TRANSLATION TEST ===');
    
    // Check all dropdown menu items
    const dropdownItems = document.querySelectorAll('.dropdown-menu a[data-i18n]');
    console.log('Found dropdown items:', dropdownItems.length);
    
    dropdownItems.forEach((item, index) => {
        const key = item.getAttribute('data-i18n');
        const text = item.textContent;
        console.log(`Item ${index + 1}: key="${key}", text="${text}"`);
    });
    
    // Check all data-i18n elements
    const allI18nElements = document.querySelectorAll('[data-i18n]');
    console.log('Total elements with data-i18n:', allI18nElements.length);
});
