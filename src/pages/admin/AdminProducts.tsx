import React, { useState, useMemo } from 'react';
import { useStore } from '../../context/StoreContext';
import { Link } from 'react-router-dom';
import { Plus, Edit3, Trash2, Search, ArrowUpRight, AlertCircle } from 'lucide-react';

export const AdminProducts: React.FC = () => {
  const { products, deleteProduct, addToast } = useStore();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    return products.filter((p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [products, searchQuery]);

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Are you absolutely sure you want to delete "${name}" from the active galleries?`)) {
      deleteProduct(id);
      addToast(`"${name}" successfully deleted from catalog.`, 'success');
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Table Header Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl font-bold text-gray-800">Creative Artwork Inventory</h2>
          <p className="text-xs text-gray-400">Manage pricing, metadata, stock quantities, and product files.</p>
        </div>

        <Link
          to="/admin/products/add"
          className="bg-[#8B5E3C] hover:bg-[#724C30] text-white py-2.5 px-4 rounded-xl font-semibold text-xs flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Artwork</span>
        </Link>
      </div>

      {/* Search Input */}
      <div className="relative max-w-sm flex items-center bg-white rounded-xl border border-gray-150 overflow-hidden px-3">
        <Search className="w-4 h-4 text-gray-400 shrink-0" />
        <input
          type="text"
          placeholder="Search catalog by name or category..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-transparent border-none text-xs py-2.5 pl-2 focus:outline-none focus:ring-0 text-gray-800"
        />
      </div>

      {/* Catalog Grid Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {filteredProducts.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50/75 border-b border-gray-100 text-gray-400 font-bold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-3 px-4">Artwork Item</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Price</th>
                  <th className="py-3 px-4">Stock Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 text-gray-700 font-medium">
                {filteredProducts.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-50/50 transition-colors">
                    
                    {/* Item block */}
                    <td className="py-3 px-4 flex gap-3 items-center">
                      <div className="w-10 h-10 rounded-lg overflow-hidden bg-gray-100 border border-gray-50 shrink-0">
                        <img
                          src={p.images[0]}
                          alt={p.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="max-w-[200px]">
                        <h4 className="font-serif text-xs font-bold text-gray-900 truncate">{p.name}</h4>
                        <p className="text-[10px] text-gray-400">ID: {p.id}</p>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-3 px-4 font-semibold text-gray-500">{p.category}</td>

                    {/* Price */}
                    <td className="py-3 px-4">
                      {p.discountPrice ? (
                        <div className="space-y-0.5">
                          <p className="text-gray-900 font-bold">₹{p.discountPrice}</p>
                          <p className="text-[10px] text-gray-300 line-through">₹{p.price}</p>
                        </div>
                      ) : (
                        <span className="text-gray-900 font-bold">₹{p.price}</span>
                      )}
                    </td>

                    {/* Stock Alert status */}
                    <td className="py-3 px-4">
                      {p.stock > 0 ? (
                        <div className="flex items-center gap-1.5 text-emerald-600 font-semibold text-[11px]">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          <span>{p.stock} units available</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 text-rose-500 font-semibold text-[11px]">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>OUT OF STOCK</span>
                        </div>
                      )}
                    </td>

                    {/* Actions block */}
                    <td className="py-3 px-4 text-right space-x-2">
                      <Link
                        to={`/admin/products/edit/${p.id}`}
                        className="inline-flex items-center gap-1 bg-gray-100 hover:bg-gray-200 text-gray-600 px-2.5 py-1.5 rounded-lg font-bold hover:text-[#8B5E3C] transition-all"
                        title="Edit artwork information"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </Link>

                      <button
                        onClick={() => handleDelete(p.id, p.name)}
                        className="inline-flex items-center gap-1 bg-rose-50 hover:bg-rose-100 text-rose-600 px-2.5 py-1.5 rounded-lg font-bold transition-all cursor-pointer"
                        title="Remove artwork from active catalog"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-16 text-center text-gray-400 text-xs">
            No products matching search catalog criteria.
          </div>
        )}
      </div>

    </div>
  );
};
