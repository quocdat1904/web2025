import React from 'react';
import { Link } from 'react-router-dom';
import { Package, Phone, Mail, MapPin, Facebook, Youtube, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-green-500 rounded-lg flex items-center justify-center">
                <Package className="text-white" size={24} />
              </div>
              <div>
                <span className="text-xl font-bold text-gradient">KetNoiVietnam</span>
                <p className="text-xs text-gray-400">Kết nối nhà máy - cửa hàng</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Nền tảng kết nối trực tiếp nhà máy sản xuất với cửa hàng bán lẻ. 
              Không qua trung gian, giá tốt nhất, chất lượng đảm bảo.
            </p>
            <div className="flex space-x-4">
              <span className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-700">
                <Facebook size={16} />
              </span>
              <span className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-red-700">
                <Youtube size={16} />
              </span>
              <span className="w-8 h-8 bg-pink-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-pink-700">
                <Instagram size={16} />
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <span className="text-lg font-semibold">Liên kết nhanh</span>
            <div className="space-y-2">
              <Link to="/about" className="block text-gray-300 hover:text-white text-sm">
                Về chúng tôi
              </Link>
              <Link to="/how-it-works" className="block text-gray-300 hover:text-white text-sm">
                Cách thức hoạt động
              </Link>
              <Link to="/factory-register" className="block text-gray-300 hover:text-white text-sm">
                Đăng ký nhà máy
              </Link>
              <Link to="/seller-register" className="block text-gray-300 hover:text-white text-sm">
                Đăng ký bán hàng
              </Link>
              <Link to="/support" className="block text-gray-300 hover:text-white text-sm">
                Hỗ trợ khách hàng
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <span className="text-lg font-semibold">Danh mục sản phẩm</span>
            <div className="space-y-2">
              <Link to="/category/tap-hoa" className="block text-gray-300 hover:text-white text-sm">
                Tạp hóa
              </Link>
              <Link to="/category/dien-nuoc" className="block text-gray-300 hover:text-white text-sm">
                Điện nước
              </Link>
              <Link to="/category/linh-kien-dien-thoai" className="block text-gray-300 hover:text-white text-sm">
                Linh kiện điện thoại
              </Link>
              <Link to="/category/thoi-trang" className="block text-gray-300 hover:text-white text-sm">
                Thời trang
              </Link>
              <Link to="/category/nha-cua" className="block text-gray-300 hover:text-white text-sm">
                Nhà cửa
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <span className="text-lg font-semibold">Thông tin liên hệ</span>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin size={16} className="text-blue-400" />
                <span className="text-gray-300 text-sm">
                  Tổ 2 thôn Bàu Bính xã Thăng An Tp Đà Nẵng
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-green-400" />
                <span className="text-gray-300 text-sm">0901444105</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-red-400" />
                <span className="text-gray-300 text-sm">datquocspdn@gmail.com</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <span className="text-sm font-medium">Giờ làm việc:</span>
              <p className="text-gray-300 text-sm">
                Thứ 2 - Thứ 6: 8:00 - 18:00<br />
                Thứ 7 - CN: 9:00 - 17:00
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 KetNoiVietnam. Tất cả quyền được bảo lưu.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/privacy" className="text-gray-400 hover:text-white text-sm">
                Chính sách bảo mật
              </Link>
              <Link to="/terms" className="text-gray-400 hover:text-white text-sm">
                Điều khoản sử dụng
              </Link>
              <Link to="/shipping" className="text-gray-400 hover:text-white text-sm">
                Chính sách vận chuyển
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;