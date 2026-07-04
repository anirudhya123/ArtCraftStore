import React from 'react';

interface OrderStatusBadgeProps {
  status: 'Pending' | 'Confirmed' | 'Packed' | 'Shipped' | 'Delivered' | 'Cancelled' | 'In Review' | 'Accepted' | 'Completed' | 'Rejected';
}

export const OrderStatusBadge: React.FC<OrderStatusBadgeProps> = ({ status }) => {
  let badgeStyles = 'bg-gray-100 text-gray-700';

  switch (status) {
    case 'Pending':
    case 'In Review':
      badgeStyles = 'bg-amber-55 bg-amber-50 text-amber-700 border border-amber-200/50';
      break;
    case 'Confirmed':
    case 'Accepted':
      badgeStyles = 'bg-blue-50 text-blue-700 border border-blue-200/50';
      break;
    case 'Packed':
      badgeStyles = 'bg-purple-50 text-purple-700 border border-purple-200/50';
      break;
    case 'Shipped':
      badgeStyles = 'bg-indigo-50 text-indigo-700 border border-indigo-200/50';
      break;
    case 'Delivered':
    case 'Completed':
      badgeStyles = 'bg-emerald-50 text-emerald-700 border border-emerald-200/50';
      break;
    case 'Cancelled':
    case 'Rejected':
      badgeStyles = 'bg-red-50 text-red-700 border border-red-200/50';
      break;
    default:
      break;
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${badgeStyles}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 shrink-0" />
      {status}
    </span>
  );
};
