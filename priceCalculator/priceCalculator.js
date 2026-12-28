function calculateDiscount(price, discountPercent) {
  const discountAmount = price * (discountPercent / 100);
  return discountAmount;
}

function calculateTax(priceAfterDiscount, taxPercent) {
  const taxAmount = priceAfterDiscount * (taxPercent / 100);
  return taxAmount;
}

function calculateFinalPrice(price, discountPercent, taxPercent) {
  const discountAmount = calculateDiscount(price, discountPercent);
  const priceAfterDiscount = price - discountAmount;
  const taxAmount = calculateTax(priceAfterDiscount, taxPercent);
  const finalPrice = priceAfterDiscount + taxAmount;
  return finalPrice;
}

function createPriceSummary(price, discountPercent, taxPercent) {
  const discount = calculateDiscount(price, discountPercent);
  const priceAfterDiscount = price - discount;
  const tax = calculateTax(priceAfterDiscount, taxPercent);
  const finalPrice = calculateFinalPrice(price, discountPercent, taxPercent);
  const priceSummary = {
    price: price,
    discount: discount,
    tax: tax,
    finalPrice: finalPrice,
  };

  return priceSummary;
}

console.log(createPriceSummary(50, 0, 10));
