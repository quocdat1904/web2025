
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { Star, Factory, ShoppingCart, Heart, Truck, Shield, ArrowLeft, Plus, Minus } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useToast } from '@/components/ui/use-toast';
import { mockProducts } from '@/data/mockData';

const ProductPage = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const product = mockProducts.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="container mx-auto py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Không tìm thấy sản phẩm</h1>
        <Link to="/" className="btn-primary">
          Về trang chủ
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    toast({
      title: "Đã thêm vào giỏ hàng!",
      description: `${quantity} x ${product.name} đã được thêm vào giỏ hàng.`
    });
  };

  const handleWishlist = () => {
    toast({
      title: "🚧 Tính năng này chưa được triển khai—nhưng đừng lo! Bạn có thể yêu cầu nó trong lời nhắc tiếp theo! 🚀"
    });
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const discountPercent = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const productImages = [
    product.image,
    product.image,
    product.image,
    product.image
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      <Helmet>
        <title>{product.name} - KetNoiVietnam</title>
        <meta name="description" content={`Mua ${product.name} trực tiếp từ nhà máy ${product.factory}. Giá tốt nhất, chất lượng đảm bảo.`} />
      </Helmet>

      <div className="container mx-auto py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
          <Link to="/" className="hover:text-blue-600">Trang chủ</Link>
          <span>/</span>
          <Link to={`/category/${product.category}`} className="hover:text-blue-600">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-gray-900">{product.name}</span>
        </div>

        {/* Back button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6"
        >
          <ArrowLeft size={20} />
          Quay lại
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="card overflow-hidden"
            >
              <img
                src={productImages[selectedImage]}
                alt={product.name}
                className="w-full h-96 object-cover"
              />
            </motion.div>

            <div className="grid grid-cols-4 gap-2">
              {productImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`card overflow-hidden ${
                    selectedImage === index ? 'ring-2 ring-blue-500' : ''
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-20 object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>

              {/* Factory info */}
              <div className="flex items-center gap-2 mb-4">
                <Factory className="text-green-600" size={20} />
                <span className="text-gray-700">Nhà máy: </span>
                <Link
                  to={`/factory/${product.factoryId}`}
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  {product.factory}
                </Link>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-6">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className={i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}
                    />
                  ))}
                </div>
                <span className="text-gray-600">({product.reviews} đánh giá)</span>
              </div>

              {/* Price */}
              <div className="bg-blue-50 p-4 rounded-lg mb-6">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-3xl font-bold text-orange-600">
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice && (
                    <>
                      <span className="text-lg text-gray-400 line-through">
                        {formatPrice(product.originalPrice)}
                      </span>
                      <span className="bg-red-500 text-white px-2 py-1 rounded text-sm font-semibold">
                        -{discountPercent}%
                      </span>
                    </>
                  )}
                </div>
                <p className="text-sm text-gray-600">
                  Đặt tối thiểu: {product.minOrder} sản phẩm
                </p>
              </div>

              {/* Quantity selector */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-gray-700 font-medium">Số lượng:</span>
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 hover:bg-gray-100"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="px-4 py-2 min-w-[60px] text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 hover:bg-gray-100"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex gap-4 mb-6">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 btn-primary flex items-center justify-center gap-2 py-3"
                >
                  <ShoppingCart size={20} />
                  Thêm vào giỏ hàng
                </button>
                <button
                  onClick={handleWishlist}
                  className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  <Heart size={20} />
                </button>
              </div>

              {/* Features */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Truck className="text-blue-600" size={16} />
                  <span>Miễn phí vận chuyển đơn từ 500k</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Shield className="text-green-600" size={16} />
                  <span>Bảo hành chính hãng 12 tháng</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Factory className="text-orange-600" size={16} />
                  <span>Trực tiếp từ nhà máy sản xuất</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Product Description */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-16"
        >
          <div className="card p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Mô tả sản phẩm</h2>
            <div className="prose max-w-none">
              <p className="text-gray-700 leading-relaxed mb-4">
                {product.name} là sản phẩm chất lượng cao được sản xuất trực tiếp tại nhà máy {product.factory}. 
                Với công nghệ hiện đại và quy trình kiểm soát chất lượng nghiêm ngặt, sản phẩm đảm bảo 
                đáp ứng mọi nhu cầu của khách hàng.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Đặc điểm nổi bật:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Chất lượng cao, được kiểm định nghiêm ngặt</li>
                <li>Giá cả cạnh tranh trực tiếp từ nhà máy</li>
                <li>Bảo hành chính hãng đầy đủ</li>
                <li>Hỗ trợ kỹ thuật 24/7</li>
                <li>Giao hàng nhanh chóng toàn quốc</li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Factory Information */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-8"
        >
          <div className="card p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Thông tin nhà máy</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{product.factory}</h3>
                <p className="text-gray-700 mb-4">
                  Nhà máy sản xuất uy tín với hơn 10 năm kinh nghiệm trong ngành. 
                  Được chứng nhận ISO 9001:2015 và các tiêu chuẩn chất lượng quốc tế.
                </p>
                <div className="space-y-2 text-sm text-gray-600">
                  <p><strong>Địa chỉ:</strong> Khu công nghiệp ABC, TP.HCM</p>
                  <p><strong>Năm thành lập:</strong> 2013</p>
                  <p><strong>Số lượng nhân viên:</strong> 200+</p>
                  <p><strong>Chứng nhận:</strong> ISO 9001:2015, CE, FCC</p>
                </div>
              </div>
              <div>
                <img  
                  alt="Nhà máy sản xuất hiện đại"
                  className="w-full h-48 object-cover rounded-lg"
                 src="https://images.unsplash.com/photo-1583737097007-129f2a06f109" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProductPage;
