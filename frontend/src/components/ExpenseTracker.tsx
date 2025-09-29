"use client";

import { useState, useEffect, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

// PDF Generation Libraries
import jsPDF from "jspdf";
import autoTable from 'jspdf-autotable';

// Icons
import {
  PlusCircle,
  DollarSign,
  TrendingUp,
  Calendar,
  Edit3,
  Search,
  Wallet,
  PiggyBank,
  BarChart3,
  CheckCircle
} from "lucide-react";

// --- TYPE DEFINITIONS ---
interface Expense {
  id: string;
  category: string;
  amount: number;
  year: number;
  month: string;
  date: string;
}

interface MonthlyData {
  expenses: Expense[];
  totalExpenses: number;
  budget: number;
  savings: number;
}

interface ExpenseTrackerProps {
  userName: string;
  userEmail: string;
}

// --- MAIN COMPONENT ---
export default function ExpenseTracker({ userName, userEmail }: ExpenseTrackerProps) {
  // --- STATE MANAGEMENT ---
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [budgets, setBudgets] = useState<Record<string, number>>({});
  const [activeTab, setActiveTab] = useState("dashboard");
  const [formData, setFormData] = useState({
    category: "",
    amount: "",
    year: new Date().getFullYear().toString(),
    month: new Date().toLocaleString('default', { month: 'long' }),
    budget: ""
  });
  const [searchData, setSearchData] = useState({
    year: new Date().getFullYear().toString(),
    month: new Date().toLocaleString('default', { month: 'long' })
  });
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const { toast } = useToast();

  // --- LOCAL STORAGE PERSISTENCE ---
  useEffect(() => {
    const savedExpenses = localStorage.getItem('walletie-expenses');
    const savedBudgets = localStorage.getItem('walletie-budgets');
    if (savedExpenses) setExpenses(JSON.parse(savedExpenses));
    if (savedBudgets) setBudgets(JSON.parse(savedBudgets));
  }, []);

  useEffect(() => {
    localStorage.setItem('walletie-expenses', JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem('walletie-budgets', JSON.stringify(budgets));
  }, [budgets]);

  // --- CORE LOGIC FUNCTIONS ---
  const handleAddOrUpdateExpense = () => {
    if (!formData.category || !formData.amount || !formData.year || !formData.month) {
      toast({ title: "Missing Information", description: "Please fill all required fields.", variant: "destructive" });
      return;
    }

    if (editingExpense) {
      setExpenses(prev => prev.map(e =>
        e.id === editingExpense.id
          ? { ...e, category: formData.category, amount: parseFloat(formData.amount), year: parseInt(formData.year), month: formData.month }
          : e
      ));
      setEditingExpense(null);
      toast({ title: "Expense Updated", description: "Your expense has been successfully updated." });
    } else {
      const newExpense: Expense = {
        id: Date.now().toString(),
        category: formData.category,
        amount: parseFloat(formData.amount),
        year: parseInt(formData.year),
        month: formData.month,
        date: new Date().toLocaleDateString()
      };
      setExpenses(prev => [...prev, newExpense]);
      toast({ title: "Expense Added", description: `Added ${formData.category}: $${formData.amount}` });
    }
    setFormData(prev => ({ ...prev, category: "", amount: "" }));
  };

  const handleSetBudget = () => {
    if (!formData.budget || !formData.year || !formData.month) {
      toast({ title: "Missing Information", description: "Please provide a budget, year, and month.", variant: "destructive" });
      return;
    }
    const key = `${formData.year}-${formData.month}`;
    setBudgets(prev => ({ ...prev, [key]: parseFloat(formData.budget) }));
    setFormData(prev => ({ ...prev, budget: "" }));
    toast({ title: "Budget Set", description: `Budget for ${formData.month} ${formData.year} is set to $${formData.budget}` });
  };

  const getMonthlyData = (year: number, month: string): MonthlyData => {
    const monthlyExpenses = expenses.filter(e => e.year === year && e.month === month);
    const totalExpenses = monthlyExpenses.reduce((sum, e) => sum + e.amount, 0);
    const budget = budgets[`${year}-${month}`] || 0;
    const savings = budget - totalExpenses;
    return { expenses: monthlyExpenses, totalExpenses, budget, savings };
  };

  const handleEditClick = (expense: Expense) => {
    setEditingExpense(expense);
    setFormData({
      ...formData,
      category: expense.category,
      amount: expense.amount.toString(),
      year: expense.year.toString(),
      month: expense.month,
    });
    setActiveTab("add");
  };

  const cancelEdit = () => {
    setEditingExpense(null);
    setFormData(prev => ({ ...prev, category: "", amount: "" }));
  };

  // Download Detailed Report as PDF
  const downloadDetailedReport = () => {
    const currentData = getMonthlyData(parseInt(formData.year), formData.month);
    if (currentData.expenses.length === 0) {
      toast({
        title: "No Data Available",
        description: `There are no expenses to report for ${formData.month} ${formData.year}.`,
        variant: "destructive",
      });
      return;
    }

    toast({ title: "Generating Detailed Report...", description: "Please wait a moment." });

    const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });

    doc.setFontSize(20);
    doc.setFont("helvetica", "bold");
    doc.text("Walletie Pro - Expense Report", 14, 22);
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(100);
    doc.text(`Report for ${formData.month} ${formData.year}`, 14, 30);

    autoTable(doc, {
      startY: 40,
      head: [['Date', 'Category', 'Amount(Rs.)']],
      body: currentData.expenses.map(exp => [
        exp.date,
        exp.category,
        exp.amount.toFixed(2)
      ]),
      headStyles: {
        fillColor: '#3b82f6',
        textColor: '#ffffff',
        fontStyle: 'bold',
      },
      bodyStyles: {
        fillColor: '#f3f4f6',
      },
      columnStyles: {
        2: { halign: 'right' }
      }
    });

    const finalY = (doc as any).lastAutoTable.finalY;
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(0);
    doc.text(`Total Expenses: $${currentData.totalExpenses.toFixed(2)}`, 14, finalY + 15);

    doc.save(`Walletie_Report_${formData.month}_${formData.year}.pdf`);
  };

  // --- DATA DERIVATION ---
  const currentData = getMonthlyData(parseInt(formData.year), formData.month);
  const searchResults = searchData.year && searchData.month ? getMonthlyData(parseInt(searchData.year), searchData.month) : null;
  const years = [2023, 2024, 2025, 2026, 2027];
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const categories = ["Food", "Transport", "Entertainment", "Shopping", "Bills", "Health", "Other"];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Wallet className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-2xl font-bold">Walletie Pro</h1>
              <p className="text-sm text-muted-foreground">Your personal expense tracker</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-sm font-semibold text-primary-foreground">
                  {userName.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-medium">{userName}</p>
                <p className="text-xs text-muted-foreground">{userEmail}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="p-6 max-w-7xl mx-auto space-y-6">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="dashboard" className="flex items-center gap-2"><BarChart3 className="w-4 h-4" /> Dashboard</TabsTrigger>
            <TabsTrigger value="add" className="flex items-center gap-2"><PlusCircle className="w-4 h-4" /> Add/Edit Expense</TabsTrigger>
            <TabsTrigger value="budget" className="flex items-center gap-2"><PiggyBank className="w-4 h-4" /> Budget</TabsTrigger>
            <TabsTrigger value="search" className="flex items-center gap-2"><Search className="w-4 h-4" /> Search</TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <StatsCard title="Total Expenses" value={`₹ ${currentData.totalExpenses.toFixed(2)}`} icon={<DollarSign />} variant="expense" />
              <StatsCard title="Monthly Budget" value={`₹ ${currentData.budget.toFixed(2)}`} icon={<Wallet />} variant="primary" />
              <StatsCard title="Savings" value={`₹ ${currentData.savings.toFixed(2)}`} icon={<TrendingUp />} variant="success" />
            </div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" /> {formData.month} {formData.year} Expenses
                  </div>
                  {currentData.expenses.length > 0 && (
                    <Button onClick={downloadDetailedReport} size="sm" variant="outline">Download Report</Button>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent id="current-expense-list">
                {currentData.expenses.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">No expenses recorded for this month.</p>
                ) : (
                  <div className="space-y-3">
                    {currentData.expenses.map(expense => (
                      <ExpenseItem key={expense.id} expense={expense} onEdit={() => handleEditClick(expense)} />
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Add/Edit Expense Tab */}
          <TabsContent value="add">
            <Card>
              <CardHeader><CardTitle>{editingExpense ? "Edit Expense" : "Add New Expense"}</CardTitle></CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="year">Year</Label>
                    <select id="year" value={formData.year} onChange={e => setFormData(prev => ({ ...prev, year: e.target.value }))} className="w-full mt-1 border rounded-md px-3 py-2 bg-background text-foreground">
                      {years.map(yr => <option key={yr} value={yr}>{yr}</option>)}
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="month">Month</Label>
                    <select id="month" value={formData.month} onChange={e => setFormData(prev => ({ ...prev, month: e.target.value }))} className="w-full mt-1 border rounded-md px-3 py-2 bg-background text-foreground">
                      {months.map(m => <option key={m} value={m}>{m}</option>)}
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="category">Category</Label>
                    <Input id="category" list="category-options" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} placeholder="e.g., Food, Transport" />
                    <datalist id="category-options">
                      {categories.map(cat => <option key={cat} value={cat} />)}
                    </datalist>
                  </div>
                  <div>
                    <Label htmlFor="amount">Amount (₹)</Label>
                    <Input id="amount" type="number" step="0.01" value={formData.amount} onChange={e => setFormData({ ...formData, amount: e.target.value })} placeholder="100.00" />
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Button onClick={handleAddOrUpdateExpense} className="flex-1">{editingExpense ? "Update Expense" : "Add Expense"}</Button>
                  {editingExpense && <Button onClick={cancelEdit} variant="outline">Cancel Edit</Button>}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Budget Tab */}
          <TabsContent value="budget">
            <Card>
              <CardHeader><CardTitle>Set Monthly Budget</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="budget-year">Year</Label>
                    <select id="budget-year" value={formData.year} onChange={e => setFormData(prev => ({ ...prev, year: e.target.value }))} className="w-full mt-1 border rounded-md px-3 py-2 bg-background text-foreground">
                      {years.map(yr => <option key={yr} value={yr}>{yr}</option>)}
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="budget-month">Month</Label>
                    <select id="budget-month" value={formData.month} onChange={e => setFormData(prev => ({ ...prev, month: e.target.value }))} className="w-full mt-1 border rounded-md px-3 py-2 bg-background text-foreground">
                      {months.map(m => <option key={m} value={m}>{m}</option>)}
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="budget-amount">Budget Amount (₹)</Label>
                    <Input id="budget-amount" type="number" step="0.01" value={formData.budget} onChange={e => setFormData({ ...formData, budget: e.target.value })} placeholder="1500.00" />
                  </div>
                </div>
                <Button
                  onClick={handleSetBudget}
                  size="lg"
                  className="w-full text-base font-semibold text-white transition-all duration-300 ease-in-out bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg shadow-md hover:shadow-lg hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500"
                >
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle className="w-5 h-5" />
                    <span>Set & Confirm Budget</span>
                  </div>
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Search Tab */}
          <TabsContent value="search">
            <Card>
              <CardHeader><CardTitle>Search Expenses</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="search-year">Year</Label>
                    <select id="search-year" value={searchData.year} onChange={e => setSearchData({ ...searchData, year: e.target.value })} className="w-full mt-1 border rounded-md px-3 py-2 bg-background text-foreground">
                      {years.map(yr => <option key={yr} value={yr}>{yr}</option>)}
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="search-month">Month</Label>
                    <select id="search-month" value={searchData.month} onChange={e => setSearchData({ ...searchData, month: e.target.value })} className="w-full mt-1 border rounded-md px-3 py-2 bg-background text-foreground">
                      {months.map(m => <option key={m} value={m}>{m}</option>)}
                    </select>
                  </div>
                </div>
                {searchResults && (
                  <div className="pt-4">
                    <h3 className="font-semibold mb-4">Results for {searchData.month} {searchData.year}</h3>
                    {searchResults.expenses.length === 0 ? (
                      <p className="text-muted-foreground text-center py-8">No expenses found for this period.</p>
                    ) : (
                      <div className="space-y-3">
                        {searchResults.expenses.map(expense => (
                          <ExpenseItem key={expense.id} expense={expense} />
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

// --- SUB-COMPONENTS ---
function StatsCard({ title, value, icon, variant = "primary" }: { title: string; value: string; icon: ReactNode; variant?: "primary" | "success" | "expense" }) {
  const variantClasses = {
    primary: "bg-blue-500",
    success: "bg-green-500",
    expense: "bg-red-500"
  };

  return (
    <Card>
      <CardContent className="p-6 flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold">{value}</p>
        </div>
        <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white ${variantClasses[variant]}`}>
          {icon}
        </div>
      </CardContent>
    </Card>
  );
}

function ExpenseItem({ expense, onEdit }: { expense: Expense; onEdit?: () => void }) {
  return (
    <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-semibold text-sm">
          {expense.category.charAt(0).toUpperCase()}
        </div>
        <div>
          <p className="font-medium text-foreground">{expense.category}</p>
          <p className="text-sm text-muted-foreground">{expense.date}</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Badge variant="secondary">₹ {expense.amount.toFixed(2)}</Badge>
        {onEdit && (
          <Button onClick={onEdit} size="icon" variant="ghost" className="h-8 w-8">
            <Edit3 className="w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  );
}