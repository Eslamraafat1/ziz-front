// Shared price formatter: the store sells in Egyptian pounds (EGP), like ziziabusalla.com.
// Made-to-order pieces have no fixed price (price: null) and show "Price on request".
function formatPrice(value) {
    if (value === null || value === undefined || value === '' || Number.isNaN(Number(value))) {
        return 'Price on request';
    }
    return 'EGP ' + Number(value).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
