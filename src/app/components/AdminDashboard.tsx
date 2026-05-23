import { useState } from 'react';
import { motion } from 'motion/react';
import {
  LayoutDashboard,
  ShoppingBag,
  Calendar,
  Users,
  Settings,
  TrendingUp,
  Clock,
  DollarSign,
  X,
} from 'lucide-react';

// This is a preview component - will be fully functional once Supabase is connected
export default function AdminDashboard() {
  const [isOpen, setIsOpen] = useState(false);

  const stats = [
    { label: 'Today\'s Revenue', value: '$1,248', icon: DollarSign, change: '+12%' },
    { label: 'Active Orders', value: '8', icon: ShoppingBag, change: '+3' },
    { label: 'Reservations', value: '12', icon: Calendar, change: '+5' },
    { label: 'Total Customers', value: '342', icon: Users, change: '+24' },
  ];

  const recentOrders = [
    { id: '#4523', table: '5', items: 'Carbonara, Espresso', status: 'cooking', time: '5 min ago' },
    { id: '#4522', table: '12', items: 'Margherita Pizza', status: 'ready', time: '8 min ago' },
    { id: '#4521', table: '3', items: 'Truffle Pasta', status: 'preparing', time: '12 min ago' },
  ];

  return (
    <>
      {/* Admin Access Button (Hidden - only for demo) */}
      <button
        onClick={() => setIsOpen(true)}
        className="hidden fixed top-4 left-4 z-[60] px-4 py-2 bg-[#3E2723] text-[#FAF6F1] rounded-full text-sm font-medium opacity-20 hover:opacity-100 transition-opacity"
      >
        Admin Panel
      </button>

      {/* Dashboard Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-[70] bg-[#1C1917] text-[#FAF6F1]">
          <div className="flex h-full">
            {/* Sidebar */}
            <div className="w-64 bg-[#3E2723] p-6 border-r border-[#D4AF37]/20">
              <div className="flex items-center gap-3 mb-12">
                <div className="w-10 h-10 bg-[#D4AF37] rounded-lg flex items-center justify-center">
                  <LayoutDashboard size={20} className="text-[#3E2723]" />
                </div>
                <div>
                  <h2 className="font-bold text-lg">Admin</h2>
                  <p className="text-xs text-[#E7DCC8]">Noctra Café</p>
                </div>
              </div>

              <nav className="space-y-2">
                {[
                  { icon: LayoutDashboard, label: 'Dashboard', active: true },
                  { icon: ShoppingBag, label: 'Orders', active: false },
                  { icon: Calendar, label: 'Reservations', active: false },
                  { icon: Users, label: 'Customers', active: false },
                  { icon: Settings, label: 'Settings', active: false },
                ].map((item) => (
                  <button
                    key={item.label}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                      item.active
                        ? 'bg-[#D4AF37] text-[#3E2723]'
                        : 'text-[#E7DCC8] hover:bg-[#4E342E]'
                    }`}
                  >
                    <item.icon size={20} />
                    <span className="font-medium">{item.label}</span>
                  </button>
                ))}
              </nav>

              <button
                onClick={() => setIsOpen(false)}
                className="absolute bottom-6 left-6 right-6 px-4 py-3 bg-[#4E342E] text-[#E7DCC8] rounded-xl hover:bg-[#656D4A] transition-colors flex items-center gap-2 justify-center"
              >
                <X size={20} />
                Close Admin Panel
              </button>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto">
              <div className="p-8">
                {/* Header */}
                <div className="mb-8">
                  <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
                  <p className="text-[#E7DCC8]">Welcome back! Here's what's happening today.</p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  {stats.map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-[#3E2723] rounded-2xl p-6 border border-[#D4AF37]/20"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 bg-[#D4AF37]/20 rounded-xl flex items-center justify-center">
                          <stat.icon className="text-[#D4AF37]" size={24} />
                        </div>
                        <span className="text-green-400 text-sm font-semibold">{stat.change}</span>
                      </div>
                      <h3 className="text-3xl font-bold mb-1">{stat.value}</h3>
                      <p className="text-[#E7DCC8] text-sm">{stat.label}</p>
                    </motion.div>
                  ))}
                </div>

                {/* Recent Orders */}
                <div className="bg-[#3E2723] rounded-2xl p-6 border border-[#D4AF37]/20 mb-8">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold">Recent Orders</h2>
                    <button className="text-[#D4AF37] text-sm font-medium hover:underline">
                      View All
                    </button>
                  </div>

                  <div className="space-y-4">
                    {recentOrders.map((order) => (
                      <div
                        key={order.id}
                        className="flex items-center justify-between p-4 bg-[#4E342E] rounded-xl hover:bg-[#656D4A]/20 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-[#D4AF37]/20 rounded-lg flex items-center justify-center">
                            <ShoppingBag className="text-[#D4AF37]" size={20} />
                          </div>
                          <div>
                            <div className="flex items-center gap-3 mb-1">
                              <span className="font-bold">{order.id}</span>
                              <span className="text-sm text-[#E7DCC8]">Table {order.table}</span>
                            </div>
                            <p className="text-sm text-[#E7DCC8]">{order.items}</p>
                          </div>
                        </div>

                        <div className="text-right">
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-2 ${
                              order.status === 'ready'
                                ? 'bg-green-500/20 text-green-400'
                                : order.status === 'cooking'
                                  ? 'bg-orange-500/20 text-orange-400'
                                  : 'bg-blue-500/20 text-blue-400'
                            }`}
                          >
                            {order.status}
                          </span>
                          <p className="text-xs text-[#E7DCC8] flex items-center gap-1 justify-end">
                            <Clock size={12} />
                            {order.time}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Chart Placeholder */}
                <div className="bg-[#3E2723] rounded-2xl p-6 border border-[#D4AF37]/20">
                  <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <TrendingUp className="text-[#D4AF37]" size={24} />
                    Revenue Overview
                  </h2>
                  <div className="h-64 bg-[#4E342E]/30 rounded-xl flex items-center justify-center">
                    <div className="text-center text-[#E7DCC8]">
                      <TrendingUp size={48} className="mx-auto mb-4 opacity-20" />
                      <p>Analytics charts will be available</p>
                      <p className="text-sm">once Supabase is connected</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
