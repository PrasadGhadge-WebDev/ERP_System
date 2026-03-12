const mongoose = require('mongoose');

const companySchema = new mongoose.Schema(
  {
    company_name: { type: String, required: true, trim: true },
    email: { type: String, lowercase: true, trim: true },
    phone: { type: String, trim: true },
    address: { type: String, trim: true },
    website: { type: String, trim: true },
    tax_number: { type: String, trim: true },
    logo: { type: String },
    status: { type: String, default: 'active' }
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
  }
);

module.exports = mongoose.model('Company', companySchema);
