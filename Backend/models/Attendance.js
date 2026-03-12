const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema(
  {
    employee_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Employee',
      required: true
    },
    attendance_date: { type: Date, required: true },
    check_in_time: { type: Date },
    check_out_time: { type: Date },
    status: { type: String, default: 'present' },
    notes: { type: String }
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
  }
);

module.exports = mongoose.model('Attendance', attendanceSchema);
