"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import {
  Bell,
  ArrowLeft,
  AlertTriangle,
  Clock,
  CheckCircle,
  XCircle,
  Info,
  Trash2,
  BookMarkedIcon as MarkAsUnread,
  Filter,
  Settings,
} from "lucide-react";

interface Notification {
  id: string;
  type: "low-stock" | "expiry" | "sale" | "system" | "info";
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  priority: "high" | "medium" | "low";
  actionRequired?: boolean;
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [filter, setFilter] = useState<"all" | "unread" | "high-priority">(
    "all"
  );
  const router = useRouter();

  // Sample notifications data
  useEffect(() => {
    const sampleNotifications: Notification[] = [
      {
        id: "1",
        type: "low-stock",
        title: "Low Stock Alert",
        message:
          "Paracetamol 500mg is running low. Current stock: 5 units (Min: 20)",
        timestamp: "2024-01-21T10:30:00Z",
        isRead: false,
        priority: "high",
        actionRequired: true,
      },
      {
        id: "2",
        type: "expiry",
        title: "Medicine Expiring Soon",
        message:
          "Omeprazole 20mg will expire on March 20, 2024. Consider offering discounts.",
        timestamp: "2024-01-21T09:15:00Z",
        isRead: false,
        priority: "medium",
        actionRequired: true,
      },
      {
        id: "3",
        type: "sale",
        title: "High Sales Alert",
        message:
          "Daily sales target exceeded! Today's sales: ₹21,400 (Target: ₹15,000)",
        timestamp: "2024-01-21T08:45:00Z",
        isRead: true,
        priority: "low",
        actionRequired: false,
      },
      {
        id: "4",
        type: "system",
        title: "System Update",
        message:
          "PharmaPOS system has been updated to version 2.1.0 with new features.",
        timestamp: "2024-01-20T16:20:00Z",
        isRead: false,
        priority: "low",
        actionRequired: false,
      },
      {
        id: "5",
        type: "expiry",
        title: "Expired Medicine Alert",
        message:
          "Aspirin 75mg has expired on June 30, 2024. Please remove from inventory.",
        timestamp: "2024-01-20T14:10:00Z",
        isRead: false,
        priority: "high",
        actionRequired: true,
      },
      {
        id: "6",
        type: "low-stock",
        title: "Stock Replenishment",
        message:
          "Cetirizine 10mg stock is below minimum level. Current: 8 units (Min: 15)",
        timestamp: "2024-01-20T11:30:00Z",
        isRead: true,
        priority: "medium",
        actionRequired: true,
      },
      {
        id: "7",
        type: "info",
        title: "New Medicine Added",
        message:
          "Metformin 500mg has been successfully added to inventory with 100 units.",
        timestamp: "2024-01-19T15:45:00Z",
        isRead: true,
        priority: "low",
        actionRequired: false,
      },
      {
        id: "8",
        type: "sale",
        title: "Large Transaction",
        message: "High-value sale completed: Invoice #INV-2024-001 for ₹5,250",
        timestamp: "2024-01-19T13:20:00Z",
        isRead: true,
        priority: "low",
        actionRequired: false,
      },
    ];
    setNotifications(sampleNotifications);
  }, []);

  // Check authentication
  useEffect(() => {
    const isAuthenticated = localStorage.getItem("isAuthenticated");
    if (!isAuthenticated) {
      router.push("/");
    }
  }, [router]);

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "low-stock":
        return <AlertTriangle className="w-5 h-5 text-orange-500" />;
      case "expiry":
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case "sale":
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case "system":
        return <Settings className="w-5 h-5 text-blue-500" />;
      case "info":
        return <Info className="w-5 h-5 text-gray-500" />;
      default:
        return <Bell className="w-5 h-5 text-gray-500" />;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return <Badge className="bg-red-100 text-red-800">High Priority</Badge>;
      case "medium":
        return <Badge className="bg-yellow-100 text-yellow-800">Medium</Badge>;
      case "low":
        return <Badge className="bg-gray-100 text-gray-800">Low</Badge>;
      default:
        return <Badge variant="secondary">{priority}</Badge>;
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor(
      (now.getTime() - date.getTime()) / (1000 * 60 * 60)
    );

    if (diffInHours < 1) {
      const diffInMinutes = Math.floor(
        (now.getTime() - date.getTime()) / (1000 * 60)
      );
      return `${diffInMinutes} minutes ago`;
    } else if (diffInHours < 24) {
      return `${diffInHours} hours ago`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays} days ago`;
    }
  };

  const filteredNotifications = notifications.filter((notification) => {
    switch (filter) {
      case "unread":
        return !notification.isRead;
      case "high-priority":
        return notification.priority === "high";
      default:
        return true;
    }
  });

  const markAsRead = (id: string) => {
    setNotifications(
      notifications.map((notification) =>
        notification.id === id
          ? { ...notification, isRead: true }
          : notification
      )
    );
  };

  const markAsUnread = (id: string) => {
    setNotifications(
      notifications.map((notification) =>
        notification.id === id
          ? { ...notification, isRead: false }
          : notification
      )
    );
  };

  const deleteNotification = (id: string) => {
    setNotifications(
      notifications.filter((notification) => notification.id !== id)
    );
  };

  const markAllAsRead = () => {
    setNotifications(
      notifications.map((notification) => ({ ...notification, isRead: true }))
    );
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;
  const highPriorityCount = notifications.filter(
    (n) => n.priority === "high"
  ).length;

  return (
    <div className="min-h-screen text-black bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push("/dashboard")}
                className="flex items-center space-x-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Dashboard</span>
              </Button>
              <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center">
                <Bell className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">Notifications</h1>
            </div>

            <div className="flex items-center space-x-4">
              <Badge variant="secondary">{notifications.length} Total</Badge>
              <Badge className="bg-red-100 text-red-800">
                {unreadCount} Unread
              </Badge>
              <Button
                variant="outline"
                size="sm"
                onClick={markAllAsRead}
                disabled={unreadCount === 0}
              >
                Mark All Read
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    Unread Notifications
                  </p>
                  <p className="text-2xl font-bold text-gray-900">
                    {unreadCount}
                  </p>
                </div>
                <Bell className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    High Priority
                  </p>
                  <p className="text-2xl font-bold text-gray-900">
                    {highPriorityCount}
                  </p>
                </div>
                <AlertTriangle className="w-8 h-8 text-red-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    Action Required
                  </p>
                  <p className="text-2xl font-bold text-gray-900">
                    {notifications.filter((n) => n.actionRequired).length}
                  </p>
                </div>
                <XCircle className="w-8 h-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Filter className="w-5 h-5" />
              <span>Filter Notifications</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs
              value={filter}
              onValueChange={(value) => setFilter(value as any)}
              className="w-full"
            >
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="all">
                  All ({notifications.length})
                </TabsTrigger>
                <TabsTrigger value="unread">Unread ({unreadCount})</TabsTrigger>
                <TabsTrigger value="high-priority">
                  High Priority ({highPriorityCount})
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </CardContent>
        </Card>

        {/* Notifications List */}
        <Card>
          <CardHeader>
            <CardTitle>Notification Center</CardTitle>
          </CardHeader>
          <CardContent>
            {filteredNotifications.length === 0 ? (
              <div className="text-center py-8">
                <Bell className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No notifications found</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredNotifications.map((notification, index) => (
                  <div key={notification.id}>
                    <div
                      className={`p-4 rounded-lg border transition-colors ${
                        notification.isRead
                          ? "bg-gray-50 border-gray-200"
                          : "bg-white border-blue-200 shadow-sm"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-3 flex-1">
                          {getNotificationIcon(notification.type)}
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <h3
                                className={`font-medium ${
                                  notification.isRead
                                    ? "text-gray-700"
                                    : "text-gray-900"
                                }`}
                              >
                                {notification.title}
                              </h3>
                              {getPriorityBadge(notification.priority)}
                              {notification.actionRequired && (
                                <Badge
                                  variant="outline"
                                  className="text-red-600 border-red-200"
                                >
                                  Action Required
                                </Badge>
                              )}
                            </div>
                            <p
                              className={`text-sm ${
                                notification.isRead
                                  ? "text-gray-500"
                                  : "text-gray-700"
                              }`}
                            >
                              {notification.message}
                            </p>
                            <p className="text-xs text-gray-400 mt-2">
                              {formatTimestamp(notification.timestamp)}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center space-x-2 ml-4">
                          {notification.isRead ? (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => markAsUnread(notification.id)}
                              className="text-gray-500 hover:text-gray-700"
                            >
                              <MarkAsUnread className="w-4 h-4" />
                            </Button>
                          ) : (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => markAsRead(notification.id)}
                              className="text-blue-500 hover:text-blue-700"
                            >
                              <CheckCircle className="w-4 h-4" />
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => deleteNotification(notification.id)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                    {index < filteredNotifications.length - 1 && (
                      <Separator className="my-2" />
                    )}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
