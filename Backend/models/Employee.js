const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema(
  {
    department_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Department'
    },
    employee_code: { type: String, required: true, unique: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, lowercase: true, trim: true },
    phone: { type: String },
    address: { type: String },
    position: { type: String },
    salary: { type: Number, default: 0 },
    join_date: { type: Date, default: Date.now },
    status: { type: String, default: 'active' }
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
  }
);

module.exports = mongoose.model('Employee', employeeSchema);
