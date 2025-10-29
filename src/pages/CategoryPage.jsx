
import React, { useState, useMemo } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { Filter, Grid, List, SlidersHorizontal } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { mockProducts } from '@/data/mockData';

const CategoryPage = () => {
  const { category } = useParams();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('q');
  
  const [sortBy, setSortBy] = useState('name');
  const [priceRange, setPriceRange] = useState([0, 10000000]);
  const [selectedFactory, setSelectedFactory] = useState('');
  const [viewMode, setViewMode] = useState('grid');

  const categoryNames = {
    'tap-hoa': 'Tạp hóa',
    'dien-nuoc': 'Điện nước',
    'linh-kien-dien-thoai': 'Linh kiện điện thoại',
    'thoi-trang': 'Thời trang',
    'nha-cua': 'Nhà cửa',
    'search': 'Kết quả tìm kiếm'
  };

  const filteredProducts = useMemo(() => {
    let products = mockProducts;

    // Filter by category or search query
    if (category === 'search' && searchQuery) {
      products = products.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.factory.toLowerCase().includes(searchQuery.toLowerCase())
      );
    } else if (category !== 'search') {
      products = products.filter(product => product.category === category);
    }

    // Filter by factory
    if (selectedFactory) {
      products = products.filter(product => product.factory === selectedFactory);
    }

    // Filter by price range
    products = products.filter(product => 
      product.price >= priceRange[0] && product.price <= priceRange[1]
    );

    // Sort products
    products.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });

    return products;
  }, [category, searchQuery, sortBy, priceRange, selectedFactory]);

  const factories = [...new Set(mockProducts.map(product => product.factory))];

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <Helmet>
        <title>{categoryNames[category] || 'Danh mục'} - KetNoiVietnam</title>
        <meta name="description" content={`Khám phá các sản phẩm ${categoryNames[category]} chất lượng cao trực tiếp từ nhà máy.`} />
      </Helmet>

      <div className="container mx-auto py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {categoryNames[category] || 'Danh mục'}
            </h1>
            {searchQuery && (
              <p className="text-gray-600">
                Kết quả tìm kiếm cho: "<strong>{searchQuery}</strong>"
              </p>
            )}
            <p className="text-gray-600">
              Tìm thấy {filteredProducts.length} sản phẩm
            </p>
          </div>

          <div className="flex items-center gap-4 mt-4 md:mt-0">
            {/* View mode toggle */}
            <div className="flex border border-gray-300 rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600'}`}
              >
                <Grid size={20} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600'}`}
              >
                <List size={20} />
              </button>
            </div>

            {/* Sort dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 bg-white"
            >
              <option value="name">Sắp xếp theo tên</option>
              <option value="price-low">Giá thấp đến cao</option>
              <option value="price-high">Giá cao đến thấp</option>
              <option value="rating">Đánh giá cao nhất</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-24">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <SlidersHorizontal size={20} />
                Bộ lọc
              </h3>

              {/* Factory filter */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">Nhà máy</h4>
                <select
                  value={selectedFactory}
                  onChange={(e) => setSelectedFactory(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                >
                  <option value="">Tất cả nhà máy</option>
                  {factories.map(factory => (
                    <option key={factory} value={factory}>{factory}</option>
                  ))}
                </select>
              </div>

              {/* Price range filter */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">Khoảng giá</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      placeholder="Từ"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])}
                      className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm"
                    />
                    <span className="text-gray-500">-</span>
                    <input
                      type="number"
                      placeholder="Đến"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value) || 10000000])}
                      className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="text-xs text-gray-500">
                    {formatPrice(priceRange[0])} - {formatPrice(priceRange[1])}
                  </div>
                </div>
              </div>

              {/* Quick price filters */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">Lọc nhanh</h4>
                <div className="space-y-2">
                  {[
                    { label: 'Dưới 100k', range: [0, 100000] },
                    { label: '100k - 500k', range: [100000, 500000] },
                    { label: '500k - 1tr', range: [500000, 1000000] },
                    { label: 'Trên 1tr', range: [1000000, 10000000] }
                  ].map(filter => (
                    <button
                      key={filter.label}
                      onClick={() => setPriceRange(filter.range)}
                      className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded"
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Reset filters */}
              <button
                onClick={() => {
                  setPriceRange([0, 10000000]);
                  setSelectedFactory('');
                  setSortBy('name');
                }}
                className="w-full btn-secondary py-2 text-sm"
              >
                Xóa bộ lọc
              </button>
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-16">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Không tìm thấy sản phẩm
                </h3>
                <p className="text-gray-600">
                  Thử điều chỉnh bộ lọc hoặc tìm kiếm với từ khóa khác
                </p>
              </div>
            ) : (
              <div className={viewMode === 'grid' ? 'product-grid' : 'space-y-4'}>
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
