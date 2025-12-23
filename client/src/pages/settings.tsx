import { useState } from "react";
import { useStore } from "@/lib/store";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Mail, MessageSquare, CheckCircle2, AlertCircle } from "lucide-react";
import { toast } from "sonner";

export default function Settings() {
  const { user, addNotification } = useStore();
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);
  const [taskAssignments, setTaskAssignments] = useState(true);
  const [projectUpdates, setProjectUpdates] = useState(true);
  const [deadlineReminders, setDeadlineReminders] = useState(true);
  
  const [phoneNumber, setPhoneNumber] = useState("");
  const [showPhoneInput, setShowPhoneInput] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleSaveSettings = async () => {
    setIsSaving(true);
    
    // Simulate save delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Add success notification
    addNotification({
      title: "تنظیمات ذخیره‌شد",
      message: "تنظیمات اطلاعیات شما با موفقیت به‌روزرسانی شد",
      type: "success",
      read: false
    });

    setIsSaving(false);
    toast.success("تنظیمات با موفقیت ذخیره شد");
  };

  const handleTestNotification = async (type: 'email' | 'sms') => {
    if (type === 'sms' && !phoneNumber) {
      toast.error("لطفاً شماره تلفن خود را وارد کنید");
      return;
    }

    addNotification({
      title: `تست ${type === 'email' ? 'ایمیل' : 'پیامک'} ارسال شد`,
      message: `پیام تست به ${type === 'email' ? user?.email : phoneNumber} ارسال شد`,
      type: "success",
      read: false
    });

    toast.success(`پیام تست برای ${type === 'email' ? 'ایمیل' : 'پیامک'} ارسال شد`);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-4xl">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white">تنظیمات</h1>
        <p className="text-slate-400 mt-1 text-sm sm:text-base">مدیریت تفضیلات اطلاعیات و پروفایل</p>
      </div>

      {/* Profile Section */}
      <Card className="glass-panel border-white/5 bg-card/50">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
            پروفایل شما
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-3 sm:p-4 bg-white/5 rounded-lg border border-white/5">
              <p className="text-xs text-slate-400">نام</p>
              <p className="text-white font-medium mt-1">{user?.name}</p>
            </div>
            <div className="p-3 sm:p-4 bg-white/5 rounded-lg border border-white/5">
              <p className="text-xs text-slate-400">نقش</p>
              <p className="text-white font-medium mt-1">{user?.role === 'admin' ? 'مدیر' : 'کارمند'}</p>
            </div>
            <div className="p-3 sm:p-4 bg-white/5 rounded-lg border border-white/5">
              <p className="text-xs text-slate-400">موقعیت</p>
              <p className="text-white font-medium mt-1">{user?.position}</p>
            </div>
            <div className="p-3 sm:p-4 bg-white/5 rounded-lg border border-white/5">
              <p className="text-xs text-slate-400">ایمیل</p>
              <p className="text-white font-medium mt-1 truncate">{user?.email}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notification Channels */}
      <Card className="glass-panel border-white/5 bg-card/50">
        <CardHeader>
          <CardTitle className="text-white">کانال‌های اطلاعیات</CardTitle>
          <CardDescription className="text-slate-400">انتخاب روش‌های دریافت اطلاعیات</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Email Notifications */}
          <div className="p-4 border border-white/5 rounded-lg bg-white/5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3 flex-1">
                <Mail className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="text-white font-semibold">اطلاعیات ایمیل</h4>
                  <p className="text-sm text-slate-400 mt-1">دریافت اطلاعیات از طریق ایمیل</p>
                  <Badge variant="outline" className="mt-2 bg-emerald-500/10 text-emerald-500 border-emerald-500/20">
                    {user?.email}
                  </Badge>
                </div>
              </div>
              <Switch 
                checked={emailNotifications} 
                onCheckedChange={setEmailNotifications}
                data-testid="switch-email-notifications"
              />
            </div>
          </div>

          {/* SMS Notifications */}
          <div className="p-4 border border-white/5 rounded-lg bg-white/5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3 flex-1">
                <MessageSquare className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="text-white font-semibold">اطلاعیات پیامک</h4>
                  <p className="text-sm text-slate-400 mt-1">دریافت اطلاعیات فوری از طریق پیامک</p>
                  {smsNotifications && (
                    <Input
                      type="tel"
                      placeholder="شماره تلفن (09...)"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className="mt-3 bg-black/20 border-white/10 text-white placeholder-slate-600"
                      dir="ltr"
                      data-testid="input-phone-number"
                    />
                  )}
                </div>
              </div>
              <Switch 
                checked={smsNotifications}
                onCheckedChange={setSmsNotifications}
                data-testid="switch-sms-notifications"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notification Preferences */}
      <Card className="glass-panel border-white/5 bg-card/50">
        <CardHeader>
          <CardTitle className="text-white">تنظیمات اطلاعیات</CardTitle>
          <CardDescription className="text-slate-400">انتخاب نوع اطلاعیاتی که می‌خواهید دریافت کنید</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Task Assignments */}
          <div className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/5">
            <div>
              <h4 className="text-white font-medium">واگذاری وظایف جدید</h4>
              <p className="text-xs text-slate-400 mt-1">دریافت اطلاع هنگام واگذاری وظیفه جدید</p>
            </div>
            <Switch 
              checked={taskAssignments}
              onCheckedChange={setTaskAssignments}
              data-testid="switch-task-assignments"
            />
          </div>

          {/* Project Updates */}
          <div className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/5">
            <div>
              <h4 className="text-white font-medium">بروزرسانی پروژه‌ها</h4>
              <p className="text-xs text-slate-400 mt-1">دریافت اطلاع هنگام تغییرات در پروژه‌ها</p>
            </div>
            <Switch 
              checked={projectUpdates}
              onCheckedChange={setProjectUpdates}
              data-testid="switch-project-updates"
            />
          </div>

          {/* Deadline Reminders */}
          <div className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/5">
            <div>
              <h4 className="text-white font-medium">یادآوری سررسیدها</h4>
              <p className="text-xs text-slate-400 mt-1">دریافت یادآوری برای سررسیدهای نزدیک</p>
            </div>
            <Switch 
              checked={deadlineReminders}
              onCheckedChange={setDeadlineReminders}
              data-testid="switch-deadline-reminders"
            />
          </div>
        </CardContent>
      </Card>

      {/* Test Notifications */}
      <Card className="glass-panel border-white/5 bg-card/50">
        <CardHeader>
          <CardTitle className="text-white">تست اطلاعیات</CardTitle>
          <CardDescription className="text-slate-400">ارسال پیام تست برای اطمینان از کار صحیح سیستم</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button 
            variant="outline"
            className="w-full border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/10"
            onClick={() => handleTestNotification('email')}
            disabled={!emailNotifications}
            data-testid="button-test-email"
          >
            <Mail className="h-4 w-4 ml-2" />
            ارسال پیام تست برای ایمیل
          </Button>
          <Button 
            variant="outline"
            className="w-full border-blue-500/20 text-blue-400 hover:bg-blue-500/10 disabled:opacity-50"
            onClick={() => handleTestNotification('sms')}
            disabled={!smsNotifications || !phoneNumber}
            data-testid="button-test-sms"
          >
            <MessageSquare className="h-4 w-4 ml-2" />
            ارسال پیام تست برای پیامک
          </Button>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex gap-3">
        <Button 
          className="bg-primary text-background hover:bg-primary/90 flex-1"
          onClick={handleSaveSettings}
          disabled={isSaving}
          data-testid="button-save-settings"
        >
          {isSaving ? "در حال ذخیره..." : "ذخیره تنظیمات"}
        </Button>
      </div>
    </div>
  );
}
