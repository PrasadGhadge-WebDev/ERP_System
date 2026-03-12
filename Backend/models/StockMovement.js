const mongoose = require('mongoose');

const stockMovementSchema = new mongoose.Schema(
  {
    product_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    warehouse_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Warehouse'
    },
    movement_type: { type: String, required: true },
    quantity: { type: Number, required: true },
    reference_type: { type: String },
    reference_id: { type: mongoose.Schema.Types.Mixed },
    notes: { type: String }
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: false }
  }
);

module.exports = mongoose.model('StockMovement', stockMovementSchema);
