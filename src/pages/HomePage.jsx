
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { ArrowRight, Factory, Truck, Shield, Star, Package, Lightbulb, Smartphone } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { mockProducts } from '@/data/mockData';

const HomePage = () => {
  const categories = [
    {
      id: 'tap-hoa',
      name: 'Tạp hóa',
      icon: Package,
      color: 'from-green-400 to-green-600',
      description: 'Thực phẩm, đồ uống, gia vị'
    },
    {
      id: 'dien-nuoc',
      name: 'Điện nước',
      icon: Lightbulb,
      color: 'from-yellow-400 to-orange-500',
      description: 'Thiết bị điện, dụng cụ'
    },
    {
      id: 'linh-kien-dien-thoai',
      name: 'Linh kiện điện thoại',
      icon: Smartphone,
      color: 'from-blue-400 to-blue-600',
      description: 'Phụ kiện, linh kiện mobile'
    }
  ];

  const features = [
    {
      icon: Factory,
      title: 'Kết nối trực tiếp nhà máy',
      description: 'Loại bỏ trung gian, giá cả cạnh tranh nhất'
    },
    {
      icon: Truck,
      title: 'Giao hàng nhanh chóng',
      description: 'Vận chuyển toàn quốc trong 24-48h'
    },
    {
      icon: Shield,
      title: 'Chất lượng đảm bảo',
      description: 'Sản phẩm chính hãng, bảo hành đầy đủ'
    }
  ];

  const featuredProducts = mockProducts.slice(0, 8);

  return (
    <div>
      <Helmet>
        <title>KetNoiVietnam - Kết nối trực tiếp nhà máy với cửa hàng</title>
        <meta name="description" content="Nền tảng kết nối trực tiếp nhà máy sản xuất với cửa hàng bán lẻ. Không qua trung gian, giá tốt nhất, chất lượng đảm bảo." />
      </Helmet>

      {/* Hero Section */}
      <section className="gradient-bg text-white py-20">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                KẾT NỐI TRỰC TIẾP<br />
                NHÀ MÁY VỚI CỬA HÀNG
              </h1>
              <p className="text-xl text-blue-100">
                Không qua trung gian!
              </p>
              <Link
                to="/category/tap-hoa"
                className="inline-flex items-center gap-2 btn-secondary text-lg px-8 py-4"
              >
                BẮT ĐẦU NGAY
                <ArrowRight size={20} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <img  
                alt="Nhân viên giao hàng với hộp sản phẩm"
                className="w-full max-w-lg mx-auto"
               src="https://images.unsplash.com/photo-1604393814617-77ca8ed0b0f6" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">DANH MỤC NGÀNH HÀNG</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link
                  to={`/category/${category.id}`}
                  className="card p-8 text-center hover:shadow-xl transition-all duration-300 block"
                >
                  <div className={`category-icon bg-gradient-to-br ${category.color} mx-auto`}>
                    <category.icon className="text-white" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{category.name}</h3>
                  <p className="text-gray-600">{category.description}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="text-blue-600" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">SẢN PHẨM NỔI BẬT</h2>
            <p className="text-gray-600">Những sản phẩm được yêu thích nhất từ các nhà máy uy tín</p>
          </motion.div>

          <div className="product-grid">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/category/tap-hoa"
              className="btn-primary inline-flex items-center gap-2"
            >
              Xem tất cả sản phẩm
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 gradient-bg text-white">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl font-bold mb-4">COMBO GỢI Ý MỞ CỬA HÀNG</h2>
            <p className="text-xl text-blue-100 mb-8">
              Khởi nghiệp kinh doanh với những combo sản phẩm được tư vấn chuyên nghiệp
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {[1, 2, 3].map((item) => (
                <div key={item} className="card bg-white/10 backdrop-blur-sm p-6">
                  <img  
                    alt={`Combo sản phẩm mở cửa hàng ${item}`}
                    className="w-full h-40 object-cover rounded-lg mb-4"
                   src="https://images.unsplash.com/photo-1701943524642-7c23b260abfe" />
                  <h3 className="font-semibold mb-2">Combo Khởi Nghiệp {item}</h3>
                  <p className="text-blue-100 text-sm">Gói sản phẩm thiết yếu cho cửa hàng mới</p>
                </div>
              ))}
            </div>

            <Link
              to="/category/combo"
              className="btn-secondary inline-flex items-center gap-2"
            >
              Khám phá combo
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
