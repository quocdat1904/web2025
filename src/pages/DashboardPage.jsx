import React from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Package, User, Heart, Settings } from 'lucide-react';

const DashboardPage = () => {
  const { user, logout } = useAuth();

  const menuItems = [
    { title: "Đơn hàng của tôi", icon: Package, path: "/dashboard/orders" },
    { title: "Thông tin cá nhân", icon: User, path: "/dashboard/profile" },
    { title: "Sản phẩm yêu thích", icon: Heart, path: "/dashboard/wishlist" },
    { title: "Cài đặt tài khoản", icon: Settings, path: "/dashboard/settings" },
  ];

  return (
    <>
      <Helmet>
        <title>Bảng điều khiển - KetNoiVietnam</title>
      </Helmet>
      <div className="bg-gray-50 min-h-screen">
        <div className="container mx-auto py-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Bảng điều khiển</h1>
            <p className="text-lg text-gray-600 mb-8">
              Chào mừng trở lại, {user?.name || user?.email}!
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {menuItems.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="text-center hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <item.icon className="text-blue-600" size={32} />
                      </div>
                      <CardTitle>{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Button asChild variant="outline">
                        <Link to={item.path}>Xem chi tiết</Link>
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-12 text-center"
            >
              <Button onClick={logout} variant="destructive">Đăng xuất</Button>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </>
  );
};

export default DashboardPage;