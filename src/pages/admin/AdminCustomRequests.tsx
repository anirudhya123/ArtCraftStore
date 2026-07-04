import React from 'react';
import { useStore } from '../../context/StoreContext';
import { OrderStatusBadge } from '../../components/common/OrderStatusBadge';
import { Sparkles, MessageCircle, Mail, Phone, Calendar, IndianRupee, ExternalLink, Box } from 'lucide-react';
import { CustomRequestStatus } from '../../types';

export const AdminCustomRequests: React.FC = () => {
  const { customRequests, updateCustomRequestStatus, addToast } = useStore();

  const handleStatusChange = (id: string, newStatus: string) => {
    updateCustomRequestStatus(id, newStatus as CustomRequestStatus);
    addToast(`Commission ${id} successfully changed to ${newStatus}.`, 'success');
  };

  const getWhatsAppLink = (name: string, type: string, budget: number) => {
    const text = `Hello ${name}, this is ArtCraft Store Head Office regarding your custom commission request for a "${type}" with budget ₹${budget}. We would love to share some raw sketch drafts and color templates!`;
    return `https://wa.me/919876543210?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="space-y-6">
      
      {/* Page Title Header */}
      <div>
        <h2 className="font-serif text-xl font-bold text-gray-800">Custom Commission Requests</h2>
        <p className="text-xs text-gray-400 font-normal">Review, approve, and directly coordinate bespoke artisan commissions.</p>
      </div>

      {customRequests.length > 0 ? (
        <div className="space-y-6">
          {customRequests.map((req) => (
            <div
              key={req.id}
              className="bg-white border border-gray-150 rounded-2xl shadow-sm overflow-hidden"
            >
              
              {/* Request Header stats details bar */}
              <div className="p-4 bg-gray-50 border-b border-gray-100 flex flex-col md:flex-row justify-between gap-4 items-start md:items-center text-xs">
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
                  <div>
                    <span className="text-gray-400 font-bold block uppercase tracking-wider text-[9px]">Commission Ref</span>
                    <span className="text-gray-900 font-extrabold text-sm">{req.id}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 font-bold block uppercase tracking-wider text-[9px]">Category Medium</span>
                    <span className="text-gray-900 font-extrabold text-xs">{req.productType}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 font-bold block uppercase tracking-wider text-[9px]">Target Budget</span>
                    <span className="text-emerald-700 font-extrabold text-sm">₹{req.budget}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 font-bold block uppercase tracking-wider text-[9px]">Delivery Needed</span>
                    <span className="text-gray-700 font-semibold">{new Date(req.deliveryDate).toLocaleDateString()}</span>
                  </div>
                </div>

                {/* Status selector */}
                <div className="flex items-center gap-2 font-bold text-gray-700 shrink-0">
                  <span className="text-[10px] uppercase">Review State:</span>
                  <select
                    value={req.status}
                    onChange={(e) => handleStatusChange(req.id, e.target.value)}
                    className="bg-white border border-gray-200 rounded-lg py-1.5 px-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C] text-gray-800 font-bold"
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Review">In Review</option>
                    <option value="Accepted">Accepted</option>
                    <option value="Completed">Completed</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>

              </div>

              {/* Specs & message details */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-4">
                
                {/* Specs text (Left, 8 cols) */}
                <div className="lg:col-span-8 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
                    <div>
                      <span className="text-gray-400 block text-[10px] uppercase font-bold">Preferred Palette / Theme</span>
                      <span className="text-gray-800">{req.colorTheme}</span>
                    </div>
                    <div>
                      <span className="text-gray-400 block text-[10px] uppercase font-bold">Requested Dimensions</span>
                      <span className="text-gray-800">{req.size}</span>
                    </div>
                  </div>

                  {/* Message box */}
                  <div className="bg-gray-50/50 p-3.5 rounded-xl border border-gray-100 text-xs">
                    <span className="text-gray-450 block text-[10px] uppercase font-bold mb-1">Project Instructions Narrative</span>
                    <p className="text-gray-700 leading-relaxed font-normal whitespace-pre-line">{req.message}</p>
                  </div>

                  {/* Direct coordination buttons */}
                  <div className="flex flex-wrap gap-3 pt-1">
                    <a
                      href={getWhatsAppLink(req.name, req.productType, req.budget)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white py-2 px-4 rounded-xl text-xs font-semibold shadow-sm transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Coordinate via WhatsApp</span>
                    </a>

                    <a
                      href={`mailto:${req.email}`}
                      className="inline-flex items-center gap-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-xl text-xs font-bold transition-all"
                    >
                      <Mail className="w-3.5 h-3.5 text-gray-400" />
                      <span>Send Email Response</span>
                    </a>
                  </div>
                </div>

                {/* Reference Photo attachment (Right, 4 cols) */}
                <div className="lg:col-span-4 space-y-2">
                  <span className="text-gray-400 block text-[10px] uppercase font-bold pb-1 border-b border-gray-50">Reference Photo Attachment</span>
                  
                  {req.referenceImage ? (
                    <div className="relative group rounded-xl overflow-hidden aspect-video bg-gray-50 border border-gray-100 shadow-sm max-w-[280px]">
                      <img
                        src={req.referenceImage}
                        alt="Reference design"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                      />
                      <a
                        href={req.referenceImage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-bold gap-1"
                      >
                        <span>Open reference</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  ) : (
                    <div className="p-4 text-center bg-gray-50 rounded-xl text-xs text-gray-450 border border-dashed">
                      No reference image attached.
                    </div>
                  )}

                  {/* Client Contact Capsule */}
                  <div className="pt-2 text-[11px] text-gray-500 font-semibold space-y-0.5">
                    <p>Client: <strong className="text-gray-800">{req.name}</strong></p>
                    <p>Phone: <span className="text-gray-800">{req.phone}</span></p>
                    <p>Email: <span className="text-gray-800">{req.email}</span></p>
                  </div>
                </div>

              </div>

            </div>
          ))}
        </div>
      ) : (
        <div className="py-16 text-center text-xs text-gray-400 bg-white rounded-2xl border">
          No custom commission requests received yet.
        </div>
      )}

    </div>
  );
};
