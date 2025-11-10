const express = require('express');
const { getVerifiedOrganizations } = require('../controllers/organizationController');
// const { protect, authorize } = require('../middleware/authMiddleware'); // Add protect if needed
const router = express.Router();

router.route('/')
    .get(getVerifiedOrganizations); // Public or protect based on requirements

// Add routes for specific org details, applications, etc.

module.exports = router;