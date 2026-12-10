import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';

dotenv.config();

const sampleProducts = [
  {
    name: 'DK Air Velocity Pro',
    category: 'Running',
    description: 'Engineered for ultimate marathon performance with reactive Zoom-cushioning, ultra-breathable mesh knit, and durable carbon traction plate.',
    price: 3499,
    originalPrice: 4999,
    discount: 30,
    sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'],
    stock: 28,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80',
    featured: true,
  },
  {
    name: 'DK Retro Street 90s',
    category: 'Sneakers',
    description: 'Iconic heritage street style featuring premium leather overlays, padded collar for ankle comfort, and vintage rubber cupsole.',
    price: 2799,
    originalPrice: 3999,
    discount: 30,
    sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
    stock: 18,
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&auto=format&fit=crop&q=80',
    featured: true,
  },
  {
    name: 'DK Pure Boost Trainer',
    category: 'Sports',
    description: 'High-intensity athletic training shoe equipped with responsive energy-return midsole and multi-directional grip for turf and gym courts.',
    price: 2999,
    originalPrice: 4299,
    discount: 30,
    sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'],
    stock: 35,
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&auto=format&fit=crop&q=80',
    featured: true,
  },
  {
    name: 'DK Royal Oxford Classic',
    category: 'Formal',
    description: 'Handcrafted genuine leather dress shoe with sleek burnished cap toe, cushioned memory-foam insole, and polished artisan finish.',
    price: 3999,
    originalPrice: 5999,
    discount: 33,
    sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'],
    stock: 14,
    image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=800&auto=format&fit=crop&q=80',
    featured: true,
  },
  {
    name: 'DK Minimalist White High',
    category: 'Sneakers',
    description: 'Timeless crisp monochrome silhouette with supple leather construction, reinforced stitching, and all-day shock absorbent sole.',
    price: 2499,
    originalPrice: 3299,
    discount: 24,
    sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'],
    stock: 22,
    image: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=800&auto=format&fit=crop&q=80',
    featured: true,
  },
  {
    name: 'DK Cloud Step Runner',
    category: 'Running',
    description: 'Featherlight daily trainer designed with high-stack foam midsole, ergonomic heel bevel, and engineered mesh for effortless miles.',
    price: 2199,
    originalPrice: 2999,
    discount: 27,
    sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'],
    stock: 40,
    image: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=800&auto=format&fit=crop&q=80',
    featured: false,
  },
  {
    name: 'DK Urban Canvas Slip-On',
    category: 'Casual',
    description: 'Easy-wear casual slip-on with heavy-duty canvas upper, vulcanized waffle rubber sole, and elastic side accents.',
    price: 1499,
    originalPrice: 1999,
    discount: 25,
    sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'],
    stock: 50,
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&auto=format&fit=crop&q=80',
    featured: false,
  },
  {
    name: 'DK Pastel Aura Flow',
    category: "Women's",
    description: 'Stylish lightweight active lifestyle sneaker with soft pastel color tones, arch-support footbed, and flexible groove outsole.',
    price: 2699,
    originalPrice: 3699,
    discount: 27,
    sizes: ['UK 4', 'UK 5', 'UK 6', 'UK 7', 'UK 8'],
    stock: 26,
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&auto=format&fit=crop&q=80',
    featured: true,
  },
  {
    name: 'DK Flex Junior Racer',
    category: 'Kids',
    description: 'Durable kids footwear built with reinforced toe bumper, non-marking rubber grip, and breathable lightweight fabric.',
    price: 1299,
    originalPrice: 1799,
    discount: 28,
    sizes: ['UK 1', 'UK 2', 'UK 3', 'UK 4', 'UK 5'],
    stock: 30,
    image: 'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=800&auto=format&fit=crop&q=80',
    featured: false,
  },
  {
    name: 'DK Monarch Leather Loafer',
    category: 'Casual',
    description: 'Sophisticated penny loafer handcrafted in full grain leather with hand-sewn moccasin construction and flexible rubber pod sole.',
    price: 3299,
    originalPrice: 4599,
    discount: 28,
    sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'],
    stock: 15,
    image: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=800&auto=format&fit=crop&q=80',
    featured: false,
  },
  {
    name: 'DK Heritage All-Star Low',
    category: "Men's",
    description: 'Classic low-profile lace-up sneaker constructed with durable canvas, brass eyelets, and signature vulcanized traction sole.',
    price: 1899,
    originalPrice: 2499,
    discount: 24,
    sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'],
    stock: 32,
    image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800&auto=format&fit=crop&q=80',
    featured: false,
  },
  {
    name: 'DK Aero Court Basketball Shoe',
    category: 'Sports',
    description: 'High-top court weapon with dynamic ankle support strap, impact-absorbing air cushion heel, and herringbone grip pattern.',
    price: 3699,
    originalPrice: 5299,
    discount: 30,
    sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'],
    stock: 20,
    image: 'https://images.unsplash.com/photo-1512374382149-233c42b6a83b?w=800&auto=format&fit=crop&q=80',
    featured: false,
  }
];

const seedData = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/DK_KICKS';
    await mongoose.connect(mongoUri);
    console.log('[Seed] Connected to MongoDB');

    // Drop old indexes or collections to avoid legacy schema conflicts
    try {
      await mongoose.connection.db.collection('users').drop();
      await mongoose.connection.db.collection('products').drop();
      await mongoose.connection.db.collection('orders').drop();
    } catch (e) {
      console.log('[Seed] Notice: Cleaned or creating fresh collections');
    }

    // Create Admin User
    const adminUser = await User.create({
      name: 'DK Admin',
      email: 'admin@dkkicks.com',
      password: 'admin123',
      role: 'admin',
    });

    // Create Sample Customer User
    const sampleUser = await User.create({
      name: 'Rahul Sharma',
      email: 'user@dkkicks.com',
      password: 'user123',
      role: 'user',
    });

    console.log('[Seed] Users created: Admin (admin@dkkicks.com / admin123) & User (user@dkkicks.com / user123)');

    // Create Products
    const createdProducts = await Product.insertMany(sampleProducts);
    console.log(`[Seed] ${createdProducts.length} Footwear products created.`);

    // Create Sample Orders for realistic Dashboard metrics
    await Order.create([
      {
        user: sampleUser._id,
        products: [
          {
            product: createdProducts[0]._id,
            name: createdProducts[0].name,
            image: createdProducts[0].image,
            size: 'UK 9',
            quantity: 1,
            price: createdProducts[0].price,
          },
          {
            product: createdProducts[1]._id,
            name: createdProducts[1].name,
            image: createdProducts[1].image,
            size: 'UK 8',
            quantity: 1,
            price: createdProducts[1].price,
          }
        ],
        totalAmount: createdProducts[0].price + createdProducts[1].price,
        address: {
          fullName: 'Rahul Sharma',
          email: 'user@dkkicks.com',
          phone: '+91 9876543210',
          street: '104, MG Road, Indiranagar',
          city: 'Bengaluru',
          state: 'Karnataka',
          pincode: '560038',
        },
        paymentMethod: 'Cash on Delivery',
        status: 'Delivered',
        orderDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      },
      {
        user: sampleUser._id,
        products: [
          {
            product: createdProducts[3]._id,
            name: createdProducts[3].name,
            image: createdProducts[3].image,
            size: 'UK 10',
            quantity: 1,
            price: createdProducts[3].price,
          }
        ],
        totalAmount: createdProducts[3].price,
        address: {
          fullName: 'Rahul Sharma',
          email: 'user@dkkicks.com',
          phone: '+91 9876543210',
          street: '104, MG Road, Indiranagar',
          city: 'Bengaluru',
          state: 'Karnataka',
          pincode: '560038',
        },
        paymentMethod: 'UPI',
        status: 'Shipped',
        orderDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      },
      {
        user: sampleUser._id,
        products: [
          {
            product: createdProducts[7]._id,
            name: createdProducts[7].name,
            image: createdProducts[7].image,
            size: 'UK 6',
            quantity: 1,
            price: createdProducts[7].price,
          }
        ],
        totalAmount: createdProducts[7].price,
        address: {
          fullName: 'Priya Verma',
          email: 'priya@example.com',
          phone: '+91 9123456789',
          street: '42, Bandra West, Linking Road',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400050',
        },
        paymentMethod: 'Cash on Delivery',
        status: 'Pending',
        orderDate: new Date(),
      }
    ]);

    console.log('[Seed] Sample orders seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error(`[Seed Error]: ${error.message}`);
    process.exit(1);
  }
};

seedData();
