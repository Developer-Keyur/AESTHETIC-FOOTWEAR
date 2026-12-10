import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a footwear product name'],
    trim: true,
  },
  category: {
    type: String,
    required: [true, 'Please select a category'],
    enum: ['Sneakers', 'Running', 'Sports', 'Casual', 'Formal', "Men's", "Women's", 'Kids'],
  },
  description: {
    type: String,
    required: [true, 'Please add a product description'],
  },
  price: {
    type: Number,
    required: [true, 'Please add a price in ₹ INR'],
    min: 0,
  },
  originalPrice: {
    type: Number,
    default: 0,
  },
  discount: {
    type: Number,
    default: 0,
  },
  sizes: {
    type: [String],
    default: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'],
  },
  stock: {
    type: Number,
    required: [true, 'Please specify available stock'],
    default: 20,
    min: 0,
  },
  // STRICT RULE: EXACTLY ONE MAIN IMAGE
  image: {
    type: String,
    required: [true, 'Please provide one main shoe image'],
  },
  featured: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true,
});

const Product = mongoose.model('Product', productSchema);
export default Product;
