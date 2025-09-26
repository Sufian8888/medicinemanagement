"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  ShoppingCart,
  Search,
  Plus,
  Minus,
  Trash2,
  ArrowLeft,
  Receipt,
  Printer,
  CreditCard,
  Banknote,
  Calculator,
} from "lucide-react"

interface Medicine {
  id: string
  name: string
  category: string
  manufacturer: string
  batchNumber: string
  stock: number
  price: number
  mrp: number
}

interface CartItem extends Medicine {
  quantity: number
  total: number
}

interface Customer {
  name: string
  phone: string
  address: string
}

export default function POSPage() {
  const [medicines, setMedicines] = useState<Medicine[]>([])
  const [filteredMedicines, setFilteredMedicines] = useState<Medicine[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [cart, setCart] = useState<CartItem[]>([])
  const [customer, setCustomer] = useState<Customer>({ name: "", phone: "", address: "" })
  const [discount, setDiscount] = useState(0)
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "card">("cash")
  const [isInvoiceDialogOpen, setIsInvoiceDialogOpen] = useState(false)
  const [invoiceNumber, setInvoiceNumber] = useState("")
  const router = useRouter()

  // Sample medicine data
  useEffect(() => {
    const sampleMedicines: Medicine[] = [
      {
        id: "1",
        name: "Paracetamol 500mg",
        category: "Analgesic",
        manufacturer: "ABC Pharma",
        batchNumber: "PAR001",
        stock: 50,
        price: 2.5,
        mrp: 3.0,
      },
      {
        id: "2",
        name: "Amoxicillin 250mg",
        category: "Antibiotic",
        manufacturer: "XYZ Labs",
        batchNumber: "AMX002",
        stock: 30,
        price: 8.75,
        mrp: 10.0,
      },
      {
        id: "3",
        name: "Omeprazole 20mg",
        category: "Antacid",
        manufacturer: "GHI Pharma",
        batchNumber: "OME004",
        stock: 75,
        price: 5.5,
        mrp: 6.5,
      },
      {
        id: "4",
        name: "Metformin 500mg",
        category: "Antidiabetic",
        manufacturer: "JKL Labs",
        batchNumber: "MET005",
        stock: 100,
        price: 3.25,
        mrp: 4.0,
      },
      {
        id: "5",
        name: "Cetirizine 10mg",
        category: "Antihistamine",
        manufacturer: "MNO Pharma",
        batchNumber: "CET006",
        stock: 60,
        price: 1.75,
        mrp: 2.25,
      },
    ]
    setMedicines(sampleMedicines)
    setFilteredMedicines(sampleMedicines)
  }, [])

  // Check authentication
  useEffect(() => {
    const isAuthenticated = localStorage.getItem("isAuthenticated")
    if (!isAuthenticated) {
      router.push("/")
    }
  }, [router])

  // Filter medicines based on search
  useEffect(() => {
    const filtered = medicines.filter(
      (medicine) =>
        medicine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        medicine.manufacturer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        medicine.batchNumber.toLowerCase().includes(searchTerm.toLowerCase()),
    )
    setFilteredMedicines(filtered)
  }, [medicines, searchTerm])

  const addToCart = (medicine: Medicine) => {
    const existingItem = cart.find((item) => item.id === medicine.id)

    if (existingItem) {
      if (existingItem.quantity < medicine.stock) {
        setCart(
          cart.map((item) =>
            item.id === medicine.id
              ? { ...item, quantity: item.quantity + 1, total: (item.quantity + 1) * item.mrp }
              : item,
          ),
        )
      }
    } else {
      setCart([...cart, { ...medicine, quantity: 1, total: medicine.mrp }])
    }
  }

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity === 0) {
      removeFromCart(id)
      return
    }

    const medicine = medicines.find((m) => m.id === id)
    if (medicine && newQuantity <= medicine.stock) {
      setCart(
        cart.map((item) => (item.id === id ? { ...item, quantity: newQuantity, total: newQuantity * item.mrp } : item)),
      )
    }
  }

  const removeFromCart = (id: string) => {
    setCart(cart.filter((item) => item.id !== id))
  }

  const calculateSubtotal = () => {
    return cart.reduce((sum, item) => sum + item.total, 0)
  }

  const calculateTax = () => {
    return calculateSubtotal() * 0.18 // 18% GST
  }

  const calculateDiscount = () => {
    return calculateSubtotal() * (discount / 100)
  }

  const calculateTotal = () => {
    return calculateSubtotal() + calculateTax() - calculateDiscount()
  }

  const generateInvoice = () => {
    const invoiceNum = `INV-${Date.now()}`
    setInvoiceNumber(invoiceNum)
    setIsInvoiceDialogOpen(true)
  }

  const completeSale = () => {
    // Here you would typically save the sale to database
    console.log("[v0] Sale completed:", {
      invoiceNumber,
      customer,
      cart,
      total: calculateTotal(),
      paymentMethod,
    })

    // Reset the form
    setCart([])
    setCustomer({ name: "", phone: "", address: "" })
    setDiscount(0)
    setIsInvoiceDialogOpen(false)

    // Show success message or redirect
    alert("Sale completed successfully!")
  }

  const printInvoice = () => {
    window.print()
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
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                <ShoppingCart className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">Point of Sale</h1>
            </div>

            <div className="flex items-center space-x-4">
              <Badge variant="secondary" className="text-sm">
                Cart: {cart.length} items
              </Badge>
              <Badge className="text-sm bg-green-100 text-green-800">Total: ₹{calculateTotal().toFixed(2)}</Badge>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Medicine Selection */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Search className="w-5 h-5" />
                  <span>Select Medicines</span>
                </CardTitle>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search medicines by name, manufacturer, or batch..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </CardHeader>
              <CardContent>
                <div className="max-h-96 overflow-y-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Medicine</TableHead>
                        <TableHead>Stock</TableHead>
                        <TableHead>MRP</TableHead>
                        <TableHead>Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredMedicines.map((medicine) => (
                        <TableRow key={medicine.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{medicine.name}</p>
                              <p className="text-sm text-gray-500">{medicine.manufacturer}</p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant={medicine.stock < 10 ? "destructive" : "secondary"}>{medicine.stock}</Badge>
                          </TableCell>
                          <TableCell>₹{medicine.mrp.toFixed(2)}</TableCell>
                          <TableCell>
                            <Button
                              size="sm"
                              onClick={() => addToCart(medicine)}
                              disabled={medicine.stock === 0}
                              className="bg-green-600 hover:bg-green-700"
                            >
                              <Plus className="w-4 h-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Cart and Billing */}
          <div className="space-y-6">
            {/* Customer Information */}
            <Card>
              <CardHeader>
                <CardTitle>Customer Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="customerName">Name</Label>
                  <Input
                    id="customerName"
                    placeholder="Customer name"
                    value={customer.name}
                    onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="customerPhone">Phone</Label>
                  <Input
                    id="customerPhone"
                    placeholder="Phone number"
                    value={customer.phone}
                    onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="customerAddress">Address</Label>
                  <Input
                    id="customerAddress"
                    placeholder="Address (optional)"
                    value={customer.address}
                    onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Cart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Shopping Cart</span>
                  <Badge variant="secondary">{cart.length} items</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {cart.length === 0 ? (
                  <p className="text-gray-500 text-center py-4">Cart is empty</p>
                ) : (
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex-1">
                          <p className="font-medium text-sm">{item.name}</p>
                          <p className="text-xs text-gray-500">₹{item.mrp.toFixed(2)} each</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            <Minus className="w-3 h-3" />
                          </Button>
                          <span className="w-8 text-center text-sm">{item.quantity}</span>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                          <Button size="sm" variant="destructive" onClick={() => removeFromCart(item.id)}>
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Bill Summary */}
            {cart.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Calculator className="w-5 h-5" />
                    <span>Bill Summary</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span>₹{calculateSubtotal().toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>GST (18%):</span>
                      <span>₹{calculateTax().toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Discount (%):</span>
                      <Input
                        type="number"
                        value={discount}
                        onChange={(e) => setDiscount(Number(e.target.value))}
                        className="w-20 text-right"
                        min="0"
                        max="100"
                      />
                    </div>
                    <div className="flex justify-between text-red-600">
                      <span>Discount Amount:</span>
                      <span>-₹{calculateDiscount().toFixed(2)}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total:</span>
                      <span>₹{calculateTotal().toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label>Payment Method</Label>
                    <div className="flex space-x-2">
                      <Button
                        variant={paymentMethod === "cash" ? "default" : "outline"}
                        onClick={() => setPaymentMethod("cash")}
                        className="flex-1"
                      >
                        <Banknote className="w-4 h-4 mr-2" />
                        Cash
                      </Button>
                      <Button
                        variant={paymentMethod === "card" ? "default" : "outline"}
                        onClick={() => setPaymentMethod("card")}
                        className="flex-1"
                      >
                        <CreditCard className="w-4 h-4 mr-2" />
                        Card
                      </Button>
                    </div>
                  </div>

                  <Button
                    onClick={generateInvoice}
                    className="w-full bg-green-600 hover:bg-green-700"
                    disabled={!customer.name || !customer.phone}
                  >
                    <Receipt className="w-4 h-4 mr-2" />
                    Generate Invoice
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>

      {/* Invoice Dialog */}
      <Dialog open={isInvoiceDialogOpen} onOpenChange={setIsInvoiceDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Invoice Preview</DialogTitle>
            <DialogDescription>Review the invoice before completing the sale</DialogDescription>
          </DialogHeader>

          <div className="space-y-6" id="invoice-content">
            {/* Invoice Header */}
            <div className="text-center border-b pb-4">
              <h2 className="text-2xl font-bold">PharmaPOS</h2>
              <p className="text-gray-600">Pharmacy Management System</p>
              <p className="text-sm text-gray-500">Invoice #{invoiceNumber}</p>
              <p className="text-sm text-gray-500">Date: {new Date().toLocaleDateString()}</p>
            </div>

            {/* Customer Details */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h3 className="font-semibold mb-2">Bill To:</h3>
                <p>{customer.name}</p>
                <p>{customer.phone}</p>
                {customer.address && <p>{customer.address}</p>}
              </div>
              <div>
                <h3 className="font-semibold mb-2">Payment Method:</h3>
                <p className="capitalize">{paymentMethod}</p>
              </div>
            </div>

            {/* Items Table */}
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item</TableHead>
                  <TableHead>Qty</TableHead>
                  <TableHead>Rate</TableHead>
                  <TableHead>Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {cart.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>{item.name}</TableCell>
                    <TableCell>{item.quantity}</TableCell>
                    <TableCell>₹{item.mrp.toFixed(2)}</TableCell>
                    <TableCell>₹{item.total.toFixed(2)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {/* Totals */}
            <div className="border-t pt-4">
              <div className="flex justify-end">
                <div className="w-64 space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>₹{calculateSubtotal().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>GST (18%):</span>
                    <span>₹{calculateTax().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-red-600">
                    <span>Discount:</span>
                    <span>-₹{calculateDiscount().toFixed(2)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total:</span>
                    <span>₹{calculateTotal().toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={printInvoice}>
              <Printer className="w-4 h-4 mr-2" />
              Print
            </Button>
            <Button onClick={completeSale} className="bg-green-600 hover:bg-green-700">
              Complete Sale
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
