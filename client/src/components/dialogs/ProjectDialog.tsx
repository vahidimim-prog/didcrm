import { useState, useEffect } from "react";
import { Project } from "@/lib/store";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface ProjectDialogProps {
  project: Project | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (project: Project) => void;
}

export function ProjectDialog({ project, open, onOpenChange, onSave }: ProjectDialogProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<Project['status']>('active');
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (project) {
      setTitle(project.title);
      setDescription(project.description);
      setStatus(project.status);
      setStartDate(project.startDate);
      setEndDate(project.endDate);
      setErrors({});
    } else {
      setTitle("");
      setDescription("");
      setStatus('active');
      setStartDate("");
      setEndDate("");
      setErrors({});
    }
  }, [project, open]);

  const handleSave = () => {
    const newErrors: Record<string, string> = {};
    if (!title.trim()) newErrors.title = "عنوان الزامی است";
    if (!description.trim()) newErrors.description = "توضیح الزامی است";
    if (!startDate) newErrors.startDate = "تاریخ شروع الزامی است";
    if (!endDate) newErrors.endDate = "تاریخ پایان الزامی است";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSave({
      id: project?.id || 'p-' + Date.now(),
      title,
      description,
      status,
      startDate,
      endDate
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md bg-card border-white/10 text-white">
        <DialogHeader>
          <DialogTitle>{project ? 'ویرایش پروژه' : 'پروژه جدید'}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label className="text-slate-300">عنوان پروژه</Label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-black/20 border-white/10 text-white mt-1"
              placeholder="نام پروژه"
            />
            {errors.title && <p className="text-xs text-rose-500 mt-1">{errors.title}</p>}
          </div>

          <div>
            <Label className="text-slate-300">توضیح</Label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="bg-black/20 border-white/10 text-white mt-1"
              placeholder="توضیح پروژه"
            />
            {errors.description && <p className="text-xs text-rose-500 mt-1">{errors.description}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-slate-300">تاریخ شروع</Label>
              <Input
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="bg-black/20 border-white/10 text-white mt-1"
                placeholder="1403-10-01"
                dir="ltr"
              />
              {errors.startDate && <p className="text-xs text-rose-500 mt-1">{errors.startDate}</p>}
            </div>
            <div>
              <Label className="text-slate-300">تاریخ پایان</Label>
              <Input
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="bg-black/20 border-white/10 text-white mt-1"
                placeholder="1403-12-01"
                dir="ltr"
              />
              {errors.endDate && <p className="text-xs text-rose-500 mt-1">{errors.endDate}</p>}
            </div>
          </div>

          <div>
            <Label className="text-slate-300">وضعیت</Label>
            <Select value={status} onValueChange={(v: any) => setStatus(v)}>
              <SelectTrigger className="bg-black/20 border-white/10 text-white mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-card border-white/10 text-white">
                <SelectItem value="active">فعال</SelectItem>
                <SelectItem value="completed">تکمیل‌شده</SelectItem>
                <SelectItem value="on_hold">معلق</SelectItem>
              </SelectContent>
            </Select>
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
