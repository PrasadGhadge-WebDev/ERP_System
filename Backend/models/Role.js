const mongoose = require('mongoose');

const roleSchema = new mongoose.Schema(
  {
    role_name: { type: String, required: true, trim: true },
    description: { type: String, default: '' }
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
  }
);

module.exports = mongoose.model('Role', roleSchema);
