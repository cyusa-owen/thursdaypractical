const shop = [
    { name: "Indomie", price: 500, quantity: 20 },
    { name: "Akabanga", price: 2500, quantity: 6 },
    { name: "Fanta", price: 600, quantity: 0 },
];

console.log(shop[0].name);
console.log(shop[shop.length - 1].price);

const lengthBeforePush = shop.length;
console.log(lengthBeforePush);

shop[1].quantity = 100;
shop.push({ name: "Inyange Water", price: 300, quantity: 40 });

console.log(shop.length);
console.log(shop[1]);

function describeProduct(product) {
    return `${product.name} - ${product.price} RWF, ${product.quantity} units`;
}

function isAffordable(product, budget) {
    return product.price <= budget;
}

console.log(describeProduct(shop[0]));
console.log(describeProduct(shop[1]));
console.log(describeProduct(shop[2]));

console.log(isAffordable(shop[0], 700));
console.log(isAffordable(shop[1], 1000));
console.log(isAffordable(shop[2], 600));

function describeProductWithoutReturn(product) {
    `${product.name} - ${product.price} RWF, ${product.quantity} units`;
}

console.log(describeProductWithoutReturn(shop[0]));
// This prints undefined because the function has no return statement, so JavaScript returns undefined by default.

const sales = [
    { product: "Indomie", unitsSold: 45, pricePerUnit: 500 },
    { product: "Akabanga", unitsSold: 12, pricePerUnit: 2500 },
    { product: "Fanta", unitsSold: 80, pricePerUnit: 600 },
    { product: "Inyange", unitsSold: 0, pricePerUnit: 300 },
];

let totalRevenue = 0;
let zeroSalesCount = 0;
let topSeller = sales[0];

sales.forEach(function(sale) {
    const revenue = sale.unitsSold * sale.pricePerUnit;
    console.log(`${sale.product}: ${revenue} RWF`);
    totalRevenue += revenue;

    if (sale.unitsSold === 0) {
        zeroSalesCount += 1;
    }

    if (revenue > topSeller.unitsSold * topSeller.pricePerUnit) {
        topSeller = sale;
    }
});

console.log(`Total revenue: ${totalRevenue} RWF`);
console.log(`Products with zero sales: ${zeroSalesCount}`);
console.log(`Top seller: ${topSeller.product} (${topSeller.unitsSold * topSeller.pricePerUnit} RWF)`);

function getRevenue(sale) {
    return sale.unitsSold * sale.pricePerUnit;
}

function getSalesStatus(sale) {
    if (sale.unitsSold === 0) {
        return "No sales";
    }

    if (sale.unitsSold < 20) {
        return "Low";
    }

    if (sale.unitsSold < 60) {
        return "Good";
    }

    return "Excellent";
}

sales.forEach(function(sale) {
    console.log(`${sale.product} - ${getRevenue(sale)} RWF - ${getSalesStatus(sale)}`);
});

let totalRevenueQ4 = 0;
let excellentCount = 0;

sales.forEach(function(sale) {
    totalRevenueQ4 += getRevenue(sale);

    if (getSalesStatus(sale) === "Excellent") {
        excellentCount += 1;
    }
});

console.log(`Total revenue: ${totalRevenueQ4} RWF`);
console.log(`Excellent performers: ${excellentCount}`);