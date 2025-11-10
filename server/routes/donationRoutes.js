const express = require('express');
const { createDonation, getMyDonations, getAvailableDonations } = require('../controllers/donationController');
const { protect, authorize } = require('../middleware/authMiddleware');
const router = express.Router();

// Donor routes
router.route('/')
    .post(protect, authorize('donor'), createDonation); // Only donors can create

router.route('/my')
    .get(protect, authorize('donor'), getMyDonations); // Only donors see their donations

// Organization routes
router.route('/available')
    .get(protect, authorize('organization'), getAvailableDonations); // Only orgs see available donations

// Add routes for updating, deleting, assigning donations later

module.exports = router;