"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import {
  FileText,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Download,
  ArrowLeft,
  DollarSign,
  Package,
  Clock,
  Users,
} from "lucide-react"

interface SalesData {
  date: string
  sales: number
  transactions: number
}

interface MedicineReport {
  id: string
  name: string
  category: string
  stock: number
  minStock: number
  sold: number
  revenue: number
  expiryDate: string
  status: "active" | "low-stock" | "expired" | "expiring-soon"
}

export default function ReportsPage() {
  const [dateRange, setDateRange] = useState("7days")
  const [salesData, setSalesData] = useState<SalesData[]>([])
  const [medicineReports, setMedicineReports] = useState<MedicineReport[]>([])
  const router = useRouter()

  // Sample data
  useEffect(() => {
    // Sample sales data
    const sampleSalesData: SalesData[] = [
      { date: "2024-01-15", sales: 12500, transactions: 45 },
      { date: "2024-01-16", sales: 15200, transactions: 52 },
      { date: "2024-01-17", sales: 9800, transactions: 38 },
      { date: "2024-01-18", sales: 18600, transactions: 67 },
      { date: "2024-01-19", sales: 14300, transactions: 49 },
      { date: "2024-01-20", sales: 21400, transactions: 78 },
      { date: "2024-01-21", sales: 16900, transactions: 61 },
    ]

    // Sample medicine reports
    const sampleMedicineReports: MedicineReport[] = [
      {
        id: "1",
        name: "Paracetamol 500mg",
        category: "Analgesic",
        stock: 5,
        minStock: 20,
        sold: 145,
        revenue: 435.0,
        expiryDate: "2025-12-31",
        status: "low-stock",
      },
      {
        id: "2",
        name: "Amoxicillin 250mg",
        category: "Antibiotic",
        stock: 50,
        minStock: 30,
        sold: 89,
        revenue: 890.0,
        expiryDate: "2025-08-15",
        status: "active",
      },
      {
        id: "3",
        name: "Aspirin 75mg",
        category: "Analgesic",
        stock: 0,
        minStock: 15,
        sold: 67,
        revenue: 100.5,
        expiryDate: "2024-06-30",
        status: "expired",
      },
      {
        id: "4",
        name: "Omeprazole 20mg",
        category: "Antacid",
        stock: 75,
        minStock: 40,
        sold: 123,
        revenue: 799.5,
        expiryDate: "2024-03-20",
        status: "expiring-soon",
      },
      {
        id: "5",
        name: "Metformin 500mg",
        category: "Antidiabetic",
        stock: 100,
        minStock: 50,
        sold: 234,
        revenue: 936.0,
        expiryDate: "2025-11-10",
        status: "active",
      },
    ]

    setSalesData(sampleSalesData)
    setMedicineReports(sampleMedicineReports)
  }, [])

  // Check authentication
  useEffect(() => {
    const isAuthenticated = localStorage.getItem("isAuthenticated")
    if (!isAuthenticated) {
      router.push("/")
    }
  }, [router])

  const totalSales = salesData.reduce((sum, day) => sum + day.sales, 0)
  const totalTransactions = salesData.reduce((sum, day) => sum + day.transactions, 0)
  const avgDailySales = totalSales / salesData.length
  const avgTransactionValue = totalSales / totalTransactions

  const lowStockItems = medicineReports.filter((item) => item.status === "low-stock")
  const expiredItems = medicineReports.filter((item) => item.status === "expired")
  const expiringSoonItems = medicineReports.filter((item) => item.status === "expiring-soon")

  const categoryData = medicineReports.reduce(
    (acc, item) => {
      const existing = acc.find((cat) => cat.name === item.category)
      if (existing) {
        existing.value += item.revenue
      } else {
        acc.push({ name: item.category, value: item.revenue })
      }
      return acc
    },
    [] as { name: string; value: number }[],
  )

  const topSellingMedicines = medicineReports.sort((a, b) => b.sold - a.sold).slice(0, 5)

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800">Active</Badge>
      case "low-stock":
        return <Badge className="bg-orange-100 text-orange-800">Low Stock</Badge>
      case "expired":
        return <Badge className="bg-red-100 text-red-800">Expired</Badge>
      case "expiring-soon":
        return <Badge className="bg-yellow-100 text-yellow-800">Expiring Soon</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8"]

  const exportReport = (type: string) => {
    console.log("[v0] Exporting report:", type)
    // Here you would implement actual export functionality
    alert(`Exporting ${type} report...`)
  }

  return (
    <div className="min-h-screen bg-gray-50">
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
              <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">Reports & Analytics</h1>
            </div>

            <div className="flex items-center space-x-4">
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7days">Last 7 Days</SelectItem>
                  <SelectItem value="30days">Last 30 Days</SelectItem>
                  <SelectItem value="90days">Last 90 Days</SelectItem>
                  <SelectItem value="1year">Last Year</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" onClick={() => exportReport("all")}>
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Sales</p>
                  <p className="text-2xl font-bold text-gray-900">₹{totalSales.toLocaleString()}</p>
                </div>
                <div className="flex flex-col items-end">
                  <DollarSign className="w-8 h-8 text-green-600 mb-2" />
                  <Badge className="bg-green-100 text-green-800">+12%</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Transactions</p>
                  <p className="text-2xl font-bold text-gray-900">{totalTransactions}</p>
                </div>
                <div className="flex flex-col items-end">
                  <Users className="w-8 h-8 text-blue-600 mb-2" />
                  <Badge className="bg-blue-100 text-blue-800">+8%</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Avg Daily Sales</p>
                  <p className="text-2xl font-bold text-gray-900">₹{avgDailySales.toFixed(0)}</p>
                </div>
                <div className="flex flex-col items-end">
                  <TrendingUp className="w-8 h-8 text-purple-600 mb-2" />
                  <Badge className="bg-purple-100 text-purple-800">+5%</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Avg Transaction</p>
                  <p className="text-2xl font-bold text-gray-900">₹{avgTransactionValue.toFixed(0)}</p>
                </div>
                <div className="flex flex-col items-end">
                  <Package className="w-8 h-8 text-orange-600 mb-2" />
                  <Badge className="bg-orange-100 text-orange-800">+3%</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs for different report sections */}
        <Tabs defaultValue="sales" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="sales">Sales Analytics</TabsTrigger>
            <TabsTrigger value="inventory">Inventory Reports</TabsTrigger>
            <TabsTrigger value="alerts">Alerts & Notifications</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
          </TabsList>

          {/* Sales Analytics */}
          <TabsContent value="sales" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Daily Sales Trend</CardTitle>
                  <CardDescription>Sales performance over the selected period</CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer
                    config={{
                      sales: {
                        label: "Sales",
                        color: "hsl(var(--chart-1))",
                      },
                    }}
                    className="h-[300px]"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={salesData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Line type="monotone" dataKey="sales" stroke="var(--color-sales)" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Revenue by Category</CardTitle>
                  <CardDescription>Sales distribution across medicine categories</CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer
                    config={{
                      value: {
                        label: "Revenue",
                        color: "hsl(var(--chart-1))",
                      },
                    }}
                    className="h-[300px]"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={categoryData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {categoryData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <ChartTooltip content={<ChartTooltipContent />} />
                      </PieChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Top Selling Medicines</CardTitle>
                <CardDescription>Best performing medicines by quantity sold</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Medicine</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Quantity Sold</TableHead>
                      <TableHead>Revenue</TableHead>
                      <TableHead>Stock Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {topSellingMedicines.map((medicine) => (
                      <TableRow key={medicine.id}>
                        <TableCell className="font-medium">{medicine.name}</TableCell>
                        <TableCell>{medicine.category}</TableCell>
                        <TableCell>{medicine.sold}</TableCell>
                        <TableCell>₹{medicine.revenue.toFixed(2)}</TableCell>
                        <TableCell>{getStatusBadge(medicine.status)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Inventory Reports */}
          <TabsContent value="inventory" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <AlertTriangle className="w-5 h-5 text-orange-500" />
                    <span>Low Stock Alert</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-orange-600 mb-2">{lowStockItems.length}</div>
                  <p className="text-sm text-gray-600">Items below minimum stock level</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Clock className="w-5 h-5 text-yellow-500" />
                    <span>Expiring Soon</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-yellow-600 mb-2">{expiringSoonItems.length}</div>
                  <p className="text-sm text-gray-600">Items expiring within 30 days</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingDown className="w-5 h-5 text-red-500" />
                    <span>Expired Items</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-red-600 mb-2">{expiredItems.length}</div>
                  <p className="text-sm text-gray-600">Items past expiry date</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Complete Inventory Status</CardTitle>
                <CardDescription>Detailed view of all medicines and their current status</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Medicine</TableHead>
                      <TableHead>Current Stock</TableHead>
                      <TableHead>Min Stock</TableHead>
                      <TableHead>Expiry Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Action Required</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {medicineReports.map((medicine) => (
                      <TableRow key={medicine.id}>
                        <TableCell className="font-medium">{medicine.name}</TableCell>
                        <TableCell>{medicine.stock}</TableCell>
                        <TableCell>{medicine.minStock}</TableCell>
                        <TableCell>{new Date(medicine.expiryDate).toLocaleDateString()}</TableCell>
                        <TableCell>{getStatusBadge(medicine.status)}</TableCell>
                        <TableCell>
                          {medicine.status === "low-stock" && (
                            <Badge variant="outline" className="text-orange-600">
                              Reorder
                            </Badge>
                          )}
                          {medicine.status === "expired" && (
                            <Badge variant="outline" className="text-red-600">
                              Remove
                            </Badge>
                          )}
                          {medicine.status === "expiring-soon" && (
                            <Badge variant="outline" className="text-yellow-600">
                              Discount
                            </Badge>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Alerts & Notifications */}
          <TabsContent value="alerts" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-orange-600">Low Stock Alerts</CardTitle>
                  <CardDescription>Medicines that need immediate restocking</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {lowStockItems.map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-gray-600">
                            Stock: {item.stock} / Min: {item.minStock}
                          </p>
                        </div>
                        <Badge className="bg-orange-100 text-orange-800">Urgent</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-yellow-600">Expiry Alerts</CardTitle>
                  <CardDescription>Medicines expiring within 30 days</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {expiringSoonItems.map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-gray-600">
                            Expires: {new Date(item.expiryDate).toLocaleDateString()}
                          </p>
                        </div>
                        <Badge className="bg-yellow-100 text-yellow-800">Soon</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-red-600">Expired Items</CardTitle>
                <CardDescription>Items that have passed their expiry date and need removal</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {expiredItems.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-gray-600">
                          Expired: {new Date(item.expiryDate).toLocaleDateString()}
                        </p>
                      </div>
                      <Badge className="bg-red-100 text-red-800">Remove</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Performance */}
          <TabsContent value="performance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Daily Transaction Volume</CardTitle>
                <CardDescription>Number of transactions processed each day</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    transactions: {
                      label: "Transactions",
                      color: "hsl(var(--chart-2))",
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={salesData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar dataKey="transactions" fill="var(--color-transactions)" />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Performance Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span>Best Sales Day:</span>
                    <span className="font-medium">₹21,400</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Highest Transactions:</span>
                    <span className="font-medium">78 transactions</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Most Sold Medicine:</span>
                    <span className="font-medium">Metformin 500mg</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Top Category:</span>
                    <span className="font-medium">Antidiabetic</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full bg-transparent" variant="outline" onClick={() => exportReport("sales")}>
                    <Download className="w-4 h-4 mr-2" />
                    Export Sales Report
                  </Button>
                  <Button className="w-full bg-transparent" variant="outline" onClick={() => exportReport("inventory")}>
                    <Download className="w-4 h-4 mr-2" />
                    Export Inventory Report
                  </Button>
                  <Button className="w-full bg-transparent" variant="outline" onClick={() => exportReport("alerts")}>
                    <Download className="w-4 h-4 mr-2" />
                    Export Alert Summary
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
