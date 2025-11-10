const mongoose = require('mongoose');

const DonationSchema = new mongoose.Schema({
  donor: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  items: [
    {
      category: { type: String, required: true }, // e.g., 'clothes', 'food', 'hygiene'
      description: { type: String, required: true },
      quantity: { type: String, default: '1' }, // e.g., '1 bag', '5 cans'
      // Add photo URL if needed
    },
  ],
  status: {
    type: String,
    enum: ['listed', 'pending_acceptance', 'scheduled', 'completed', 'cancelled'],
    default: 'listed',
  },
  assignedOrganization: { // Org that accepted
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Reference User model assuming Org is a User role
    required: false,
  },
  // Add scheduling fields later
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Donation', DonationSchema);