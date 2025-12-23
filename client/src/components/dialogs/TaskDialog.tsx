import { useState, useEffect } from "react";
import { Task, useStore } from "@/lib/store";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface TaskDialogProps {
  task: Task | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (task: Task) => void;
}

export function TaskDialog({ task, open, onOpenChange, onSave }: TaskDialogProps) {
  const { projects, users } = useStore();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [projectId, setProjectId] = useState("");
  const [assigneeId, setAssigneeId] = useState("");
  const [priority, setPriority] = useState<Task['priority']>('medium');
  const [deadline, setDeadline] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description);
      setProjectId(task.projectId);
      setAssigneeId(task.assigneeId);
      setPriority(task.priority);
      setDeadline(task.deadline);
      setErrors({});
    } else {
      setTitle("");
      setDescription("");
      setProjectId(projects[0]?.id || "");
      setAssigneeId(users.find(u => u.role === 'employee')?.id || "");
      setPriority('medium');
      setDeadline("");
      setErrors({});
    }
  }, [task, open, projects, users]);

  const handleSave = () => {
    const newErrors: Record<string, string> = {};
    if (!title.trim()) newErrors.title = "عنوان الزامی است";
    if (!description.trim()) newErrors.description = "توضیح الزامی است";
    if (!projectId) newErrors.projectId = "انتخاب پروژه الزامی است";
    if (!assigneeId) newErrors.assigneeId = "انتخاب کارمند الزامی است";
    if (!deadline) newErrors.deadline = "سررسید الزامی است";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSave({
      id: task?.id || 't-' + Date.now(),
      title,
      description,
      projectId,
      assigneeId,
      priority,
      deadline,
      status: task?.status || 'todo',
      dependencyIds: task?.dependencyIds || []
    });
    onOpenChange(false);
  };

  const employees = users.filter(u => u.role === 'employee');

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md bg-card border-white/10 text-white max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{task ? 'ویرایش وظیفه' : 'وظیفه جدید'}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label className="text-slate-300">عنوان</Label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-black/20 border-white/10 text-white mt-1"
              placeholder="عنوان وظیفه"
            />
            {errors.title && <p className="text-xs text-rose-500 mt-1">{errors.title}</p>}
          </div>

          <div>
            <Label className="text-slate-300">توضیح</Label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="bg-black/20 border-white/10 text-white mt-1"
              placeholder="توضیح وظیفه"
            />
            {errors.description && <p className="text-xs text-rose-500 mt-1">{errors.description}</p>}
          </div>

          <div>
            <Label className="text-slate-300">پروژه</Label>
            <Select value={projectId} onValueChange={setProjectId}>
              <SelectTrigger className="bg-black/20 border-white/10 text-white mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-card border-white/10 text-white">
                {projects.map(p => (
                  <SelectItem key={p.id} value={p.id}>{p.title}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.projectId && <p className="text-xs text-rose-500 mt-1">{errors.projectId}</p>}
          </div>

          <div>
            <Label className="text-slate-300">واگذار شده به</Label>
            <Select value={assigneeId} onValueChange={setAssigneeId}>
              <SelectTrigger className="bg-black/20 border-white/10 text-white mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-card border-white/10 text-white">
                {employees.map(e => (
                  <SelectItem key={e.id} value={e.id}>{e.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.assigneeId && <p className="text-xs text-rose-500 mt-1">{errors.assigneeId}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-slate-300">اولویت</Label>
              <Select value={priority} onValueChange={(v: any) => setPriority(v)}>
                <SelectTrigger className="bg-black/20 border-white/10 text-white mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-card border-white/10 text-white">
                  <SelectItem value="low">پایین</SelectItem>
                  <SelectItem value="medium">متوسط</SelectItem>
                  <SelectItem value="high">بالا</SelectItem>
                  <SelectItem value="urgent">فوری</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-slate-300">سررسید</Label>
              <Input
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="bg-black/20 border-white/10 text-white mt-1"
                placeholder="1403-10-15"
                dir="ltr"
              />
              {errors.deadline && <p className="text-xs text-rose-500 mt-1">{errors.deadline}</p>}
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)} className="text-slate-400 hover:text-white">لغو</Button>
          <Button onClick={handleSave} className="bg-primary text-background hover:bg-primary/90">ذخیره</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
