const COUPONS_KEY = 'seftalibahcem_coupons';
const defaultCoupons = [
    { code: 'SEFTALI10', discount: 0.10, type: 'percent' },
    { code: 'BEDAVAKARGO', discount: 0, type: 'free_shipping' },
    { code: 'HOSGELDIN', discount: 15, type: 'fixed' },
];
function getCoupons() {
    const data = localStorage.getItem(COUPONS_KEY);
    return data ? JSON.parse(data) : defaultCoupons;
}
function saveCoupons(coupons) { localStorage.setItem(COUPONS_KEY, JSON.stringify(coupons)); }
if (!localStorage.getItem(COUPONS_KEY)) saveCoupons(defaultCoupons);