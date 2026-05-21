export type Product = {
  id: string;
  name: string;
  slug: string;
  category: string;
  categorySlug: string;
  subcategory?: string;
  image: string;
  description: string;
  isBestseller?: boolean;
};

export const products: Product[] = [
  // BISCUITS - Cream
  { id: "b-1", name: "Cream Chocolate", slug: "cream-chocolate", category: "Biscuits", categorySlug: "biscuits", subcategory: "Cream", image: "https://www.aakritisnacks.com/uploads/biscuits/cream-chocolate.jpg", description: "Rich chocolate cream sandwiched between crispy biscuits.", isBestseller: true },
  { id: "b-2", name: "Cream Orange", slug: "cream-orange", category: "Biscuits", categorySlug: "biscuits", subcategory: "Cream", image: "https://www.aakritisnacks.com/uploads/biscuits/cream-orange.jpg", description: "Zesty orange cream biscuits for a tangy sweet treat." },
  { id: "b-3", name: "Cream Elaichi", slug: "cream-elaichi", category: "Biscuits", categorySlug: "biscuits", subcategory: "Cream", image: "https://www.aakritisnacks.com/uploads/biscuits/cream-elaichi.jpg", description: "Traditional cardamom flavored cream biscuits." },
  { id: "b-4", name: "Cream Strawberry", slug: "cream-strawberry", category: "Biscuits", categorySlug: "biscuits", subcategory: "Cream", image: "https://www.aakritisnacks.com/uploads/biscuits/cream-strawberry.jpg", description: "Sweet strawberry cream biscuits." },
  { id: "b-5", name: "Cream Pineapple", slug: "cream-pineapple", category: "Biscuits", categorySlug: "biscuits", subcategory: "Cream", image: "https://www.aakritisnacks.com/uploads/biscuits/cream-pineapple.jpg", description: "Tropical pineapple flavored cream biscuits." },
  { id: "b-6", name: "Cream Mango", slug: "cream-mango", category: "Biscuits", categorySlug: "biscuits", subcategory: "Cream", image: "https://www.aakritisnacks.com/uploads/biscuits/cream-mango.jpg", description: "Delicious mango flavored cream biscuits." },
  { id: "b-7", name: "Cream Milk", slug: "cream-milk", category: "Biscuits", categorySlug: "biscuits", subcategory: "Cream", image: "https://www.aakritisnacks.com/uploads/biscuits/cream-milk.jpg", description: "Classic milk cream biscuits." },
  { id: "b-8", name: "Cream Strawberry Puff", slug: "cream-strawberry-puff", category: "Biscuits", categorySlug: "biscuits", subcategory: "Cream", image: "https://www.aakritisnacks.com/uploads/biscuits/strawberry-puff.jpg", description: "Light and airy strawberry puff cream biscuits." },
  { id: "b-9", name: "Cream Lemon Puff", slug: "cream-lemon-puff", category: "Biscuits", categorySlug: "biscuits", subcategory: "Cream", image: "https://www.aakritisnacks.com/uploads/biscuits/lemon-puff.jpg", description: "Tangy lemon puff cream biscuits." },
  { id: "b-10", name: "Cream Choco Puff", slug: "cream-choco-puff", category: "Biscuits", categorySlug: "biscuits", subcategory: "Cream", image: "https://www.aakritisnacks.com/uploads/biscuits/choco-puff.jpg", description: "Chocolate puff cream biscuits." },
  { id: "b-11", name: "Black Hitz Vanilla", slug: "black-hitz-vanilla", category: "Biscuits", categorySlug: "biscuits", subcategory: "Cream", image: "https://www.aakritisnacks.com/uploads/biscuits/black-hitz-vanilla.jpg", description: "Dark cocoa biscuits with smooth vanilla cream." },
  // BISCUITS - Butter
  { id: "b-12", name: "Butter Boss", slug: "butter-boss", category: "Biscuits", categorySlug: "biscuits", subcategory: "Butter", image: "https://www.aakritisnacks.com/uploads/biscuits/46.jpg", description: "Premium butter biscuits that melt in your mouth." },
  { id: "b-13", name: "Butter Maakhan Blue", slug: "butter-maakhan-blue", category: "Biscuits", categorySlug: "biscuits", subcategory: "Butter", image: "https://www.aakritisnacks.com/uploads/biscuits/41.jpg", description: "Classic butter biscuits." },
  { id: "b-14", name: "Butter Hit", slug: "butter-hit", category: "Biscuits", categorySlug: "biscuits", subcategory: "Butter", image: "https://www.aakritisnacks.com/uploads/biscuits/butter-hit.jpg", description: "Delicious buttery treats." },
  // BISCUITS - Semi Salty
  { id: "b-15", name: "Dhamaal", slug: "dhamaal", category: "Biscuits", categorySlug: "biscuits", subcategory: "Semi Salty", image: "https://www.aakritisnacks.com/uploads/biscuits/22.jpg", description: "Crunchy semi-salty biscuits." },
  { id: "b-16", name: "Firki", slug: "firki", category: "Biscuits", categorySlug: "biscuits", subcategory: "Semi Salty", image: "https://www.aakritisnacks.com/uploads/biscuits/21.jpg", description: "Perfect sweet and salty balance." },
  { id: "b-17", name: "Jeera Hit", slug: "jeera-hit", category: "Biscuits", categorySlug: "biscuits", subcategory: "Semi Salty", image: "https://www.aakritisnacks.com/uploads/biscuits/jeera-hit.jpg", description: "Cumin flavored savory biscuits.", isBestseller: true },
  // BISCUITS - Semi Sweet
  { id: "b-18", name: "Marie Best", slug: "marie-best", category: "Biscuits", categorySlug: "biscuits", subcategory: "Semi Sweet", image: "https://www.aakritisnacks.com/uploads/biscuits/28.jpg", description: "Light and crisp Marie biscuits, perfect with tea.", isBestseller: true },
  { id: "b-19", name: "Milk Marie", slug: "milk-marie", category: "Biscuits", categorySlug: "biscuits", subcategory: "Semi Sweet", image: "https://www.aakritisnacks.com/uploads/biscuits/27.jpg", description: "Milk enriched Marie biscuits." },
  // BISCUITS - Glucose
  { id: "b-20", name: "Amal G", slug: "amal-g", category: "Biscuits", categorySlug: "biscuits", subcategory: "Glucose", image: "https://www.aakritisnacks.com/uploads/biscuits/amal-g.jpg", description: "Energy-packed glucose biscuits.", isBestseller: true },
  // CAKES
  { id: "c-1", name: "Cake Hitz Chocolate", slug: "cake-hitz-chocolate", category: "Cakes & Cream Rolls", categorySlug: "cakes", subcategory: "Cup Cake", image: "https://www.aakritisnacks.com/uploads/cakes/1.jpg", description: "Soft and fluffy chocolate cupcake.", isBestseller: true },
  { id: "c-2", name: "Cake Hitz Vanilla", slug: "cake-hitz-vanilla", category: "Cakes & Cream Rolls", categorySlug: "cakes", subcategory: "Cup Cake", image: "https://www.aakritisnacks.com/uploads/cakes/2.jpg", description: "Classic vanilla cupcake." },
  { id: "c-3", name: "Twinzoo Chocolate", slug: "twinzoo-chocolate", category: "Cakes & Cream Rolls", categorySlug: "cakes", subcategory: "Cream Roll", image: "https://www.aakritisnacks.com/uploads/cakes/14.jpg", description: "Cream filled chocolate roll." },
  // WAFERS
  { id: "w-1", name: "Crunchy Wafer Chocolate", slug: "crunchy-wafer-chocolate", category: "Wafers", categorySlug: "wafers", image: "https://www.aakritisnacks.com/uploads/wafers/crunchy-wafer.jpg", description: "Crispy wafer with rich chocolate layering.", isBestseller: true },
  { id: "w-2", name: "Crunchy Waffer Mango", slug: "crunchy-waffer-mango", category: "Wafers", categorySlug: "wafers", image: "https://www.aakritisnacks.com/uploads/wafers/mango-crunchy-waffer.jpg", description: "Mango flavored crispy wafers." },
  // NAMKEEN
  { id: "n-1", name: "Aloo Bhujia", slug: "aloo-bhujia", category: "Namkeen", categorySlug: "namkeen", image: "https://www.aakritisnacks.com/images/product/namkeen/1.png", description: "Spicy potato noodle snacks.", isBestseller: true },
  { id: "n-2", name: "Navratan Mixture", slug: "navratan-mixture", category: "Namkeen", categorySlug: "namkeen", image: "https://www.aakritisnacks.com/images/product/namkeen/3.png", description: "A classic mix of lentils, peanuts, and spices." },
  // RUSK
  { id: "r-1", name: "Amal Elaichi Rusk", slug: "amal-elaichi-rusk", category: "Rusk", categorySlug: "rusk", image: "https://www.aakritisnacks.com/images/product/rusk/2.png", description: "Cardamom flavored crispy rusk.", isBestseller: true },
  { id: "r-2", name: "Premium Rusk", slug: "premium-rusk", category: "Rusk", categorySlug: "rusk", image: "https://www.aakritisnacks.com/images/product/rusk/1.png", description: "Classic crispy twice-baked toast." }
];
