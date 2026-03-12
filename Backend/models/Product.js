const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    category_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category'
    },
    product_name: { type: String, required: true, trim: true },
    sku: { type: String, trim: true, unique: true, sparse: true },
    barcode: { type: String, trim: true, unique: true, sparse: true },
    description: { type: String },
    cost_price: { type: Number, default: 0 },
    selling_price: { type: Number, default: 0 },
    stock_quantity: { type: Number, default: 0 },
    minimum_stock: { type: Number, default: 0 },
    unit: { type: String }
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
  }
);

module.exports = mongoose.model('Product', productSchema);
