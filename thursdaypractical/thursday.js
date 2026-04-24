const products = [
    { name: "Indomie Noodles", category: "Food", price: 500, quantity: 20, minStockLevel: 10 },
    { name: "Akabanga", category: "Condiments", price: 2500, quantity: 4, minStockLevel: 10 },
    { name: "Inyange Water", category: "Beverages", price: 300, quantity: 0, minStockLevel: 8 },
    { name: "Fanta Orange", category: "Beverages", price: 600, quantity: 70, minStockLevel: 20 },
    { name: "Rwandan Tea", category: "Food", price: 1100, quantity: 30, minStockLevel: 12 },
];

function getTotalValue(product) {
    return product.price * product.quantity;
}

function getDiscountedPrice(product) {
    return product.price * 0.85;
}

function getStatus(product) {
    if (product.quantity === 0) {
        return "OUT OF STOCK";
    }

    if (product.quantity < product.minStockLevel) {
        return "LOW STOCK";
    }

    if (product.quantity <= 50) {
        return "Healthy";
    }

    return "Well stocked";
}

console.log(`${getTotalValue(products[0])} RWF`);
console.log(`${getDiscountedPrice(products[0])} RWF`);
console.log(getStatus(products[1]));

products.forEach(function(product) {
    console.log(
        `${product.name} (${product.category}) - ${product.price} RWF (discounted: ${getDiscountedPrice(product)} RWF) - ${product.quantity} units - ${getStatus(product)}`
    );
});

let totalInventoryValue = 0;
let lowStockCount = 0;

products.forEach(function(product) {
    totalInventoryValue += getTotalValue(product);

    if (product.quantity < product.minStockLevel) {
        lowStockCount += 1;
    }
});

console.log(`Total inventory value: ${totalInventoryValue} RWF`);
console.log(`Products needing restock: ${lowStockCount}`);

let mostExpensive = products[0];
let cheapest = products[0];

products.forEach(function(product) {
    if (product.price > mostExpensive.price) {
        mostExpensive = product;
    }

    if (product.price < cheapest.price) {
        cheapest = product;
    }
});

console.log(
    `Most expensive: ${mostExpensive.name} - ${mostExpensive.price} RWF (discounted: ${getDiscountedPrice(mostExpensive)} RWF)`
);
console.log(
    `Cheapest: ${cheapest.name} - ${cheapest.price} RWF (discounted: ${getDiscountedPrice(cheapest)} RWF)`
);

function getLowStockProducts(productList) {
    const result = [];

    productList.forEach(function(product) {
        if (product.quantity < product.minStockLevel) {
            result.push(product);
        }
    });

    return result;
}

const lowStockProducts = getLowStockProducts(products);
console.log("-- LOW STOCK ALERT --");
lowStockProducts.forEach(function(product) {
    console.log(`${product.name} (${product.category}) - ${product.quantity} units remaining`);
});
console.log(`${lowStockProducts.length} product(s) need immediate attention.`);

function getByCategory(productList, category) {
    const result = [];

    productList.forEach(function(product) {
        if (product.category === category) {