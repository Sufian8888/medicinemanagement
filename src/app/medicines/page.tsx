"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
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
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Pill, Search, Plus, Edit, Eye, AlertTriangle, ArrowLeft, Filter } from "lucide-react"

interface Medicine {
  id: string
  name: string
  category: string
  manufacturer: string
  batchNumber: string
  expiryDate: string
  stock: number
  minStock: number
  price: number
  mrp: number
  description: string
  status: "active" | "low-stock" | "expired"
}

export default function MedicinesPage() {
  const [medicines, setMedicines] = useState<Medicine[]>([])
  const [filteredMedicines, setFilteredMedicines] = useState<Medicine[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [selectedMedicine, setSelectedMedicine] = useState<Medicine | null>(null)
  const [isEditMode, setIsEditMode] = useState(false)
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
        expiryDate: "2025-12-31",
        stock: 5,
        minStock: 10,
        price: 2.5,
        mrp: 3.0,
        description: "Pain relief and fever reducer",
        status: "low-stock",
      },
      {
        id: "2",
        name: "Amoxicillin 250mg",
        category: "Antibiotic",
        manufacturer: "XYZ Labs",
        batchNumber: "AMX002",
        expiryDate: "2025-08-15",
        stock: 50,
        minStock: 20,
        price: 8.75,
        mrp: 10.0,
        description: "Broad-spectrum antibiotic",
        status: "active",
      },
      {
        id: "3",
        name: "Aspirin 75mg",
        category: "Analgesic",
        manufacturer: "DEF Pharma",
        batchNumber: "ASP003",
        expiryDate: "2024-06-30",
        stock: 25,
        minStock: 15,
        price: 1.25,
        mrp: 1.5,
        description: "Low-dose aspirin for heart health",
        status: "expired",
      },
      {
        id: "4",
        name: "Omeprazole 20mg",
        category: "Antacid",
        manufacturer: "GHI Pharma",
        batchNumber: "OME004",
        expiryDate: "2026-03-20",
        stock: 75,
        minStock: 30,
        price: 5.5,
        mrp: 6.5,
        description: "Proton pump inhibitor for acid reflux",
        status: "active",
      },
      {
        id: "5",
        name: "Metformin 500mg",
        category: "Antidiabetic",
        manufacturer: "JKL Labs",
        batchNumber: "MET005",
        expiryDate: "2025-11-10",
        stock: 100,
        minStock: 40,
        price: 3.25,
        mrp: 4.0,
        description: "Type 2 diabetes medication",
        status: "active",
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

  // Filter medicines based on search and filters
  useEffect(() => {
    const filtered = medicines.filter((medicine) => {
      const matchesSearch =
        medicine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        medicine.manufacturer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        medicine.batchNumber.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesCategory = categoryFilter === "all" || medicine.category === categoryFilter
      const matchesStatus = statusFilter === "all" || medicine.status === statusFilter

      return matchesSearch && matchesCategory && matchesStatus
    })
    setFilteredMedicines(filtered)
  }, [medicines, searchTerm, categoryFilter, statusFilter])

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800">Active</Badge>
      case "low-stock":
        return <Badge className="bg-orange-100 text-orange-800">Low Stock</Badge>
      case "expired":
        return <Badge className="bg-red-100 text-red-800">Expired</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const categories = ["all", "Analgesic", "Antibiotic", "Antacid", "Antidiabetic"]
  const statuses = ["all", "active", "low-stock", "expired"]

  const handleAddMedicine = (formData: FormData) => {
    const newMedicine: Medicine = {
      id: Date.now().toString(),
      name: formData.get("name") as string,
      category: formData.get("category") as string,
      manufacturer: formData.get("manufacturer") as string,
      batchNumber: formData.get("batchNumber") as string,
      expiryDate: formData.get("expiryDate") as string,
      stock: Number.parseInt(formData.get("stock") as string),
      minStock: Number.parseInt(formData.get("minStock") as string),
      price: Number.parseFloat(formData.get("price") as string),
      mrp: Number.parseFloat(formData.get("mrp") as string),
      description: formData.get("description") as string,
      status: "active",
    }

    setMedicines([...medicines, newMedicine])
    setIsAddDialogOpen(false)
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
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Pill className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">Medicine Management</h1>
            </div>

            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700">
                  <Plus className="w-4 h-4" />
                  <span>Add Medicine</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Add New Medicine</DialogTitle>
                  <DialogDescription>Enter the details for the new medicine</DialogDescription>
                </DialogHeader>
                <form action={handleAddMedicine} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Medicine Name</Label>
                      <Input id="name" name="name" placeholder="e.g., Paracetamol 500mg" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="category">Category</Label>
                      <Select name="category" required>
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Analgesic">Analgesic</SelectItem>
                          <SelectItem value="Antibiotic">Antibiotic</SelectItem>
                          <SelectItem value="Antacid">Antacid</SelectItem>
                          <SelectItem value="Antidiabetic">Antidiabetic</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="manufacturer">Manufacturer</Label>
                      <Input id="manufacturer" name="manufacturer" placeholder="e.g., ABC Pharma" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="batchNumber">Batch Number</Label>
                      <Input id="batchNumber" name="batchNumber" placeholder="e.g., PAR001" required />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="expiryDate">Expiry Date</Label>
                      <Input id="expiryDate" name="expiryDate" type="date" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="stock">Current Stock</Label>
                      <Input id="stock" name="stock" type="number" placeholder="100" required />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="minStock">Min Stock Level</Label>
                      <Input id="minStock" name="minStock" type="number" placeholder="20" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="price">Purchase Price (₹)</Label>
                      <Input id="price" name="price" type="number" step="0.01" placeholder="5.50" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="mrp">MRP (₹)</Label>
                      <Input id="mrp" name="mrp" type="number" step="0.01" placeholder="6.50" required />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea id="description" name="description" placeholder="Brief description of the medicine" />
                  </div>

                  <div className="flex justify-end space-x-2">
                    <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                      Add Medicine
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters and Search */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Filter className="w-5 h-5" />
              <span>Search & Filter</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search medicines..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category === "all" ? "All Categories" : category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  {statuses.map((status) => (
                    <SelectItem key={status} value={status}>
                      {status === "all" ? "All Status" : status.charAt(0).toUpperCase() + status.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <div className="text-sm text-gray-600 flex items-center">
                Showing {filteredMedicines.length} of {medicines.length} medicines
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Medicines Table */}
        <Card>
          <CardHeader>
            <CardTitle>Medicine Inventory</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Medicine Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Manufacturer</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Expiry</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredMedicines.map((medicine) => (
                  <TableRow key={medicine.id}>
                    <TableCell className="font-medium">{medicine.name}</TableCell>
                    <TableCell>{medicine.category}</TableCell>
                    <TableCell>{medicine.manufacturer}</TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <span>{medicine.stock}</span>
                        {medicine.stock <= medicine.minStock && <AlertTriangle className="w-4 h-4 text-orange-500" />}
                      </div>
                    </TableCell>
                    <TableCell>₹{medicine.price.toFixed(2)}</TableCell>
                    <TableCell>{new Date(medicine.expiryDate).toLocaleDateString()}</TableCell>
                    <TableCell>{getStatusBadge(medicine.status)}</TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Button size="sm" variant="outline">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Edit className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
