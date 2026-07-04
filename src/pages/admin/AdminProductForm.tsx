import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { Product } from '../../types';
import { ChevronLeft, Save, Sparkles, AlertCircle } from 'lucide-react';

export const AdminProductForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products, categories, addProduct, updateProduct, addToast } = useStore();

  const isEditMode = !!id;

  // Find product if editing
  const existingProduct = useMemo(() => {
    if (!isEditMode) return null;
    return products.find((p) => p.id === id);
  }, [products, id, isEditMode]);

  // Form State
  const [name, setName] = useState('');
  const [price, setPrice] = useState(1000);
  const [discountPrice, setDiscountPrice] = useState<number | undefined>(undefined);
  const [category, setCategory] = useState('');
  const [size, setSize] = useState('12 x 12 inches');
  const [stock, setStock] = useState(5);
  const [isFeatured, setIsFeatured] = useState(false);
  const [isBestSeller, setIsBestSeller] = useState(false);
  const [description, setDescription] = useState('');
  
  // Multiple images url states
  const [img1, setImg1] = useState('https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600');
  const [img2, setImg2] = useState('');
  const [img3, setImg3] = useState('');

  // Specifications
  const [materials, setMaterials] = useState('Premium canvas, heavy texture titanium acrylics, protective varnish coat');

  // Load product if editing
  useEffect(() => {
    if (isEditMode) {
      if (existingProduct) {
        setName(existingProduct.name);
        setPrice(existingProduct.price);
        setDiscountPrice(existingProduct.discountPrice);
        setCategory(existingProduct.category);
        setSize(existingProduct.size);
        setStock(existingProduct.stock);
        setIsFeatured(existingProduct.featured || false);
        setIsBestSeller(existingProduct.bestSeller || false);
        setDescription(existingProduct.description);
        setImg1(existingProduct.images[0] || '');
        setImg2(existingProduct.images[1] || '');
        setImg3(existingProduct.images[2] || '');
        setMaterials(existingProduct.specifications.materials || '');
      } else {
        addToast('Requested artwork does not exist in active registry.', 'error');
        navigate('/admin/products');
      }
    } else {
      // Default category
      if (categories.length > 0) {
        setCategory(categories[0].name);
      }
    }
  }, [isEditMode, existingProduct, categories]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !category || !description || !img1) {
      addToast('Please fill out all required fields marked with *', 'error');
      return;
    }

    const imagesArray = [img1.trim()];
    if (img2.trim()) imagesArray.push(img2.trim());
    if (img3.trim()) imagesArray.push(img3.trim());

    // Auto slug generator
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');

    const productPayload: Omit<Product, 'id'> & { id?: string } = {
      name,
      slug,
      price,
      discountPrice: discountPrice || undefined,
      category,
      images: imagesArray,
      size,
      stock,
      isFeatured,
      isBestSeller,
      description,
      shortDescription: description.slice(0, 100) + '...',
      material: materials || 'Handcrafted Art Materials',
      color: 'Custom Blend Palette',
      rating: 5,
      createdAt: new Date().toISOString()
    };

    if (isEditMode && id) {
      updateProduct({
        ...productPayload,
        id
      } as Product);
      addToast(`"${name}" details updated successfully.`, 'success');
    } else {
      addProduct(productPayload as Product);
      addToast(`"${name}" catalogued successfully in department galleries!`, 'success');
    }

    navigate('/admin/products');
  };

  return (
    <div className="space-y-6 max-w-4xl">
      
      {/* Back Header */}
      <div className="flex items-center gap-3">
        <Link
          to="/admin/products"
          className="inline-flex items-center gap-1 text-xs font-bold text-gray-500 hover:text-[#8B5E3C] transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Inventory</span>
        </Link>
      </div>

      <div>
        <h2 className="font-serif text-2xl font-bold text-gray-950">
          {isEditMode ? 'Modify Artwork Specifications' : 'Exhibit New Artwork'}
        </h2>
        <p className="text-xs text-gray-400">Fill out structural specifications to push this masterpiece live in standard catalog listings.</p>
      </div>

      <form onSubmit={handleFormSubmit} className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-sm space-y-6">
        
        {/* Core items info rows */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          
          <div className="sm:col-span-2 space-y-1.5">
            <label className="text-xs font-semibold text-gray-500">Artwork / Creation Title *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Sunrise over the Himalayas"
              className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C] text-gray-800"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-500">Standard Price (INR ₹) *</label>
            <input
              type="number"
              required
              min="100"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C] text-gray-800"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-500">Discount Price (INR ₹ - Optional)</label>
            <input
              type="number"
              min="0"
              value={discountPrice || ''}
              onChange={(e) => setDiscountPrice(e.target.value ? Number(e.target.value) : undefined)}
              placeholder="Leave empty for standard price"
              className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C] text-gray-850"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-500">Exhibit Department / Category *</label>
            <select
              required
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C] font-semibold text-gray-700"
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.name}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-500">Dimensions / Size *</label>
            <input
              type="text"
              required
              value={size}
              onChange={(e) => setSize(e.target.value)}
              placeholder="e.g. 12 x 16 inches, A4, or Standard Tray size"
              className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C] text-gray-800"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-500">Available Inventory Stock *</label>
            <input
              type="number"
              required
              min="0"
              value={stock}
              onChange={(e) => setStock(Number(e.target.value))}
              className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C] text-gray-800"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-500">Key Materials Specifications</label>
            <input
              type="text"
              value={materials}
              onChange={(e) => setMaterials(e.target.value)}
              placeholder="e.g. Acrylic paint, gold foil flakes, teak frame, high varnish"
              className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C] text-gray-850"
            />
          </div>

          {/* Visual Images Panel URLs */}
          <div className="sm:col-span-2 space-y-3.5 pt-2 border-t border-gray-50">
            <h4 className="font-serif text-sm font-bold text-gray-800 flex items-center gap-1.5">
              <span>Artwork Illustration Photo URLs</span>
            </h4>
            
            <div className="space-y-2">
              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-wider font-extrabold text-gray-400">Primary Product Image URL *</label>
                <input
                  type="url"
                  required
                  value={img1}
                  onChange={(e) => setImg1(e.target.value)}
                  placeholder="Paste Unsplash or Imgur URL..."
                  className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider font-extrabold text-gray-400">Angle Image URL 2 (Optional)</label>
                  <input
                    type="url"
                    value={img2}
                    onChange={(e) => setImg2(e.target.value)}
                    placeholder="Secondary angle image URL..."
                    className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider font-extrabold text-gray-400">Box Packaging Image URL 3 (Optional)</label>
                  <input
                    type="url"
                    value={img3}
                    onChange={(e) => setImg3(e.target.value)}
                    placeholder="Packaging or details close-up URL..."
                    className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Marketing features */}
          <div className="sm:col-span-2 flex items-center gap-6 pt-3.5 border-t border-gray-50">
            <label className="flex items-center gap-2 text-xs font-bold text-gray-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="w-4 h-4 rounded text-[#8B5E3C] focus:ring-[#8B5E3C] accent-[#8B5E3C]"
              />
              <span>Tag as "Featured Masterpiece"</span>
            </label>

            <label className="flex items-center gap-2 text-xs font-bold text-gray-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={isBestSeller}
                onChange={(e) => setIsBestSeller(e.target.checked)}
                className="w-4 h-4 rounded text-[#8B5E3C] focus:ring-[#8B5E3C] accent-[#8B5E3C]"
              />
              <span>Tag as "Best Seller"</span>
            </label>
          </div>

          {/* Description */}
          <div className="sm:col-span-2 space-y-1.5 pt-2 border-t border-gray-50">
            <label className="text-xs font-semibold text-gray-500">Detailed Artistic Narrative *</label>
            <textarea
              required
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Tell the client the story behind this painting, your emotional triggers, raw texture depth, and how to preserve the clay/wood surface properly..."
              className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C] text-gray-800"
            />
          </div>

        </div>

        {/* Action button */}
        <div className="pt-4 border-t border-gray-50 flex justify-end gap-3">
          <Link
            to="/admin/products"
            className="bg-gray-100 hover:bg-gray-200 text-gray-600 px-5 py-2.5 rounded-xl text-xs font-bold transition-all"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="bg-[#8B5E3C] hover:bg-[#724C30] text-white px-5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{isEditMode ? 'Save Masterpiece Changes' : 'Publish to Exhibits'}</span>
          </button>
        </div>

      </form>

    </div>
  );
};
