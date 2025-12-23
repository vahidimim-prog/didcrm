import { useState } from "react";
import { useStore } from "@/lib/store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, ArrowDownRight, DollarSign, Download, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Finance() {
  const { financials, addFinancial, deleteFinancial } = useStore();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newRecord, setNewRecord] = useState({ type: 'income', amount: '', date: '', description: '' });

  const totalIncome = financials.filter(f => f.type === 'income').reduce((acc, curr) => acc + curr.amount, 0);
  const totalCost = financials.filter(f => f.type !== 'income').reduce((acc, curr) => acc + curr.amount, 0);
  const balance = totalIncome - totalCost;

  const handleAddRecord = () => {
    if (newRecord.amount && newRecord.date && newRecord.description) {
      addFinancial({
        id: 'f-' + Date.now(),
        type: newRecord.type as any,
        amount: parseInt(newRecord.amount),
        date: newRecord.date,
        description: newRecord.description
      });
      setNewRecord({ type: 'income', amount: '', date: '', description: '' });
      setShowAddForm(false);
    }
  };

  const formatToman = (num: number) => {
    return num.toLocaleString() + ' تومان';
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">مالی</h1>
        <Button variant="outline" className="border-white/10 text-white hover:bg-white/5 w-full sm:w-auto">
          <Download className="ml-2 h-4 w-4" /> خروجی گزارش
        </Button>
      </div>

      <div className="grid gap-3 sm:gap-4 grid-cols-1 md:grid-cols-3">
        <Card className="glass-panel border-white/5 bg-emerald-500/10">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs sm:text-sm font-medium text-emerald-200">کل درآمد</CardTitle>
            <ArrowUpRight className="h-4 w-4 text-emerald-500 flex-shrink-0" />
          </CardHeader>
          <CardContent>
            <div className="text-lg sm:text-xl font-bold text-emerald-500 truncate">{formatToman(totalIncome)}</div>
          </CardContent>
        </Card>
        <Card className="glass-panel border-white/5 bg-rose-500/10">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs sm:text-sm font-medium text-rose-200">کل هزینه‌ها</CardTitle>
            <ArrowDownRight className="h-4 w-4 text-rose-500 flex-shrink-0" />
          </CardHeader>
          <CardContent>
            <div className="text-lg sm:text-xl font-bold text-rose-500 truncate">{formatToman(totalCost)}</div>
          </CardContent>
        </Card>
        <Card className="glass-panel border-white/5 bg-primary/10">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs sm:text-sm font-medium text-blue-200">تراز خالص</CardTitle>
            <DollarSign className="h-4 w-4 text-primary flex-shrink-0" />
          </CardHeader>
          <CardContent>
            <div className={`text-lg sm:text-xl font-bold truncate ${balance >= 0 ? 'text-primary' : 'text-rose-500'}`}>{formatToman(balance)}</div>
          </CardContent>
        </Card>
      </div>

      <Card className="glass-panel border-white/5 bg-card/50">
        <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0">
           <CardTitle className="text-white text-lg">تراکنش‌های اخیر</CardTitle>
           <Button size="sm" className="bg-primary text-background hover:bg-primary/90 w-full sm:w-auto" onClick={() => setShowAddForm(!showAddForm)}>
             <Plus className="h-4 w-4 ml-1" /> اضافه کردن
           </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {showAddForm && (
            <div className="p-3 sm:p-4 border border-white/10 rounded-lg bg-black/20 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <select
                  value={newRecord.type}
                  onChange={(e) => setNewRecord({...newRecord, type: e.target.value})}
                  className="bg-black/20 border border-white/10 text-white rounded px-2 py-1 text-sm"
                >
                  <option value="income">درآمد</option>
                  <option value="salary">دستمزد</option>
                  <option value="cost">هزینه</option>
                </select>
                <input
                  value={newRecord.amount}
                  onChange={(e) => setNewRecord({...newRecord, amount: e.target.value})}
                  type="number"
                  placeholder="مبلغ"
                  className="bg-black/20 border border-white/10 text-white rounded px-2 py-1 text-sm"
                />
              </div>
              <input
                value={newRecord.date}
                onChange={(e) => setNewRecord({...newRecord, date: e.target.value})}
                type="text"
                placeholder="تاریخ (1403-10-01)"
                className="w-full bg-black/20 border border-white/10 text-white rounded px-2 py-1 text-sm"
                dir="ltr"
              />
              <input
                value={newRecord.description}
                onChange={(e) => setNewRecord({...newRecord, description: e.target.value})}
                type="text"
                placeholder="توضیح"
                className="w-full bg-black/20 border border-white/10 text-white rounded px-2 py-1 text-sm"
              />
              <div className="flex gap-2">
                <Button size="sm" onClick={handleAddRecord} className="bg-primary text-background">ذخیره</Button>
                <Button size="sm" variant="ghost" onClick={() => setShowAddForm(false)}>لغو</Button>
              </div>
            </div>
          )}

          <div className="w-full overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-white/5 hover:bg-transparent">
                  <TableHead className="text-slate-400 text-xs sm:text-sm">توضیحات</TableHead>
                  <TableHead className="text-slate-400 text-xs sm:text-sm">نوع</TableHead>
                  <TableHead className="text-slate-400 text-xs sm:text-sm">تاریخ</TableHead>
                  <TableHead className="text-left text-slate-400 text-xs sm:text-sm">مبلغ</TableHead>
                  <TableHead className="w-10"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {financials.map((record) => (
                  <TableRow key={record.id} className="border-white/5 hover:bg-white/5 transition-colors">
                    <TableCell className="font-medium text-white text-xs sm:text-sm truncate">{record.description}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`text-xs ${
                        record.type === 'income' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 
                        record.type === 'salary' ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' : 
                        'bg-rose-500/10 text-rose-500 border-rose-500/20'
                      }`}>
                        {record.type === 'income' ? 'درآمد' : record.type === 'salary' ? 'دستمزد' : 'هزینه'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-slate-400 text-xs sm:text-sm" dir="ltr">{record.date}</TableCell>
                    <TableCell className={`text-left font-mono text-xs sm:text-sm ${record.type === 'income' ? 'text-emerald-500' : 'text-rose-500'}`}>
                      {record.type === 'income' ? '+' : '-'}{formatToman(record.amount)}
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm" onClick={() => deleteFinancial(record.id)} className="text-rose-400 hover:text-rose-500 h-8 w-8 p-0">
                        <Trash2 className="h-4 w-4" />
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
  );
}
