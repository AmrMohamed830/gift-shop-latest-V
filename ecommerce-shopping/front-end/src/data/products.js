const products = [
/* ===================== MEN ===================== */
// MEN - Watches
{ id: 1, category: "men", subcategory: "watches", productTitle: "Men Watch 1", productPrice: 120, productRating: 4.5,productDescription: "Classic men watch", productimg: ["/images/1 (1).jpg"]},
{ id: 2, category: "men", subcategory: "watches", productTitle: "Men Watch 2", productPrice: 130, productRating: 4.3, productDescription: "Luxury men watch", productimg: ["/images/men/watches/2.jpg"] },
{ id: 3, category: "men", subcategory: "watches", productTitle: "Men Watch 3", productPrice: 110, productRating: 4.1, productDescription: "Sport watch", productimg: ["/images/men/watches/3.jpg"] },
{ id: 4, category: "men", subcategory: "watches", productTitle: "Men Watch 4", productPrice: 150, productRating: 4.6, productDescription: "Premium steel watch", productimg: ["/images/men/watches/4.jpg"] },
{ id: 5, category: "men", subcategory: "watches", productTitle: "Men Watch 5", productPrice: 95, productRating: 4.0, productDescription: "Daily watch", productimg: ["/images/men/watches/5.jpg"] },
{ id: 6, category: "men", subcategory: "watches", productTitle: "Men Watch 6", productPrice: 170, productRating: 4.8, productDescription: "Luxury gold watch", productimg: ["/images/men/watches/6.jpg"],isOffer:true },

// MEN - Perfumes
{ id: 7, category: "men", subcategory: "perfumes", productTitle: "Men Perfume 1", productPrice: 80, productRating: 4.4, productDescription: "Fresh scent", productimg: ["/images/men/perfumes/1.jpg"] },
{ id: 8, category: "men", subcategory: "perfumes", productTitle: "Men Perfume 2", productPrice: 90, productRating: 4.6, productDescription: "Woody fragrance", productimg: ["/images/men/perfumes/2.jpg"] },
{ id: 9, category: "men", subcategory: "perfumes", productTitle: "Men Perfume 3", productPrice: 70, productRating: 4.2, productDescription: "Daily perfume", productimg: ["/images/men/perfumes/3.jpg"] },
{ id: 10, category: "men", subcategory: "perfumes", productTitle: "Men Perfume 4", productPrice: 110, productRating: 4.7, productDescription: "Premium perfume", productimg: ["/images/men/perfumes/4.jpg"] },
{ id: 11, category: "men", subcategory: "perfumes", productTitle: "Men Perfume 5", productPrice: 95, productRating: 4.5, productDescription: "Strong scent", productimg: ["/images/men/perfumes/5.jpg"] },
{ id: 12, category: "men", subcategory: "perfumes", productTitle: "Men Perfume 6", productPrice: 85, productRating: 4.3, productDescription: "Elegant perfume", productimg: ["/images/men/perfumes/6.jpg"] },

// MEN - Sunglasses
{ id: 13, category: "men", subcategory: "sunglasses", productTitle: "Men Sunglasses 1", productPrice: 60, productRating: 4.1, productDescription: "UV protection", productimg: ["/images/men/sunglasses/1.jpg"] },
{ id: 14, category: "men", subcategory: "sunglasses", productTitle: "Men Sunglasses 2", productPrice: 75, productRating: 4.4, productDescription: "Stylish look", productimg: ["/images/men/sunglasses/2.jpg"],isOffer:true },
{ id: 15, category: "men", subcategory: "sunglasses", productTitle: "Men Sunglasses 3", productPrice: 55, productRating: 4.0, productDescription: "Daily wear", productimg: ["/images/men/sunglasses/3.jpg"] },
{ id: 16, category: "men", subcategory: "sunglasses", productTitle: "Men Sunglasses 4", productPrice: 85, productRating: 4.6, productDescription: "Premium shades", productimg: ["/images/men/sunglasses/4.jpg"] },
{ id: 17, category: "men", subcategory: "sunglasses", productTitle: "Men Sunglasses 5", productPrice: 65, productRating: 4.2, productDescription: "Classic style", productimg: ["/images/men/sunglasses/5.jpg"] },
{ id: 18, category: "men", subcategory: "sunglasses", productTitle: "Men Sunglasses 6", productPrice: 90, productRating: 4.7, productDescription: "Luxury sunglasses", productimg: ["/images/men/sunglasses/6.jpg"] },

// MEN - Wallets
{ id: 19, category: "men", subcategory: "wallets", productTitle: "Men Wallet 1", productPrice: 40, productRating: 4.3, productDescription: "Leather wallet", productimg: ["/images/men/wallets/1.jpg"] },
{ id: 20, category: "men", subcategory: "wallets", productTitle: "Men Wallet 2", productPrice: 50, productRating: 4.5, productDescription: "Slim wallet", productimg: ["/images/men/wallets/2.jpg"] },
{ id: 21, category: "men", subcategory: "wallets", productTitle: "Men Wallet 3", productPrice: 35, productRating: 4.1, productDescription: "Classic wallet", productimg: ["/images/men/wallets/3.jpg"] },
{ id: 22, category: "men", subcategory: "wallets", productTitle: "Men Wallet 4", productPrice: 55, productRating: 4.6, productDescription: "Premium leather", productimg: ["/images/men/wallets/4.jpg"] ,isOffer:true},
{ id: 23, category: "men", subcategory: "wallets", productTitle: "Men Wallet 5", productPrice: 45, productRating: 4.4, productDescription: "Everyday wallet", productimg: ["/images/men/wallets/5.jpg"] },
{ id: 24, category: "men", subcategory: "wallets", productTitle: "Men Wallet 6", productPrice: 60, productRating: 4.8, productDescription: "Luxury wallet", productimg: ["/images/men/wallets/6.jpg"] },

// MEN - Belts
{ id: 25, category: "men", subcategory: "belts", productTitle: "Men Belt 1", productPrice: 30, productRating: 4.2, productDescription: "Leather belt", productimg: ["/images/men/belts/1.jpg"] },
{ id: 26, category: "men", subcategory: "belts", productTitle: "Men Belt 2", productPrice: 35, productRating: 4.4, productDescription: "Classic belt", productimg: ["/images/men/belts/2.jpg"] },
{ id: 27, category: "men", subcategory: "belts", productTitle: "Men Belt 3", productPrice: 25, productRating: 4.0, productDescription: "Daily belt", productimg: ["/images/men/belts/3.jpg"] },
{ id: 28, category: "men", subcategory: "belts", productTitle: "Men Belt 4", productPrice: 45, productRating: 4.6, productDescription: "Premium belt", productimg: ["/images/men/belts/4.jpg"] },
{ id: 29, category: "men", subcategory: "belts", productTitle: "Men Belt 5", productPrice: 40, productRating: 4.5, productDescription: "Stylish belt", productimg: ["/images/men/belts/5.jpg"] },
{ id: 30, category: "men", subcategory: "belts", productTitle: "Men Belt 6", productPrice: 50, productRating: 4.7, productDescription: "Luxury belt", productimg: ["/images/men/belts/6.jpg"] },

/* ===================== WOMEN ===================== */
// WOMEN - Watches
{ id: 31, category: "women", subcategory: "watches", productTitle: "Women Watch 1", productPrice: 140, productRating: 4.7, productDescription: "Elegant watch", productimg: ["/images/women/watches/1.jpg"] },
{ id: 32, category: "women", subcategory: "watches", productTitle: "Women Watch 2", productPrice: 155, productRating: 4.8, productDescription: "Luxury watch", productimg: ["/images/women/watches/2.jpg"] },
{ id: 33, category: "women", subcategory: "watches", productTitle: "Women Watch 3", productPrice: 120, productRating: 4.4, productDescription: "Classic watch", productimg: ["/images/women/watches/3.jpg"] },
{ id: 34, category: "women", subcategory: "watches", productTitle: "Women Watch 4", productPrice: 165, productRating: 4.9, productDescription: "Premium watch", productimg: ["/images/women/watches/4.jpg"],isOffer:true },
{ id: 35, category: "women", subcategory: "watches", productTitle: "Women Watch 5", productPrice: 135, productRating: 4.6, productDescription: "Daily watch", productimg: ["/images/women/watches/5.jpg"] },
{ id: 36, category: "women", subcategory: "watches", productTitle: "Women Watch 6", productPrice: 180, productRating: 5.0, productDescription: "Luxury gold watch", productimg: ["/images/women/watches/6.jpg"] },

// WOMEN - Perfumes
{ id: 37, category: "women", subcategory: "perfumes", productTitle: "Women Perfume 1", productPrice: 100, productRating: 4.8, productDescription: "Floral scent", productimg: ["/images/women/perfumes/1.jpg"] },
{ id: 38, category: "women", subcategory: "perfumes", productTitle: "Women Perfume 2", productPrice: 110, productRating: 4.9, productDescription: "Luxury fragrance", productimg: ["/images/women/perfumes/2.jpg"] },
{ id: 39, category: "women", subcategory: "perfumes", productTitle: "Women Perfume 3", productPrice: 90, productRating: 4.6, productDescription: "Soft perfume", productimg: ["/images/women/perfumes/3.jpg"] },
{ id: 40, category: "women", subcategory: "perfumes", productTitle: "Women Perfume 4", productPrice: 120, productRating: 5.0, productDescription: "Premium perfume", productimg: ["/images/women/perfumes/4.jpg"] },
{ id: 41, category: "women", subcategory: "perfumes", productTitle: "Women Perfume 5", productPrice: 105, productRating: 4.7, productDescription: "Elegant scent", productimg: ["/images/women/perfumes/5.jpg"] },
{ id: 42, category: "women", subcategory: "perfumes", productTitle: "Women Perfume 6", productPrice: 115, productRating: 4.8, productDescription: "Romantic fragrance", productimg: ["/images/women/perfumes/6.jpg"] },

// WOMEN - Sunglasses
{ id: 43, category: "women", subcategory: "sunglasses", productTitle: "Women Sunglasses 1", productPrice: 70, productRating: 4.4, productDescription: "Stylish sunglasses", productimg: ["/images/women/sunglasses/1.jpg"] },
{ id: 44, category: "women", subcategory: "sunglasses", productTitle: "Women Sunglasses 2", productPrice: 80, productRating: 4.6, productDescription: "UV protection", productimg: ["/images/women/sunglasses/2.jpg"] },
{ id: 45, category: "women", subcategory: "sunglasses", productTitle: "Women Sunglasses 3", productPrice: 65, productRating: 4.3, productDescription: "Daily wear", productimg: ["/images/women/sunglasses/3.jpg"] },
{ id: 46, category: "women", subcategory: "sunglasses", productTitle: "Women Sunglasses 4", productPrice: 90, productRating: 4.8, productDescription: "Luxury shades", productimg: ["/images/women/sunglasses/4.jpg"] },
{ id: 47, category: "women", subcategory: "sunglasses", productTitle: "Women Sunglasses 5", productPrice: 75, productRating: 4.5, productDescription: "Classic style", productimg: ["/images/women/sunglasses/5.jpg"] },
{ id: 48, category: "women", subcategory: "sunglasses", productTitle: "Women Sunglasses 6", productPrice: 95, productRating: 4.9, productDescription: "Premium sunglasses", productimg: ["/images/women/sunglasses/6.jpg"] },

// WOMEN - Jewelry
{ id: 49, category: "women", subcategory: "jewelry", productTitle: "Women Jewelry 1", productPrice: 200, productRating: 4.9, productDescription: "Gold necklace", productimg: ["/images/women/jewelry/1.jpg"] },
{ id: 50, category: "women", subcategory: "jewelry", productTitle: "Women Jewelry 2", productPrice: 180, productRating: 4.8, productDescription: "Silver ring", productimg: ["/images/women/jewelry/2.jpg"] },
{ id: 51, category: "women", subcategory: "jewelry", productTitle: "Women Jewelry 3", productPrice: 150, productRating: 4.6, productDescription: "Elegant bracelet", productimg: ["/images/women/jewelry/3.jpg"] },
{ id: 52, category: "women", subcategory: "jewelry", productTitle: "Women Jewelry 4", productPrice: 220, productRating: 5.0, productDescription: "Luxury set", productimg: ["/images/women/jewelry/4.jpg"] },
{ id: 53, category: "women", subcategory: "jewelry", productTitle: "Women Jewelry 5", productPrice: 170, productRating: 4.7, productDescription: "Diamond earrings", productimg: ["/images/women/jewelry/5.jpg"] },
{ id: 54, category: "women", subcategory: "jewelry", productTitle: "Women Jewelry 6", productPrice: 190, productRating: 4.9, productDescription: "Premium jewelry", productimg: ["/images/women/jewelry/6.jpg"] },

// WOMEN - Bags
{ id: 55, category: "women", subcategory: "bags", productTitle: "Women Bag 1", productPrice: 160, productRating: 4.6, productDescription: "Leather bag", productimg: ["/images/women/bags/1.jpg"] },
{ id: 56, category: "women", subcategory: "bags", productTitle: "Women Bag 2", productPrice: 180, productRating: 4.8, productDescription: "Luxury handbag", productimg: ["/images/women/bags/2.jpg"] },
{ id: 57, category: "women", subcategory: "bags", productTitle: "Women Bag 3", productPrice: 140, productRating: 4.4, productDescription: "Daily bag", productimg: ["/images/women/bags/3.jpg"] },
{ id: 58, category: "women", subcategory: "bags", productTitle: "Women Bag 4", productPrice: 200, productRating: 4.9, productDescription: "Premium bag", productimg: ["/images/women/bags/4.jpg"] },
{ id: 59, category: "women", subcategory: "bags", productTitle: "Women Bag 5", productPrice: 170, productRating: 4.7, productDescription: "Stylish bag", productimg: ["/images/women/bags/5.jpg"] },
{ id: 60, category: "women", subcategory: "bags", productTitle: "Women Bag 6", productPrice: 190, productRating: 4.8, productDescription: "Luxury bag", productimg: ["/images/women/bags/6.jpg"] },
];

export default products;
