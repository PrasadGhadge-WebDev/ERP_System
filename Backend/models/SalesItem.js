const mongoose = require('mongoose');

const salesItemSchema = new mongoose.Schema(
  {
    sales_order_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'SalesOrder',
      required: true
    },
    product_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    quantity: { type: Number, default: 1 },
    price: { type: Number, default: 0 },
    discount: { type: Number, default: 0 },
    total_price: { type: Number, default: 0 }
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
  }
);

module.exports = mongoose.model('SalesItem', salesItemSchema);
