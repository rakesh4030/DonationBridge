// client/src/components/Donations/DonationList.js
import React from 'react';
import { Card, Badge, ListGroup, Button } from 'react-bootstrap'; // Import Bootstrap
// Optional: For better type checking
// import PropTypes from 'prop-types';

// Function to get badge variant based on status
const getStatusBadgeVariant = (status) => {
    switch (status?.toLowerCase()) { // Make case-insensitive
        case 'pending': return 'warning'; // Use 'Pending' if that's your backend default
        case 'listed': return 'secondary'; // Keep if 'listed' is a valid status
        case 'accepted': return 'primary'; // Added for clarity
        case 'scheduled': return 'info';
        case 'completed': return 'success';
        case 'rejected': // Added
        case 'cancelled': return 'danger';
        default: return 'light';
    }
};

const DonationList = ({ donations, title = "Donations", showActionsForOrg = false, onAccept }) => {
  // Improved check for donations array
  if (!Array.isArray(donations) || donations.length === 0) {
    return <p>No donations found.</p>;
  }

  return (
    <div>
      <h3 className="mb-3">{title}</h3>
      {donations.map((donation) => (
        <Card key={donation._id} className="mb-3 shadow-sm">
          <Card.Header className="d-flex justify-content-between align-items-center">
            {/* Shorten ID safely */}
            <span>Donation ID: {donation._id ? donation._id.substring(0, 8) : 'N/A'}...</span>
            <Badge pill bg={getStatusBadgeVariant(donation.status)}>
              {/* Nicer formatting, handle potential undefined status */}
              {donation.status ? donation.status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()) : 'Unknown'}
            </Badge>
          </Card.Header>
          <Card.Body>
             {/* Show Donor if available (useful for Org view) */}
             {/* Ensure donor object and name exist */}
             {donation.donor?.name && (
                 <Card.Subtitle className="mb-2 text-muted">From: {donation.donor.name}</Card.Subtitle>
             )}

            {/* --- Check: Does your backend send an array `items` OR single item fields? --- */}

            {/* Option A: If backend sends donation.items array */}
            {donation.items && Array.isArray(donation.items) && donation.items.length > 0 ? (
                <ListGroup variant="flush" className="mb-2">
                    {donation.items.map((item, index) => (
                        <ListGroup.Item key={index} className="d-flex justify-content-between align-items-start ps-0 pe-0"> {/* Adjust padding */}
                            <div>
                                <strong>{item.category || 'Item'}</strong>: {item.description || 'No description'}
                            </div>
                            <Badge bg="primary" pill>{item.quantity || 1}</Badge> {/* Use primary/secondary badge */}
                        </ListGroup.Item>
                    ))}
                </ListGroup>
             ) : /* Option B: If backend sends single item fields */
                donation.itemDescription ? (
                <div className="mb-2">
                    <p><strong>{donation.category || 'Item'}:</strong> {donation.itemDescription}</p>
                    <p><strong>Quantity:</strong> {donation.quantity || 1}</p>
                    {/* Add other single item fields like condition if available */}
                    {donation.condition && <p><strong>Condition:</strong> {donation.condition}</p>}
                </div>
            ) : (
                <p className="text-muted">No item details available.</p> /* Fallback */
            )}
            {/* --- End Item Display Logic --- */}


            {/* Show assigned Org if available */}
             {donation.assignedOrganization && (
                <Card.Text className="mt-2">
                    <strong>Assigned To:</strong> {donation.assignedOrganization?.organizationDetails?.organizationName || donation.assignedOrganization?.name || 'N/A'}
                </Card.Text>
             )}
          </Card.Body>
          <Card.Footer className="text-muted d-flex justify-content-between align-items-center">
             {/* Safely format date */}
             <span>Listed: {donation.createdAt ? new Date(donation.createdAt).toLocaleDateString() : 'N/A'}</span>

             {/* --- CORRECTED ACTION BUTTON SECTION --- */}
             {showActionsForOrg &&
              // IMPORTANT: Check against the status your backend sets for newly created, available donations.
              // It might be 'Pending' based on our previous backend model discussion.
              (donation.status === 'Pending' || donation.status === 'listed') && // Check for 'Pending' or 'listed'
              onAccept && ( // Ensure onAccept function is provided
                // --- FIX: Added opening <Button tag ---
                <Button variant="success" size="sm" onClick={() => onAccept(donation._id)}>
                    Accept Donation
                </Button>
             )}
             {/* Add other action buttons (e.g., Reject for Org, Cancel for Donor) here */}
          </Card.Footer>
        </Card>
      ))}
    </div>
  );
};

// Optional: Add PropTypes for better component documentation and error checking
// DonationList.propTypes = {
//   donations: PropTypes.arrayOf(PropTypes.shape({
//      _id: PropTypes.string.isRequired,
//      status: PropTypes.string,
//      createdAt: PropTypes.string, // Assuming ISO string format
//      donor: PropTypes.shape({ name: PropTypes.string }),
//      items: PropTypes.arrayOf(PropTypes.shape({ // If using items array
//          category: PropTypes.string,
//          description: PropTypes.string,
//          quantity: PropTypes.number,
//      })),
//      // OR if using single item fields:
//      itemDescription: PropTypes.string,
//      category: PropTypes.string,
//      quantity: PropTypes.number,
//      condition: PropTypes.string,
//      // End single item fields
//      assignedOrganization: PropTypes.object, // Define shape more accurately if needed
//   })).isRequired,
//   title: PropTypes.string,
//   showActionsForOrg: PropTypes.bool,
//   onAccept: PropTypes.func, // Required if showActionsForOrg is true for 'listed'/'Pending' items
// };


export default DonationList;