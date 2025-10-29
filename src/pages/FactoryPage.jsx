
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { MapPin, Phone, Mail, Star, Factory, Award, Users, Calendar } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { mockProducts } from '@/data/mockData';

const FactoryPage = () => {
  const { id } = useParams();

  // Mock factory data
  const factory = {
    id: parseInt(id),
    name: 'Nhà máy ABC Electronics',
    description: 'Chuyên sản xuất các sản phẩm điện tử chất lượng cao với hơn 10 năm kinh nghiệm trong ngành.',
    address: 'Khu công nghiệp ABC, Quận 9, TP.HCM',
    phone: '028-1234-5678',
    email: 'contact@abcelectronics.com',
    established: 2013,
    employees: '200+',
    rating: 4.8,
    reviews: 156,
    certifications: ['ISO 9001:2015', 'CE', 'FCC', 'RoHS'],
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=400&fit=crop'
  };

  const factoryProducts = mockProducts.filter(product => product.factoryId === parseInt(id));

  return (
    <div className="bg-gray-50 min-h-screen">
      <Helmet>
        <title>{factory.name} - KetNoiVietnam</title>
        <meta name="description" content={`Khám phá ${factory.name} - ${factory.description}`} />
      </Helmet>

      {/* Hero Section */}
      <section className="bg-white">
        <div className="container mx-auto py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Factory className="text-blue-600" size={24} />
                </div>
                <span className="factory-badge">Nhà máy đối tác</span>
              </div>

              <h1 className="text-4xl font-bold text-gray-900">{factory.name}</h1>
              
              <p className="text-lg text-gray-700 leading-relaxed">
                {factory.description}
              </p>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className={i < Math.floor(factory.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}
                    />
                  ))}
                </div>
                <span className="text-gray-600">
                  {factory.rating} ({factory.reviews} đánh giá)
                </span>
              </div>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <MapPin className="text-blue-600" size={20} />
                  <span className="text-gray-700">{factory.address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="text-green-600" size={20} />
                  <span className="text-gray-700">{factory.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="text-red-600" size={20} />
                  <span className="text-gray-700">{factory.email}</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="card overflow-hidden"
            >
              <img  
                alt="Nhà máy sản xuất hiện đại với dây chuyền tự động"
                className="w-full h-80 object-cover"
               src="https://images.unsplash.com/photo-1612758456015-3d41b5d04c8b" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Factory Stats */}
      <section className="py-12 bg-white border-t">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Calendar className="text-blue-600" size={24} />
              </div>
              <div className="text-2xl font-bold text-gray-900">{new Date().getFullYear() - factory.established}+</div>
              <div className="text-gray-600">Năm kinh nghiệm</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Users className="text-green-600" size={24} />
              </div>
              <div className="text-2xl font-bold text-gray-900">{factory.employees}</div>
              <div className="text-gray-600">Nhân viên</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Award className="text-yellow-600" size={24} />
              </div>
              <div className="text-2xl font-bold text-gray-900">{factory.certifications.length}</div>
              <div className="text-gray-600">Chứng nhận</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Star className="text-purple-600" size={24} />
              </div>
              <div className="text-2xl font-bold text-gray-900">{factory.rating}</div>
              <div className="text-gray-600">Đánh giá</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Chứng nhận chất lượng</h2>
            <p className="text-gray-600">Các tiêu chuẩn quốc tế mà nhà máy đã đạt được</p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4">
            {factory.certifications.map((cert, index) => (
              <motion.div
                key={cert}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white px-6 py-3 rounded-full border border-gray-200 shadow-sm"
              >
                <span className="font-medium text-gray-900">{cert}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Factory Products */}
      <section className="py-16 bg-white">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Sản phẩm từ nhà máy</h2>
            <p className="text-gray-600">
              Khám phá {factoryProducts.length} sản phẩm chất lượng cao từ {factory.name}
            </p>
          </motion.div>

          {factoryProducts.length > 0 ? (
            <div className="product-grid">
              {factoryProducts.map((product, index) => (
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
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600">Nhà máy này chưa có sản phẩm nào được hiển thị.</p>
              <Link to="/" className="btn-primary mt-4">
                Khám phá sản phẩm khác
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default FactoryPage;
