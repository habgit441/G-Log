import dbConnect from "@/lib/db/connect";
import Product from "@/lib/models/Product";
import User from "@/lib/models/User";
import { hashPassword } from "@/lib/utils/crypto";

async function seedDatabase() {
  await dbConnect();

  // Clear existing data
  await Product.deleteMany({});
  await User.deleteMany({});

  // Create admin user
  const adminPassword = await hashPassword("admin123");
  const admin = await User.create({
    name: "Admin User",
    email: "admin@glog.com",
    password: adminPassword,
    role: "admin",
  });

  console.log("Admin created:", admin._id);

  // Sample products
  const products = [
    {
      name: "Ferrari F8 Tributo",
      description:
        "A stunning Italian supercar with a powerful 3.9L turbocharged V8 engine. 0-60 mph in just 2.9 seconds.",
      price: 350000000,
      category: "sports-car",
      brand: "Ferrari",
      images: [
        "https://images.unsplash.com/photo-1553882900-f2b06423ff61?w=800",
      ],
      specifications: {
        engine: "3.9L V8 Turbo",
        power: "710 hp",
        topspeed: "211 mph",
        acceleration: "0-60 mph: 2.9s",
      },
      stock: 5,
      rating: 5,
    },
    {
      name: "Lamborghini Aventador",
      description:
        "An iconic supercar with aggressive styling and extreme performance. Mid-engine layout with 6.5L V12.",
      price: 400000000,
      category: "sports-car",
      brand: "Lamborghini",
      images: [
        "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=800",
      ],
      specifications: {
        engine: "6.5L V12",
        power: "740 hp",
        topspeed: "217 mph",
        acceleration: "0-60 mph: 2.9s",
      },
      stock: 3,
      rating: 5,
    },
    {
      name: "Porsche 911 Turbo",
      description:
        "A legendary sports car combining performance, comfort, and design. Twin-turbo flat-six engine.",
      price: 250000000,
      category: "luxury-sports",
      brand: "Porsche",
      images: [
        "https://images.unsplash.com/photo-1550355291-bbee04a248f0?w=800",
      ],
      specifications: {
        engine: "3.8L H6 Twin-Turbo",
        power: "580 hp",
        topspeed: "198 mph",
        acceleration: "0-60 mph: 2.8s",
      },
      stock: 8,
      rating: 4.8,
    },
    {
      name: "Mercedes-AMG GT",
      description:
        "A high-performance grand tourer with luxury appointments. 4.0L V8 biturbo engine.",
      price: 280000000,
      category: "luxury-sports",
      brand: "Mercedes-Benz",
      images: [
        "https://images.unsplash.com/photo-1597456212624-753490dbf06d?w=800",
      ],
      specifications: {
        engine: "4.0L V8 Biturbo",
        power: "630 hp",
        topspeed: "198 mph",
        acceleration: "0-60 mph: 3.5s",
      },
      stock: 6,
      rating: 4.7,
    },
    {
      name: "Bugatti Chiron",
      description:
        "The ultimate hyperca with 1,500 horsepower and a top speed of 261 mph. 8.0L W16 quad-turbo.",
      price: 2500000000,
      category: "hypercars",
      brand: "Bugatti",
      images: [
        "https://images.unsplash.com/photo-1560958089-b8a46cf1fdb6?w=800",
      ],
      specifications: {
        engine: "8.0L W16 Quad-Turbo",
        power: "1500 hp",
        topspeed: "261 mph",
        acceleration: "0-60 mph: 2.5s",
      },
      stock: 1,
      rating: 5,
    },
    {
      name: "Rolls-Royce Phantom",
      description:
        "The ultimate expression of luxury and craftsmanship. Ultra-smooth V12 engine with whisper-quiet performance.",
      price: 800000000,
      category: "luxury-sedan",
      brand: "Rolls-Royce",
      images: [
        "https://images.unsplash.com/photo-1609312407225-f50b0e9de3aa?w=800",
      ],
      specifications: {
        engine: "6.75L V12",
        power: "563 hp",
        topspeed: "150 mph",
        acceleration: "0-60 mph: 5.1s",
      },
      stock: 2,
      rating: 4.9,
    },
    {
      name: "Tesla Model S Plaid",
      description:
        "The fastest production car ever made. 0-60 mph in 1.99 seconds with tri-motor setup.",
      price: 150000000,
      category: "electric",
      brand: "Tesla",
      images: [
        "https://images.unsplash.com/photo-1552620554-5fefe8c9ef14?w=800",
      ],
      specifications: {
        engine: "Tri-Motor Electric",
        power: "1020 hp",
        topspeed: "200 mph",
        acceleration: "0-60 mph: 1.99s",
      },
      stock: 10,
      rating: 4.8,
    },
    {
      name: "BMW M8 Competition",
      description:
        "A luxury performance coupe with dramatic styling and 625 horsepower twin-turbo V8.",
      price: 200000000,
      category: "luxury-sports",
      brand: "BMW",
      images: [
        "https://images.unsplash.com/photo-1569282437914-7d16f3158c2d?w=800",
      ],
      specifications: {
        engine: "4.4L V8 Twin-Turbo",
        power: "625 hp",
        topspeed: "190 mph",
        acceleration: "0-60 mph: 3.2s",
      },
      stock: 7,
      rating: 4.6,
    },
  ];

  const createdProducts = await Product.insertMany(products);
  console.log(`${createdProducts.length} products seeded`);

  console.log("Database seeded successfully!");
}

seedDatabase().catch(console.error);
