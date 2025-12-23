import { useState } from "react";
import { useStore } from "@/lib/store";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Plus, Edit, Trash2 } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { EmployeeDialog } from "@/components/dialogs/EmployeeDialog";

export default function Employees() {
  const { users, addUser, updateUser, deleteUser } = useStore();
  const [selectedEmployee, setSelectedEmployee] = useState<any>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSave = (employee: any) => {
    if (selectedEmployee) {
      updateUser(employee);
    } else {
      addUser(employee);
    }
    setSelectedEmployee(null);
  };

  const handleDelete = (id: string) => {
    if (confirm("آیا مطمئن هستید؟")) {
      deleteUser(id);
    }
  };

  const handleEdit = (employee: any) => {
    setSelectedEmployee(employee);
    setIsDialogOpen(true);
  };

  const handleAdd = () => {
    setSelectedEmployee(null);
    setIsDialogOpen(true);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">کارمندان</h1>
        <Button className="bg-primary text-background hover:bg-primary/90 w-full sm:w-auto" onClick={handleAdd}>
          <Plus className="ml-2 h-4 w-4" /> اضافه کردن کارمند
        </Button>
      </div>

      <Card className="glass-panel border-white/5 bg-card/50">
        <CardHeader>
           <CardTitle className="text-white text-lg">اعضای تیم</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="w-full overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-white/5 hover:bg-transparent">
                  <TableHead className="text-slate-400 text-xs sm:text-sm">کاربر</TableHead>
                  <TableHead className="text-slate-400 text-xs sm:text-sm">نقش</TableHead>
                  <TableHead className="text-slate-400 text-xs sm:text-sm">موقعیت</TableHead>
                  <TableHead className="text-slate-400 text-xs sm:text-sm">وضعیت</TableHead>
                  <TableHead className="text-left text-slate-400 text-xs sm:text-sm">عملیات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id} className="border-white/5 hover:bg-white/5 transition-colors">
                    <TableCell className="font-medium text-white">
                      <div className="flex items-center gap-2 min-w-0">
                        <Avatar className="h-8 w-8 flex-shrink-0">
                          <AvatarImage src={user.avatar} />
                          <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <div className="font-semibold text-xs sm:text-sm truncate">{user.name}</div>
                          <div className="text-xs text-slate-500 truncate">{user.email}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-slate-300 capitalize text-xs sm:text-sm">{user.role === 'admin' ? 'مدیر' : 'کارمند'}</TableCell>
                    <TableCell className="text-slate-300 text-xs sm:text-sm">{user.position}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20 text-xs">فعال</Badge>
                    </TableCell>
                    <TableCell className="text-left flex gap-1 flex-shrink-0">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-slate-400 hover:text-white" onClick={() => handleEdit(user)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-rose-400 hover:text-rose-500" onClick={() => handleDelete(user.id)}>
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

      <EmployeeDialog
        employee={selectedEmployee}
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onSave={handleSave}
      />
    </div>
  );
}
