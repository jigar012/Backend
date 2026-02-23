import Product from "../models/Product.js";

export async function getProducts(req, res, next) {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json({ count: products.length, products });
  } catch (err) {
    next(err);
  }
}

export async function seedProducts(req, res, next) {
  try {
    await Product.deleteMany();

    const sample = await Product.insertMany([
      { title: "Vitamin C", price: 299, inStock: true },
      { title: "Protein Powder", price: 1299, inStock: true },
      { title: "Omega 3", price: 499, inStock: false },
    ]);

    res.status(201).json({ message: "Seeded ✅", products: sample });
  } catch (err) {
    next(err);
  }
}