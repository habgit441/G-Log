import dbConnect from "@/lib/db/connect";
import Product from "@/lib/models/Product";
import { Product as ProductType, ProductFilter } from "@/types";

export const productService = {
  async getAllProducts(
    filter: ProductFilter = {},
    page: number = 1,
    limit: number = 12
  ) {
    await dbConnect();

    const query: any = {};

    if (filter.search) {
      query.$or = [
        { name: { $regex: filter.search, $options: "i" } },
        { description: { $regex: filter.search, $options: "i" } },
        { brand: { $regex: filter.search, $options: "i" } },
      ];
    }

    if (filter.category) {
      query.category = filter.category;
    }

    if (filter.minPrice || filter.maxPrice) {
      query.price = {};
      if (filter.minPrice) query.price.$gte = filter.minPrice;
      if (filter.maxPrice) query.price.$lte = filter.maxPrice;
    }

    let sortOption: any = { createdAt: -1 };
    if (filter.sort === "price-asc") sortOption = { price: 1 };
    if (filter.sort === "price-desc") sortOption = { price: -1 };
    if (filter.sort === "rating") sortOption = { rating: -1 };

    const skip = (page - 1) * limit;

    const products = await Product.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(limit);

    const total = await Product.countDocuments(query);

    return {
      products: products.map((p) => ({
        _id: p._id.toString(),
        name: p.name,
        description: p.description,
        price: p.price,
        images: p.images,
        category: p.category,
        brand: p.brand,
        specifications: p.specifications,
        stock: p.stock,
        rating: p.rating,
        reviews: p.reviews,
        createdAt: p.createdAt,
        updatedAt: p.updatedAt,
      })),
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    };
  },

  async getProductById(id: string): Promise<ProductType> {
    await dbConnect();

    const product = await Product.findById(id);
    if (!product) {
      throw new Error("Product not found");
    }

    return {
      _id: product._id.toString(),
      name: product.name,
      description: product.description,
      price: product.price,
      images: product.images,
      category: product.category,
      brand: product.brand,
      specifications: product.specifications,
      stock: product.stock,
      rating: product.rating,
      reviews: product.reviews,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
    };
  },

  async createProduct(productData: any): Promise<ProductType> {
    await dbConnect();

    const product = await Product.create(productData);

    return {
      _id: product._id.toString(),
      name: product.name,
      description: product.description,
      price: product.price,
      images: product.images,
      category: product.category,
      brand: product.brand,
      specifications: product.specifications,
      stock: product.stock,
      rating: product.rating,
      reviews: product.reviews,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
    };
  },

  async updateProduct(id: string, updates: any): Promise<ProductType> {
    await dbConnect();

    const product = await Product.findByIdAndUpdate(id, updates, {
      new: true,
    });
    if (!product) {
      throw new Error("Product not found");
    }

    return {
      _id: product._id.toString(),
      name: product.name,
      description: product.description,
      price: product.price,
      images: product.images,
      category: product.category,
      brand: product.brand,
      specifications: product.specifications,
      stock: product.stock,
      rating: product.rating,
      reviews: product.reviews,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
    };
  },

  async deleteProduct(id: string): Promise<void> {
    await dbConnect();

    const product = await Product.findByIdAndDelete(id);
    if (!product) {
      throw new Error("Product not found");
    }
  },

  async getCategories(): Promise<string[]> {
    await dbConnect();

    const categories = await Product.distinct("category");
    return categories;
  },

  async getProductsByCategory(category: string): Promise<ProductType[]> {
    await dbConnect();

    const products = await Product.find({ category });

    return products.map((p) => ({
      _id: p._id.toString(),
      name: p.name,
      description: p.description,
      price: p.price,
      images: p.images,
      category: p.category,
      brand: p.brand,
      specifications: p.specifications,
      stock: p.stock,
      rating: p.rating,
      reviews: p.reviews,
      createdAt: p.createdAt,
      updatedAt: p.updatedAt,
    }));
  },

  async addReview(
    productId: string,
    userId: string,
    userName: string,
    rating: number,
    comment: string
  ): Promise<ProductType> {
    await dbConnect();

    const product = await Product.findByIdAndUpdate(
      productId,
      {
        $push: {
          reviews: {
            userId,
            userName,
            rating,
            comment,
            createdAt: new Date(),
          },
        },
      },
      { new: true }
    );

    if (!product) {
      throw new Error("Product not found");
    }

    return {
      _id: product._id.toString(),
      name: product.name,
      description: product.description,
      price: product.price,
      images: product.images,
      category: product.category,
      brand: product.brand,
      specifications: product.specifications,
      stock: product.stock,
      rating: product.rating,
      reviews: product.reviews,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
    };
  },
};
