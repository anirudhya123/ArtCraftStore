import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { FolderHeart } from 'lucide-react';

export const Categories: React.FC = () => {
  const { categories, products } = useStore();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Page Header */}
      <div className="text-center space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-[#8B5E3C]">Artisan Portfolios</span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-gray-950">Specialty Departments</h1>
        <div className="w-12 h-1 bg-[#8B5E3C] mx-auto rounded" />
        <p className="text-xs sm:text-sm text-gray-500 max-w-lg mx-auto leading-relaxed">
          Discover hand-crafted works organized by department. Each medium is worked by dedicated studio masters with years of experience.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((cat) => {
          const count = products.filter((p) => p.category === cat.name).length;

          return (
            <div
              key={cat.id}
              className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md overflow-hidden transition-all duration-300 flex flex-col h-full"
            >
              {/* Photo Frame */}
              <div className="aspect-video w-full overflow-hidden bg-gray-50 relative">
                <img
                  src={cat.image}
                  alt={cat.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                />
                <span className="absolute bottom-3 right-3 bg-white/95 text-[#8B5E3C] text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm">
                  {count} Masterpieces
                </span>
              </div>

              {/* Information card */}
              <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
                <div className="space-y-1.5">
                  <h3 className="font-serif text-xl font-bold text-gray-800 group-hover:text-[#8B5E3C] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-gray-500 font-normal leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <Link
                  to={`/category/${cat.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8B5E3C] hover:text-[#724C30] transition-colors pt-2 shrink-0 self-start"
                >
                  <span>Browse {cat.name} Gallery</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
