"use client"

import { Button } from "./components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./components/ui/card"
import { FileText, Users, DollarSign, Clock, Plus, Download, Eye } from "lucide-react"
import Link from "next/link"
import { useInvoiceStore } from "./lib/store"

export default function Dashboard() {
  const { invoices, clients } = useInvoiceStore()

  const totalRevenue = invoices.reduce((sum, invoice) => sum + invoice.total, 0)
  const pendingInvoices = invoices.filter((inv) => inv.status === "pending").length
  const recentInvoices = invoices.slice(-3).reverse()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">📄 DocuMentor</h1>
          <p className="text-lg text-gray-600">AI-Powered Document Generator for Freelancers</p>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-4">
            <Link href="/invoices/new">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                <Plus className="mr-2 h-5 w-5" />
                Create Invoice
              </Button>
            </Link>
            <Link href="/invoices">
              <Button variant="outline" size="lg">
                <FileText className="mr-2 h-5 w-5" />
                View All Invoices
              </Button>
            </Link>
            <Link href="/clients">
              <Button variant="outline" size="lg">
                <Users className="mr-2 h-5 w-5" />
                Manage Clients
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${totalRevenue.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">From {invoices.length} invoices</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Invoices</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{pendingInvoices}</div>
              <p className="text-xs text-muted-foreground">Awaiting payment</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Clients</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{clients.length}</div>
              <p className="text-xs text-muted-foreground">Active clients</p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Invoices */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Invoices</CardTitle>
            <CardDescription>Your latest invoice activity</CardDescription>
          </CardHeader>
          <CardContent>
            {recentInvoices.length === 0 ? (
              <div className="text-center py-8">
                <FileText className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <p className="text-gray-500 mb-4">No invoices yet</p>
                <Link href="/invoices/new">
                  <Button>Create Your First Invoice</Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {recentInvoices.map((invoice) => (
                  <div key={invoice.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h4 className="font-medium">{invoice.clientName}</h4>
                      <p className="text-sm text-gray-500">
                        Invoice #{invoice.invoiceNumber} • {invoice.date}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="font-medium">${invoice.total.toFixed(2)}</p>
                        <p
                          className={`text-sm ${
                            invoice.status === "paid"
                              ? "text-green-600"
                              : invoice.status === "pending"
                                ? "text-yellow-600"
                                : "text-red-600"
                          }`}
                        >
                          {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Coming Soon Features */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-4">Coming Soon</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: "Project Proposals", icon: "📋", desc: "AI-assisted proposals" },
              { name: "Contracts", icon: "📝", desc: "Legal document templates" },
              { name: "NDAs", icon: "🔒", desc: "Non-disclosure agreements" },
              { name: "Project Briefs", icon: "📊", desc: "Detailed project outlines" },
            ].map((feature) => (
              <Card key={feature.name} className="opacity-60">
                <CardHeader className="text-center">
                  <div className="text-3xl mb-2">{feature.icon}</div>
                  <CardTitle className="text-sm">{feature.name}</CardTitle>
                  <CardDescription className="text-xs">{feature.desc}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
