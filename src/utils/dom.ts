
/**
 * Checks if the page load is a result of a hot reload (e.g., language switch)
 * where we want to skip entrance animations.
 */
export const checkHotReload = (): boolean => {
    if (typeof window === 'undefined') return false;
    return (window as any)['hasRestoredScroll'] || !!sessionStorage.getItem("lang_switch_scroll");
};

/**
 * Checks if an element is currently visible in the viewport (or close to it).
 */
export const isElementVisible = (selector: string, offset = 50): boolean => {
    const el = document.querySelector(selector);
    if (!el) return false;
    const rect = el.getBoundingClientRect();
    return rect.top < window.innerHeight + offset && rect.bottom > 0;
};
