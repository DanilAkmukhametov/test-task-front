
function FormatPrice(price) {
    const formattedPrice = price.toLocaleString('ru-RU', {
        style: 'currency',
        currency: 'RUB',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
    return formattedPrice;
}

export { FormatPrice };