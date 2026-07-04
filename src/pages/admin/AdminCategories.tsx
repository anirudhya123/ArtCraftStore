import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Plus, Trash2, Tag, Image, AlertCircle } from 'lucide-react';

export const AdminCategories: React.FC = () => {
  const { categories, addCategory, deleteCategory, products, addToast } = useStore();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=500');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !description || !image) {
      addToast('Please fill out all category fields.', 'error');
      return;
    }

    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');

    addCategory({
      name,
      slug,
      description,
      image
    });

    addToast(`"${name}" category successfully added to catalog.`, 'success');
    setName('');
    setDescription('');
    setImage('https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=500');
  };

  const handleDelete = (id: string, catName: string) => {
    const productCount = products.filter((p) => p.category.toLowerCase() === catName.toLowerCase()).length;
    if (productCount > 0) {
      addToast(`Cannot delete "${catName}" because it contains ${productCount} active products.`, 'error');
      return;
    }

    if (window.confirm(`Are you sure you want to delete the "${catName}" category?`)) {
      deleteCategory(id);
      addToast(`"${catName}" category successfully deleted.`, 'success');
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Page Title */}
      <div>
        <h2 className="font-serif text-xl font-bold text-gray-800">Department Management</h2>
        <p className="text-xs text-gray-400 font-normal">Create and structure active gallery folders for buyer filtering.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left column: Add category form (5 cols) */}
        <form onSubmit={handleSubmit} className="lg:col-span-5 bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-4">
          <h3 className="font-serif text-base font-bold text-gray-800 flex items-center gap-1.5 pb-2 border-b border-gray-50">
            <Plus className="w-4 h-4 text-[#8B5E3C]" />
            <span>Create New Department</span>
          </h3>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-500">Department / Category Name *</label>
            <input
              type="text"
              required
              placeholder="e.g. Handmade Ceramic Pottery"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C] text-gray-800 font-medium"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-500">Department Cover Image URL *</label>
            <input
              type="url"
              required
              placeholder="Paste Unsplash or Imgur image link..."
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C] text-gray-800 font-medium"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-500">Department Pitch Description *</label>
            <textarea
              required
              rows={3}
              placeholder="Tell customers the specific artists, raw materials, or aesthetics curated in this specific folder..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C] text-gray-800"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#8B5E3C] hover:bg-[#724C30] text-white py-2.5 rounded-xl font-semibold text-xs shadow-md transition-colors text-center cursor-pointer"
          >
            Publish New Category
          </button>
        </form>

        {/* Right column: Categories Table List (7 cols) */}
        <div className="lg:col-span-7 bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-4">
          <h3 className="font-serif text-base font-bold text-gray-800 pb-2 border-b border-gray-50 flex items-center gap-1.5">
            <Tag className="w-4 h-4 text-[#8B5E3C]" />
            <span>Active Curated Folders ({categories.length})</span>
          </h3>

          <div className="divide-y divide-gray-50 max-h-[450px] overflow-y-auto pr-1 space-y-3.5">
            {categories.map((cat) => {
              const count = products.filter((p) => p.category.toLowerCase() === cat.name.toLowerCase()).length;
              
              return (
                <div key={cat.id} className="flex gap-4 pt-3.5 first:pt-0 items-start">
                  {/* Category Image Cover */}
                  <div className="w-14 h-14 rounded-lg bg-gray-50 overflow-hidden shrink-0 border border-gray-50 shadow-sm">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Text details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-2">
                      <h4 className="font-serif text-sm font-bold text-gray-800 truncate leading-snug">{cat.name}</h4>
                      <span className="text-[10px] bg-gray-50 text-gray-400 font-bold px-2 py-0.5 rounded-full whitespace-nowrap">
                        {count} items in stock
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 line-clamp-2 mt-0.5 font-normal leading-relaxed">{cat.description}</p>
                    
                    {/* Delete action */}
                    <button
                      onClick={() => handleDelete(cat.id, cat.name)}
                      className="text-[10px] text-red-500 hover:text-red-600 font-bold flex items-center gap-1 mt-2.5 cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Delete Folder</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>

    </div>
  );
};
