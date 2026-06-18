function calculateDiscount(price, discountPercent){
    let newPrice = price - (price * (discountPercent/100));
    console.log(newPrice);
}

calculateDiscount(1000, 5);