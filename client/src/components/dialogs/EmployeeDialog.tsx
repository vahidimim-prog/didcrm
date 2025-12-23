import { useState, useEffect } from "react";
import { User } from "@/lib/store";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface EmployeeDialogProps {
  employee: User | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (employee: User) => void;
}

export function EmployeeDialog({ employee, open, onOpenChange, onSave }: EmployeeDialogProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [position, setPosition] = useState("");
  const [role, setRole] = useState<'admin' | 'employee'>('employee');
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (employee) {
      setName(employee.name);
      setEmail(employee.email);
      setPosition(employee.position);
      setRole(employee.role);
      setPassword("");
      setErrors({});
    } else {
      setName("");
      setEmail("");
      setPosition("");
      setRole('employee');
      setPassword("");
      setErrors({});
    }
  }, [employee, open]);

  const handleSave = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = "نام الزامی است";
    if (!email.trim()) newErrors.email = "ایمیل الزامی است";
    if (!position.trim()) newErrors.position = "موقعیت الزامی است";
    if (!employee && !password) newErrors.password = "رمز عبور الزامی است";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSave({
      id: employee?.id || 'u-' + Date.now(),
      name,
      email,
      position,
      role,
      password: password || employee?.password || 'user',
      avatar: employee?.avatar
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md bg-card border-white/10 text-white">
        <DialogHeader>
          <DialogTitle>{employee ? 'ویرایش کارمند' : 'کارمند جدید'}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label className="text-slate-300">نام</Label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-black/20 border-white/10 text-white mt-1"
              placeholder="نام کامل"
            />
            {errors.name && <p className="text-xs text-rose-500 mt-1">{errors.name}</p>}
          </div>

          <div>
            <Label className="text-slate-300">ایمیل</Label>
            <Input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-black/20 border-white/10 text-white mt-1"
              placeholder="email@example.com"
              dir="ltr"
            />
            {errors.email && <p className="text-xs text-rose-500 mt-1">{errors.email}</p>}
          </div>

          <div>
            <Label className="text-slate-300">موقعیت</Label>
            <Input
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              className="bg-black/20 border-white/10 text-white mt-1"
              placeholder="عنوان موقعیت"
            />
            {errors.position && <p className="text-xs text-rose-500 mt-1">{errors.position}</p>}
          </div>

          <div>
            <Label className="text-slate-300">نقش</Label>
            <Select value={role} onValueChange={(v: any) => setRole(v)}>
              <SelectTrigger className="bg-black/20 border-white/10 text-white mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-card border-white/10 text-white">
                <SelectItem value="employee">کارمند</SelectItem>
                <SelectItem value="admin">مدیر</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {(!employee) && (
            <div>
              <Label className="text-slate-300">رمز عبور</Label>
              <Input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                className="bg-black/20 border-white/10 text-white mt-1"
                placeholder="رمز عبور"
                dir="ltr"
              />
              {errors.password && <p className="text-xs text-rose-500 mt-1">{errors.password}</p>}
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)} className="text-slate-400 hover:text-white">لغو</Button>
          <Button onClick={handleSave} className="bg-primary text-background hover:bg-primary/90">ذخیره</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
