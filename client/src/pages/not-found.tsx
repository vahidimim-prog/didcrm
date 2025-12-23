import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background">
      <Card className="w-full max-w-md mx-4 glass-panel border-white/10">
        <CardContent className="pt-6">
          <div className="flex mb-4 gap-2">
            <AlertCircle className="h-8 w-8 text-rose-500" />
            <h1 className="text-2xl font-bold text-white">صفحه پیدا نشد</h1>
          </div>

          <p className="mt-4 text-sm text-slate-400">
            متأسفانه این صفحه در سیستم موجود نیست.
          </p>

          <div className="mt-6 flex justify-start">
            <Link href="/">
              <Button variant="outline" className="border-white/10 text-white hover:bg-white/5">
                بازگشت به خانه
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
