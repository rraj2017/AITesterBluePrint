export const STATUSES = {
  WISHLIST: 'wishlist',
  APPLIED: 'applied',
  FOLLOWUP: 'followup',
  INTERVIEW: 'interview',
  OFFER: 'offer',
  REJECTED: 'rejected',
};

export const COLUMNS = [
  { id: STATUSES.WISHLIST, title: 'Wishlist', color: 'border-l-gray-500' },
  { id: STATUSES.APPLIED, title: 'Applied', color: 'border-l-blue-500' },
  { id: STATUSES.FOLLOWUP, title: 'Follow-up', color: 'border-l-purple-500' },
  { id: STATUSES.INTERVIEW, title: 'Interview', color: 'border-l-yellow-500' },
  { id: STATUSES.OFFER, title: 'Offer', color: 'border-l-green-500' },
  { id: STATUSES.REJECTED, title: 'Rejected', color: 'border-l-red-500' },
];
