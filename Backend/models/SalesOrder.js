const mongoose = require('mongoose');

const salesOrderSchema = new mongoose.Schema(
  {
    customer_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Customer',
      required: true
    },
    order_number: { type: String, required: true, unique: true },
    order_date: { type: Date, default: Date.now },
    total_amount: { type: Number, default: 0 },
    discount: { type: Number, default: 0 },
    tax_amount: { type: Number, default: 0 },
    status: { type: String, default: 'pending' },
    notes: { type: String }
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
  }
);

module.exports = mongoose.model('SalesOrder', salesOrderSchema);
