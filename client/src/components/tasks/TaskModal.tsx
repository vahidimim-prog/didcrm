import { useState, useEffect } from "react";
import { useStore, Task } from "@/lib/store";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns-jalali";

interface TaskModalProps {
  task: Task | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function TaskModal({ task, open, onOpenChange }: TaskModalProps) {
  const { updateTask, tasks, users } = useStore();
  
  const [status, setStatus] = useState<Task['status']>('todo');
  const [note, setNote] = useState("");
  const [link, setLink] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (task) {
      setStatus(task.status);
      setNote(task.completionNote || "");
      setLink(task.completionLink || "");
      setError("");
    }
  }, [task]);

  if (!task) return null;

  const dependencies = task.dependencyIds.map(id => tasks.find(t => t.id === id)).filter(Boolean);
  const pendingDependencies = dependencies.filter(d => d?.status !== 'done');
  const isBlocked = pendingDependencies.length > 0;

  const assignee = users.find(u => u.id === task.assigneeId);

  const getPriorityLabel = (p: string) => {
    switch(p) {
      case 'urgent': return 'فوری';
      case 'high': return 'بالا';
      case 'medium': return 'متوسط';
      case 'low': return 'پایین';
      default: return p;
    }
  };

  const getStatusLabel = (s: string) => {
    switch(s) {
      case 'todo': return 'انتظار';
      case 'in_progress': return 'در حال انجام';
      case 'review': return 'بررسی';
      case 'done': return 'تکمیل‌شده';
      default: return s;
    }
  };

  const handleSave = () => {
    if (status !== task.status) {
      // Mandatory description for any status change
      if (!note.trim()) {
        setError("توضیح برای تغییر وضعیت الزامی است.");
        return;
      }
      // Mandatory link for completion
      if (status === 'done' && !link.trim()) {
         setError("لینک خروجی نهایی برای تکمیل الزامی است.");
         return;
      }
    }

    updateTask({
      ...task,
      status,
      completionNote: note,
      completionLink: link
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-card border-white/10 text-white">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 capitalize">
              {getPriorityLabel(task.priority)}
            </Badge>
            {isBlocked && (
              <Badge variant="destructive" className="bg-rose-500/10 text-rose-500 border-rose-500/20">
                مسدود
              </Badge>
            )}
          </div>
          <DialogTitle className="text-2xl font-bold">{task.title}</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-4">
          <div className="md:col-span-2 space-y-6">
            <div>
              <Label className="text-slate-400">توضیح</Label>
              <p className="text-sm mt-1 text-slate-200">{task.description}</p>
            </div>

            {dependencies.length > 0 && (
              <div>
                <Label className="text-slate-400">وابستگی‌ها</Label>
                <div className="space-y-2 mt-2">
                  {dependencies.map(dep => (
                    <div key={dep?.id} className={`p-2 rounded border text-sm flex justify-between items-center ${dep?.status === 'done' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' : 'bg-rose-500/10 border-rose-500/20 text-rose-400'}`}>
                      <span>{dep?.title}</span>
                      <span className="text-xs uppercase">{getStatusLabel(dep?.status || 'todo')}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            <div className="space-y-4 pt-4 border-t border-white/10">
               <Label className="text-slate-200">به‌روزرسانی وضعیت</Label>
               <Select 
                 value={status} 
                 onValueChange={(v: any) => setStatus(v)}
                 disabled={isBlocked && status !== 'done' && status !== task.status}
               >
                 <SelectTrigger className="bg-black/20 border-white/10 text-white">
                   <SelectValue />
                 </SelectTrigger>
                 <SelectContent className="bg-card border-white/10 text-white">
                   <SelectItem value="todo">انتظار</SelectItem>
                   <SelectItem value="in_progress" disabled={isBlocked}>در حال انجام</SelectItem>
                   <SelectItem value="review" disabled={isBlocked}>بررسی</SelectItem>
                   <SelectItem value="done" disabled={isBlocked}>تکمیل‌شده</SelectItem>
                 </SelectContent>
               </Select>
               {isBlocked && <p className="text-xs text-rose-400">وظیفه توسط وابستگی‌ها مسدود است.</p>}
            </div>

            {(status !== task.status || status === 'done') && (
              <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
                <div>
                  <Label className="text-slate-200">
                    یادداشت به‌روزرسانی وضعیت <span className="text-rose-500">*</span>
                  </Label>
                  <Textarea 
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="توضیح دهید که چه کاری انجام شده است..."
                    className="bg-black/20 border-white/10 text-white mt-1"
                  />
                </div>
                
                {status === 'done' && (
                   <div>
                    <Label className="text-slate-200">
                      لینک خروجی نهایی <span className="text-rose-500">*</span>
                    </Label>
                    <Input 
                      value={link}
                      onChange={(e) => setLink(e.target.value)}
                      placeholder="https://drive.google.com/..."
                      className="bg-black/20 border-white/10 text-white mt-1"
                      dir="ltr"
                    />
                  </div>
                )}
              </div>
            )}

            {error && <p className="text-sm text-rose-500 font-medium">{error}</p>}
          </div>

          <div className="space-y-6">
            <div className="p-4 rounded-lg bg-white/5 border border-white/5 space-y-3">
              <div>
                <Label className="text-xs text-slate-500">سررسید</Label>
                <p className="text-sm font-medium" dir="ltr">{format(new Date(task.deadline), 'd MMMM yyyy')}</p>
              </div>
              <div>
                <Label className="text-xs text-slate-500">اولویت</Label>
                <p className="text-sm font-medium">{getPriorityLabel(task.priority)}</p>
              </div>
              <div>
                <Label className="text-xs text-slate-500">واگذار شده به</Label>
                <div className="flex items-center gap-2 mt-1">
                   <div className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs">{assignee?.name.charAt(0)}</div>
                   <span className="text-sm">{assignee?.name}</span>
                </div>
              </div>
              <div>
                <Label className="text-xs text-slate-500">وضعیت</Label>
                <p className="text-sm font-medium mt-1">{getStatusLabel(task.status)}</p>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)} className="text-slate-400 hover:text-white">لغو</Button>
          <Button onClick={handleSave} className="bg-primary text-background hover:bg-primary/90">ذخیره تغییرات</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
