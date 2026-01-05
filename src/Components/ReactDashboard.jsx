import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Home, Users, Building2, BarChart3, PlusCircle, LogOut } from "lucide-react";
import { motion } from "framer-motion";

export default function DashboardLayout() {
  const stats = [
    { title: "Total Properties", value: "124", icon: Building2 },
    { title: "Active Users", value: "1,230", icon: Users },
    { title: "Monthly Revenue", value: "₦8.4M", icon: BarChart3 },
  ];

  const menu = [
    { name: "Dashboard", icon: Home },
    { name: "Properties", icon: Building2 },
    { name: "Clients", icon: Users },
    { name: "Reports", icon: BarChart3 },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* ASIDE / SIDEBAR */}
      <aside className="w-64 bg-white shadow-lg hidden md:flex flex-col justify-between">
        <div>
          <div className="p-6 border-b">
            <h2 className="text-2xl font-bold">EstateAdmin</h2>
            <p className="text-sm text-gray-500">Real Estate Panel</p>
          </div>

          <nav className="p-4 space-y-2">
            {menu.map((item, index) => (
              <button
                key={index}
                className="flex items-center w-full gap-3 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-black transition"
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-4 border-t">
          <button className="flex items-center gap-3 text-red-500">
            <LogOut className="w-5 h-5" /> Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <Button className="flex items-center gap-2">
            <PlusCircle className="w-4 h-4" /> Add Property
          </Button>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="rounded-2xl shadow-md">
                <CardContent className="flex items-center justify-between p-6">
                  <div>
                    <p className="text-sm text-gray-500">{stat.title}</p>
                    <h2 className="text-2xl font-bold">{stat.value}</h2>
                  </div>
                  <stat.icon className="w-10 h-10 text-gray-400" />
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CONTENT SECTIONS */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="rounded-2xl shadow-md">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-4">Recent Listings</h3>
              <ul className="space-y-3">
                <li className="flex justify-between">Lekki Apartment <span>₦2.3M</span></li>
                <li className="flex justify-between">Ikeja Office Space <span>₦5.1M</span></li>
                <li className="flex justify-between">Abuja Duplex <span>₦9.8M</span></li>
              </ul>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-md">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>
              <div className="flex gap-4">
                <Button>Add Listing</Button>
                <Button variant="outline">View Reports</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
