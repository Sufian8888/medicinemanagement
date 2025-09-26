"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import {
  Settings,
  ArrowLeft,
  Store,
  Users,
  CreditCard,
  Package,
  Bell,
  Shield,
  Save,
  Plus,
  Edit,
  Trash2,
  Download,
  Upload,
  Key,
  Database,
} from "lucide-react"

interface User {
  id: string
  name: string
  email: string
  role: "admin" | "manager" | "cashier"
  status: "active" | "inactive"
  lastLogin: string
}

interface StoreSettings {
  name: string
  address: string
  phone: string
  email: string
  license: string
  gst: string
  logo: string
}

interface BillingSettings {
  taxRate: number
  currency: string
  invoicePrefix: string
  paymentMethods: string[]
  printAfterSale: boolean
  emailInvoices: boolean
}

interface StockSettings {
  defaultMinStock: number
  expiryAlertDays: number
  autoReorder: boolean
  lowStockAlert: boolean
}

interface NotificationSettings {
  emailNotifications: boolean
  smsNotifications: boolean
  pushNotifications: boolean
  dailyReports: boolean
  weeklyReports: boolean
}

export default function SettingsPage() {
  const [users, setUsers] = useState<User[]>([])
  const [storeSettings, setStoreSettings] = useState<StoreSettings>({
    name: "PharmaPOS Store",
    address: "123 Medical Street, Healthcare City, HC 12345",
    phone: "+1 (555) 123-4567",
    email: "info@pharmapos.com",
    license: "PH-2024-001",
    gst: "GST123456789",
    logo: "",
  })
  const [billingSettings, setBillingSettings] = useState<BillingSettings>({
    taxRate: 18,
    currency: "INR",
    invoicePrefix: "INV",
    paymentMethods: ["cash", "card", "upi"],
    printAfterSale: true,
    emailInvoices: false,
  })
  const [stockSettings, setStockSettings] = useState<StockSettings>({
    defaultMinStock: 10,
    expiryAlertDays: 30,
    autoReorder: false,
    lowStockAlert: true,
  })
  const [notificationSettings, setNotificationSettings] = useState<NotificationSettings>({
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    dailyReports: true,
    weeklyReports: false,
  })
  const [isAddUserDialogOpen, setIsAddUserDialogOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const router = useRouter()

  // Sample users data
  useEffect(() => {
    const sampleUsers: User[] = [
      {
        id: "1",
        name: "Admin User",
        email: "admin@gmail.com",
        role: "admin",
        status: "active",
        lastLogin: "2024-01-21T10:30:00Z",
      },
      {
        id: "2",
        name: "John Manager",
        email: "john@pharmapos.com",
        role: "manager",
        status: "active",
        lastLogin: "2024-01-20T15:45:00Z",
      },
      {
        id: "3",
        name: "Sarah Cashier",
        email: "sarah@pharmapos.com",
        role: "cashier",
        status: "active",
        lastLogin: "2024-01-21T09:15:00Z",
      },
      {
        id: "4",
        name: "Mike Assistant",
        email: "mike@pharmapos.com",
        role: "cashier",
        status: "inactive",
        lastLogin: "2024-01-18T14:20:00Z",
      },
    ]
    setUsers(sampleUsers)
  }, [])

  // Check authentication
  useEffect(() => {
    const isAuthenticated = localStorage.getItem("isAuthenticated")
    if (!isAuthenticated) {
      router.push("/")
    }
  }, [router])

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "admin":
        return <Badge className="bg-red-100 text-red-800">Admin</Badge>
      case "manager":
        return <Badge className="bg-blue-100 text-blue-800">Manager</Badge>
      case "cashier":
        return <Badge className="bg-green-100 text-green-800">Cashier</Badge>
      default:
        return <Badge variant="secondary">{role}</Badge>
    }
  }

  const getStatusBadge = (status: string) => {
    return status === "active" ? (
      <Badge className="bg-green-100 text-green-800">Active</Badge>
    ) : (
      <Badge className="bg-gray-100 text-gray-800">Inactive</Badge>
    )
  }

  const formatLastLogin = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString() + " " + new Date(timestamp).toLocaleTimeString()
  }

  const saveSettings = (section: string) => {
    console.log("[v0] Saving settings for:", section)
    alert(`${section} settings saved successfully!`)
  }

  const addUser = (formData: FormData) => {
    const newUser: User = {
      id: Date.now().toString(),
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      role: formData.get("role") as "admin" | "manager" | "cashier",
      status: "active",
      lastLogin: new Date().toISOString(),
    }
    setUsers([...users, newUser])
    setIsAddUserDialogOpen(false)
  }

  const deleteUser = (id: string) => {
    if (confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter((user) => user.id !== id))
    }
  }

  const exportSettings = () => {
    const settings = {
      store: storeSettings,
      billing: billingSettings,
      stock: stockSettings,
      notifications: notificationSettings,
    }
    console.log("[v0] Exporting settings:", settings)
    alert("Settings exported successfully!")
  }

  const importSettings = () => {
    console.log("[v0] Importing settings...")
    alert("Settings import functionality would be implemented here")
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
              <div className="w-8 h-8 bg-gray-600 rounded-lg flex items-center justify-center">
                <Settings className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">Settings Management</h1>
            </div>

            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm" onClick={exportSettings}>
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button variant="outline" size="sm" onClick={importSettings}>
                <Upload className="w-4 h-4 mr-2" />
                Import
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="store" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="store" className="flex items-center space-x-2">
              <Store className="w-4 h-4" />
              <span>Store</span>
            </TabsTrigger>
            <TabsTrigger value="users" className="flex items-center space-x-2">
              <Users className="w-4 h-4" />
              <span>Users</span>
            </TabsTrigger>
            <TabsTrigger value="billing" className="flex items-center space-x-2">
              <CreditCard className="w-4 h-4" />
              <span>Billing</span>
            </TabsTrigger>
            <TabsTrigger value="stock" className="flex items-center space-x-2">
              <Package className="w-4 h-4" />
              <span>Stock</span>
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex items-center space-x-2">
              <Bell className="w-4 h-4" />
              <span>Notifications</span>
            </TabsTrigger>
            <TabsTrigger value="security" className="flex items-center space-x-2">
              <Shield className="w-4 h-4" />
              <span>Security</span>
            </TabsTrigger>
          </TabsList>

          {/* Store Settings */}
          <TabsContent value="store">
            <Card>
              <CardHeader>
                <CardTitle>Store Information</CardTitle>
                <CardDescription>Configure your pharmacy store details and business information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="storeName">Store Name</Label>
                    <Input
                      id="storeName"
                      value={storeSettings.name}
                      onChange={(e) => setStoreSettings({ ...storeSettings, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="storePhone">Phone Number</Label>
                    <Input
                      id="storePhone"
                      value={storeSettings.phone}
                      onChange={(e) => setStoreSettings({ ...storeSettings, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="storeAddress">Address</Label>
                  <Textarea
                    id="storeAddress"
                    value={storeSettings.address}
                    onChange={(e) => setStoreSettings({ ...storeSettings, address: e.target.value })}
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="storeEmail">Email</Label>
                    <Input
                      id="storeEmail"
                      type="email"
                      value={storeSettings.email}
                      onChange={(e) => setStoreSettings({ ...storeSettings, email: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="storeLicense">License Number</Label>
                    <Input
                      id="storeLicense"
                      value={storeSettings.license}
                      onChange={(e) => setStoreSettings({ ...storeSettings, license: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="storeGST">GST Number</Label>
                  <Input
                    id="storeGST"
                    value={storeSettings.gst}
                    onChange={(e) => setStoreSettings({ ...storeSettings, gst: e.target.value })}
                  />
                </div>

                <Separator />

                <div className="flex justify-end">
                  <Button onClick={() => saveSettings("Store")} className="bg-blue-600 hover:bg-blue-700">
                    <Save className="w-4 h-4 mr-2" />
                    Save Store Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* User Management */}
          <TabsContent value="users">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>User Management</CardTitle>
                    <CardDescription>Manage user accounts, roles, and permissions</CardDescription>
                  </div>
                  <Dialog open={isAddUserDialogOpen} onOpenChange={setIsAddUserDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="bg-blue-600 hover:bg-blue-700">
                        <Plus className="w-4 h-4 mr-2" />
                        Add User
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add New User</DialogTitle>
                        <DialogDescription>
                          Create a new user account with appropriate role and permissions
                        </DialogDescription>
                      </DialogHeader>
                      <form action={addUser} className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="userName">Full Name</Label>
                          <Input id="userName" name="name" placeholder="Enter full name" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="userEmail">Email</Label>
                          <Input id="userEmail" name="email" type="email" placeholder="Enter email address" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="userRole">Role</Label>
                          <Select name="role" required>
                            <SelectTrigger>
                              <SelectValue placeholder="Select role" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="admin">Admin</SelectItem>
                              <SelectItem value="manager">Manager</SelectItem>
                              <SelectItem value="cashier">Cashier</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="flex justify-end space-x-2">
                          <Button type="button" variant="outline" onClick={() => setIsAddUserDialogOpen(false)}>
                            Cancel
                          </Button>
                          <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                            Add User
                          </Button>
                        </div>
                      </form>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Last Login</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell className="font-medium">{user.name}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>{getRoleBadge(user.role)}</TableCell>
                        <TableCell>{getStatusBadge(user.status)}</TableCell>
                        <TableCell>{formatLastLogin(user.lastLogin)}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Button size="sm" variant="outline">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => deleteUser(user.id)}>
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Billing Settings */}
          <TabsContent value="billing">
            <Card>
              <CardHeader>
                <CardTitle>Billing Configuration</CardTitle>
                <CardDescription>Configure tax rates, payment methods, and invoice settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="taxRate">Tax Rate (%)</Label>
                    <Input
                      id="taxRate"
                      type="number"
                      value={billingSettings.taxRate}
                      onChange={(e) => setBillingSettings({ ...billingSettings, taxRate: Number(e.target.value) })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="currency">Currency</Label>
                    <Select
                      value={billingSettings.currency}
                      onValueChange={(value) => setBillingSettings({ ...billingSettings, currency: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="INR">INR (₹)</SelectItem>
                        <SelectItem value="USD">USD ($)</SelectItem>
                        <SelectItem value="EUR">EUR (€)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="invoicePrefix">Invoice Prefix</Label>
                    <Input
                      id="invoicePrefix"
                      value={billingSettings.invoicePrefix}
                      onChange={(e) => setBillingSettings({ ...billingSettings, invoicePrefix: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <Label>Payment Methods</Label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {["cash", "card", "upi", "cheque"].map((method) => (
                      <div key={method} className="flex items-center space-x-2">
                        <Switch
                          checked={billingSettings.paymentMethods.includes(method)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setBillingSettings({
                                ...billingSettings,
                                paymentMethods: [...billingSettings.paymentMethods, method],
                              })
                            } else {
                              setBillingSettings({
                                ...billingSettings,
                                paymentMethods: billingSettings.paymentMethods.filter((m) => m !== method),
                              })
                            }
                          }}
                        />
                        <Label className="capitalize">{method}</Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <Label>Invoice Options</Label>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Switch
                        checked={billingSettings.printAfterSale}
                        onCheckedChange={(checked) =>
                          setBillingSettings({ ...billingSettings, printAfterSale: checked })
                        }
                      />
                      <Label>Auto-print invoice after sale</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch
                        checked={billingSettings.emailInvoices}
                        onCheckedChange={(checked) =>
                          setBillingSettings({ ...billingSettings, emailInvoices: checked })
                        }
                      />
                      <Label>Email invoices to customers</Label>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="flex justify-end">
                  <Button onClick={() => saveSettings("Billing")} className="bg-blue-600 hover:bg-blue-700">
                    <Save className="w-4 h-4 mr-2" />
                    Save Billing Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Stock Settings */}
          <TabsContent value="stock">
            <Card>
              <CardHeader>
                <CardTitle>Stock Management Rules</CardTitle>
                <CardDescription>Configure inventory rules, alerts, and automation settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="defaultMinStock">Default Minimum Stock Level</Label>
                    <Input
                      id="defaultMinStock"
                      type="number"
                      value={stockSettings.defaultMinStock}
                      onChange={(e) => setStockSettings({ ...stockSettings, defaultMinStock: Number(e.target.value) })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="expiryAlertDays">Expiry Alert Days</Label>
                    <Input
                      id="expiryAlertDays"
                      type="number"
                      value={stockSettings.expiryAlertDays}
                      onChange={(e) => setStockSettings({ ...stockSettings, expiryAlertDays: Number(e.target.value) })}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <Label>Automation Settings</Label>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Switch
                        checked={stockSettings.autoReorder}
                        onCheckedChange={(checked) => setStockSettings({ ...stockSettings, autoReorder: checked })}
                      />
                      <Label>Auto-reorder when stock is low</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch
                        checked={stockSettings.lowStockAlert}
                        onCheckedChange={(checked) => setStockSettings({ ...stockSettings, lowStockAlert: checked })}
                      />
                      <Label>Send low stock alerts</Label>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="flex justify-end">
                  <Button onClick={() => saveSettings("Stock")} className="bg-blue-600 hover:bg-blue-700">
                    <Save className="w-4 h-4 mr-2" />
                    Save Stock Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notification Settings */}
          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>Configure how and when you receive notifications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <Label>Notification Channels</Label>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Switch
                        checked={notificationSettings.emailNotifications}
                        onCheckedChange={(checked) =>
                          setNotificationSettings({ ...notificationSettings, emailNotifications: checked })
                        }
                      />
                      <Label>Email notifications</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch
                        checked={notificationSettings.smsNotifications}
                        onCheckedChange={(checked) =>
                          setNotificationSettings({ ...notificationSettings, smsNotifications: checked })
                        }
                      />
                      <Label>SMS notifications</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch
                        checked={notificationSettings.pushNotifications}
                        onCheckedChange={(checked) =>
                          setNotificationSettings({ ...notificationSettings, pushNotifications: checked })
                        }
                      />
                      <Label>Push notifications</Label>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <Label>Report Frequency</Label>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Switch
                        checked={notificationSettings.dailyReports}
                        onCheckedChange={(checked) =>
                          setNotificationSettings({ ...notificationSettings, dailyReports: checked })
                        }
                      />
                      <Label>Daily sales reports</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch
                        checked={notificationSettings.weeklyReports}
                        onCheckedChange={(checked) =>
                          setNotificationSettings({ ...notificationSettings, weeklyReports: checked })
                        }
                      />
                      <Label>Weekly summary reports</Label>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="flex justify-end">
                  <Button onClick={() => saveSettings("Notifications")} className="bg-blue-600 hover:bg-blue-700">
                    <Save className="w-4 h-4 mr-2" />
                    Save Notification Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Security Settings */}
          <TabsContent value="security">
            <Card>
              <CardHeader>
                <CardTitle>Security & Backup</CardTitle>
                <CardDescription>Manage security settings, backups, and system maintenance</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center space-x-2">
                        <Key className="w-5 h-5" />
                        <span>Password Policy</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <Switch defaultChecked />
                        <Label>Require strong passwords</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch defaultChecked />
                        <Label>Force password change every 90 days</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch />
                        <Label>Two-factor authentication</Label>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center space-x-2">
                        <Database className="w-5 h-5" />
                        <span>Data Backup</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <Switch defaultChecked />
                        <Label>Auto backup daily</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch defaultChecked />
                        <Label>Cloud backup enabled</Label>
                      </div>
                      <Button variant="outline" className="w-full bg-transparent">
                        <Download className="w-4 h-4 mr-2" />
                        Download Backup
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">System Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <Label>Version:</Label>
                        <p>PharmaPOS v2.1.0</p>
                      </div>
                      <div>
                        <Label>Last Backup:</Label>
                        <p>January 21, 2024 - 02:00 AM</p>
                      </div>
                      <div>
                        <Label>Database Size:</Label>
                        <p>45.2 MB</p>
                      </div>
                      <div>
                        <Label>Uptime:</Label>
                        <p>15 days, 8 hours</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Separator />

                <div className="flex justify-end">
                  <Button onClick={() => saveSettings("Security")} className="bg-blue-600 hover:bg-blue-700">
                    <Save className="w-4 h-4 mr-2" />
                    Save Security Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
