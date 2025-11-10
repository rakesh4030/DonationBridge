const User = require('../models/User'); // Assuming organizations are Users with role 'organization'

// @desc    Get all verified organizations
// @route   GET /api/organizations
// @access  Public (or Private if only logged-in users can see)
const getVerifiedOrganizations = async (req, res) => {
  try {
    // Find users with role 'organization' and who are verified
    // Adjust filter based on how verification is stored (e.g., in organizationDetails)
    const organizations = await User.find({
        role: 'organization',
        'organizationDetails.isVerified': true // Simplified verification check
      }).select('-password'); // Exclude password

    res.json(organizations);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error fetching organizations' });
  }
};

// --- Add functions for organization details, updating needs, verification flow (admin) ---

module.exports = { getVerifiedOrganizations };