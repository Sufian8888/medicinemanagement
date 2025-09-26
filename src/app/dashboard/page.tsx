"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Pill,
  ShoppingCart,
  FileText,
  Bell,
  Settings,
  TrendingUp,
  Package,
  AlertTriangle,
  LogOut,
  DollarSign,
} from "lucide-react";

export default function Dashboard() {
  const [userEmail, setUserEmail] = useState("");
  const [unreadNotifications, setUnreadNotifications] = useState(5);
  const router = useRouter();

  useEffect(() => {
    // Check authentication
    const isAuthenticated = localStorage.getItem("isAuthenticated");
    const email = localStorage.getItem("userEmail");

    if (!isAuthenticated) {
      router.push("/");
      return;
    }

    setUserEmail(email || "");
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userEmail");
    router.push("/");
  };

  const dashboardCards = [
    {
      title: "Medicine Management",
      description: "Manage inventory, add new medicines, track stock",
      icon: Pill,
      color: "bg-blue-500",
      href: "/medicines",
      stats: "1,234 Items",
    },
    {
      title: "POS & Billing",
      description: "Process sales, generate bills, print invoices",
      icon: ShoppingCart,
      color: "bg-green-500",
      href: "/pos",
      stats: "₹45,230 Today",
    },
    {
      title: "Reports",
      description: "Daily/Monthly reports, low stock alerts",
      icon: FileText,
      color: "bg-purple-500",
      href: "/reports",
      stats: "12 Reports",
    },
    {
      title: "Notifications",
      description: "Alerts, expiry notifications, system updates",
      icon: Bell,
      color: "bg-orange-500",
      href: "/notifications",
      stats: "5 New",
    },
    {
      title: "Settings",
      description: "Store settings, user management, billing config",
      icon: Settings,
      color: "bg-gray-500",
      href: "/settings",
      stats: "Configure",
    },
  ];

  const quickStats = [
    {
      label: "Today's Sales",
      value: "₹45,230",
      icon: DollarSign,
      trend: "+12%",
    },
    {
      label: "Low Stock Items",
      value: "23",
      icon: AlertTriangle,
      trend: "-5%",
    },
    { label: "Total Medicines", value: "1,234", icon: Package, trend: "+8%" },
    {
      label: "Monthly Revenue",
      value: "₹12.5L",
      icon: TrendingUp,
      trend: "+15%",
    },
  ];

  return (
    <div className="min-h-screen text-black bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Pill className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">
                PharmaPOS Dashboard
              </h1>
            </div>

            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                Welcome, {userEmail}
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push("/notifications")}
                className="relative"
              >
                <Bell className="w-5 h-5" />
                {unreadNotifications > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-red-500 text-white">
                    {unreadNotifications}
                  </Badge>
                )}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="flex items-center space-x-2 bg-transparent"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {quickStats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">
                      {stat.label}
                    </p>
                    <p className="text-2xl font-bold text-gray-900">
                      {stat.value}
                    </p>
                  </div>
                  <div className="flex flex-col items-end">
                    <stat.icon className="w-8 h-8 text-blue-600 mb-2" />
                    <Badge
                      variant={
                        stat.trend.startsWith("+") ? "default" : "secondary"
                      }
                    >
                      {stat.trend}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Dashboard Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dashboardCards.map((card, index) => (
            <Card
              key={index}
              className="hover:shadow-lg transition-shadow cursor-pointer"
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div
                    className={`w-12 h-12 ${card.color} rounded-lg flex items-center justify-center`}
                  >
                    <card.icon className="w-6 h-6 text-white" />
                  </div>
                  <Badge variant="secondary">{card.stats}</Badge>
                </div>
                <CardTitle className="text-lg">{card.title}</CardTitle>
                <CardDescription>{card.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  className="w-full bg-transparent"
                  variant="outline"
                  onClick={() => router.push(card.href)}
                >
                  Open {card.title}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Recent Activity */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              Latest transactions and system updates
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">
                    Sale completed - Invoice #INV-001
                  </p>
                  <p className="text-xs text-gray-500">2 minutes ago</p>
                </div>
                <span className="text-sm font-medium text-green-600">
                  ₹1,250
                </span>
              </div>

              <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">
                    Low stock alert - Paracetamol 500mg
                  </p>
                  <p className="text-xs text-gray-500">15 minutes ago</p>
                </div>
                <span className="text-sm font-medium text-orange-600">
                  5 left
                </span>
              </div>

              <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">
                    New medicine added - Amoxicillin 250mg
                  </p>
                  <p className="text-xs text-gray-500">1 hour ago</p>
                </div>
                <span className="text-sm font-medium text-blue-600">
                  100 units
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
