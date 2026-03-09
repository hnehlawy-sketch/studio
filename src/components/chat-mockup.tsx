import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Languages,
  BrainCircuit,
  FileText,
  Mail,
  ShieldCheck,
  Plus,
  Mic,
  Image as ImageIcon,
  Search,
  ChevronDown,
} from 'lucide-react';

export function ChatMockup() {
  return (
    <div className="mt-10 mx-auto max-w-4xl bg-card rounded-2xl border border-border shadow-xl p-4 sm:p-6 text-center transform transition-all duration-300 hover:shadow-2xl hover:scale-[1.02]">
      <ShieldCheck className="mx-auto h-10 w-10 text-blue-500 mb-2" />
      <h3 className="text-xl font-bold text-foreground">أهلاً بك</h3>
      <p className="text-muted-foreground mb-6 text-sm">أنا أمان، مساعدك الشخصي.</p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <Card className="bg-card hover:bg-muted p-3 flex flex-col items-center justify-center text-center transition-all cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center mb-2">
            <Languages className="h-5 w-5 text-purple-500" />
          </div>
          <p className="font-semibold text-xs text-card-foreground">ترجمة احترافية</p>
        </Card>
        <Card className="bg-card hover:bg-muted p-3 flex flex-col items-center justify-center text-center transition-all cursor-pointer">
           <div className="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center mb-2">
            <BrainCircuit className="h-5 w-5 text-pink-500" />
          </div>
          <p className="font-semibold text-xs text-card-foreground">عصف ذهني</p>
        </Card>
        <Card className="bg-card hover:bg-muted p-3 flex flex-col items-center justify-center text-center border-green-400/50 border-2 transition-all cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mb-2">
            <FileText className="h-5 w-5 text-green-500" />
          </div>
          <p className="font-semibold text-xs text-card-foreground">تلخيص معلومات</p>
        </Card>
        <Card className="bg-card hover:bg-muted p-3 flex flex-col items-center justify-center text-center transition-all cursor-pointer">
           <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center mb-2">
            <Mail className="h-5 w-5 text-sky-500" />
          </div>
          <p className="font-semibold text-xs text-card-foreground">كتابة إيميل رسمي</p>
        </Card>
      </div>

      <div className="relative pt-8">
        <div className="absolute top-0 w-full flex justify-center items-center gap-1.5 sm:gap-2 flex-wrap px-2">
            <Badge variant="secondary" className="cursor-pointer bg-red-100/80 text-red-700 border-red-200/80 text-[10px] sm:text-xs">محادثة مباشرة</Badge>
            <Badge variant="secondary" className="cursor-pointer bg-muted/80 text-[10px] sm:text-xs">توليد صورة <ImageIcon className="h-3 w-3 mr-1"/></Badge>
            <Badge variant="secondary" className="cursor-pointer bg-muted/80 text-[10px] sm:text-xs">بحث في الويب <Search className="h-3 w-3 mr-1"/></Badge>
            <Badge variant="secondary" className="cursor-pointer bg-muted/80 text-[10px] sm:text-xs">أمان 1.0 المتقدم (Pro) <ChevronDown className="h-3 w-3 mr-1"/></Badge>
        </div>
        <div className="relative">
          <Input 
            placeholder="اسأل أمان..."
            className="bg-background rounded-full h-12 sm:h-14 pl-10 pr-24 text-right"
            dir="rtl"
          />
          <div className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
            <Button variant="ghost" size="icon" className="rounded-full h-8 w-8 sm:h-10 sm:w-10">
              <Plus className="h-4 w-4 sm:h-5 sm:w-5"/>
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full h-8 w-8 sm:h-10 sm:w-10">
              <Mic className="h-4 w-4 sm:h-5 sm:w-5"/>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
