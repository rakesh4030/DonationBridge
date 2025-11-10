const Donation = require('../models/Donation');

// @desc    Create a new donation
// @route   POST /api/donations
// @access  Private (Donor)
const createDonation = async (req, res) => {
  const { items } = req.body; // Expect items: [{ category, description, quantity }]

  if (!items || items.length === 0) {
    return res.status(400).json({ message: 'Donation items cannot be empty' });
  }

  try {
    const donation = new Donation({
      donor: req.user._id, // Comes from authMiddleware
      items,
      status: 'listed',
    });

    const createdDonation = await donation.save();
    res.status(201).json(createdDonation);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error creating donation' });
  }
};

// @desc    Get donations made by the logged-in donor
// @route   GET /api/donations/my
// @access  Private (Donor)
const getMyDonations = async (req, res) => {
  try {
    const donations = await Donation.find({ donor: req.user._id }).populate('assignedOrganization', 'organizationDetails.organizationName name'); // Populate org name if assigned
    res.json(donations);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error fetching donations' });
  }
};

// @desc    Get donations available for organizations (simplified - show all 'listed')
// @route   GET /api/donations/available
// @access  Private (Organization)
const getAvailableDonations = async (req, res) => {
    try {
      // Find donations that are 'listed' and haven't been assigned yet
      // In a real app, might filter by location or items needed by the specific org
      const donations = await Donation.find({ status: 'listed', assignedOrganization: null })
        .populate('donor', 'name'); // Show donor name
      res.json(donations);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Server Error fetching available donations' });
    }
  };


// --- Add functions later for updating status, assigning to org, deleting etc. ---

module.exports = { createDonation, getMyDonations, getAvailableDonations };