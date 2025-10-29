import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, ShoppingCart, Menu, X, User, Factory, Package, LogOut, LayoutDashboard } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { cartItems } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/category/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto">
        <div className="border-b border-gray-100 py-2">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center space-x-4 text-gray-600">
              <span>📞 Hotline: 0901444105</span>
              <span>📧 datquocspdn@gmail.com</span>
            </div>
            <div className="flex items-center space-x-4">
              {user ? (
                <>
                  <Link to="/dashboard" className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1">
                    <LayoutDashboard size={16} />
                    Bảng điều khiển
                  </Link>
                  <button onClick={handleLogout} className="text-gray-600 hover:text-gray-800 flex items-center gap-1">
                    <LogOut size={16} />
                    Đăng xuất
                  </button>
                </>
              ) : (
                <>
                  <Link to="/register" className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1">
                    <Factory size={16} />
                    Đăng ký
                  </Link>
                  <Link to="/login" className="text-gray-600 hover:text-gray-800 flex items-center gap-1">
                    <User size={16} />
                    Đăng nhập
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-green-500 rounded-lg flex items-center justify-center">
                <Package className="text-white" size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gradient">KetNoiVietnam</h1>
                <p className="text-xs text-gray-500">Kết nối nhà máy - cửa hàng</p>
              </div>
            </Link>

            <div className="flex-1 max-w-2xl mx-8">
              <form onSubmit={handleSearch} className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm kiếm sản phẩm, nhà máy..."
                  className="search-input pr-12"
                />
                <button
                  type="submit"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-blue-600"
                >
                  <Search size={20} />
                </button>
              </form>
            </div>

            <div className="flex items-center space-x-4">
              <Link
                to="/cart"
                className="relative p-2 text-gray-600 hover:text-blue-600 transition-colors"
              >
                <ShoppingCart size={24} />
                {cartItemCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
                  >
                    {cartItemCount}
                  </motion.span>
                )}
              </Link>

              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 text-gray-600 hover:text-blue-600"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        <nav className="border-t border-gray-100 py-3">
          <div className="flex items-center justify-between">
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/category/tap-hoa" className="text-gray-700 hover:text-blue-600 font-medium">
                Tạp hóa
              </Link>
              <Link to="/category/dien-nuoc" className="text-gray-700 hover:text-blue-600 font-medium">
                Điện nước
              </Link>
              <Link to="/category/linh-kien-dien-thoai" className="text-gray-700 hover:text-blue-600 font-medium">
                Linh kiện điện thoại
              </Link>
              <Link to="/category/thoi-trang" className="text-gray-700 hover:text-blue-600 font-medium">
                Thời trang
              </Link>
              <Link to="/category/nha-cua" className="text-gray-700 hover:text-blue-600 font-medium">
                Nhà cửa
              </Link>
            </div>

            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">🚚 Miễn phí vận chuyển đơn từ 500k</span>
              <span className="text-sm text-gray-600">⚡ Giao hàng nhanh 24h</span>
            </div>
          </div>
        </nav>

        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-gray-100 py-4"
          >
            <div className="space-y-3">
              <Link
                to="/category/tap-hoa"
                className="block py-2 text-gray-700 hover:text-blue-600"
                onClick={() => setIsMenuOpen(false)}
              >
                Tạp hóa
              </Link>
              <Link
                to="/category/dien-nuoc"
                className="block py-2 text-gray-700 hover:text-blue-600"
                onClick={() => setIsMenuOpen(false)}
              >
                Điện nước
              </Link>
              <Link
                to="/category/linh-kien-dien-thoai"
                className="block py-2 text-gray-700 hover:text-blue-600"
                onClick={() => setIsMenuOpen(false)}
              >
                Linh kiện điện thoại
              </Link>
              <Link
                to="/category/thoi-trang"
                className="block py-2 text-gray-700 hover:text-blue-600"
                onClick={() => setIsMenuOpen(false)}
              >
                Thời trang
              </Link>
              <Link
                to="/category/nha-cua"
                className="block py-2 text-gray-700 hover:text-blue-600"
                onClick={() => setIsMenuOpen(false)}
              >
                Nhà cửa
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </header>
  );
};

export default Header;