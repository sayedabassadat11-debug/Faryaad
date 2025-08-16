import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Plus,
  LogIn,
  LogOut,
  Edit3,
  Trash2,
  Shield,
  Users,
  BookText,
  Star,
  Upload,
  X,
  ChevronLeft,
  ChevronRight,
  Filter,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip as RTooltip,
} from "recharts";

// ——————————————————————————————————————————————————————————————
// "فریاد در تاریکی" – وب‌سایت تک‌فایلی با پنل مدیریت ساده (localStorage)
// زبان و جهت: فارسی (RTL)
// کتابخانه‌ها: TailwindCSS + shadcn/ui + framer-motion + lucide-react + recharts
// نکته امنیتی: ورود مدیر صرفاً نمایشی است و برای تولید باید به سیستم احراز هویت امن متصل شود.
// ——————————————————————————————————————————————————————————————

const seedArticles = [
  {
    id: cryptoRandomId(),
    title: "حق دسترسی دختران به آموزش ایمن",
    summary: "بررسی موانع ساختاری و فرهنگی پیش‌روی تحصیل دختران و پیشنهادهای سیاستی.",
    content:
      "آموزش حق بنیادی هر کودک است. این مقاله به استانداردهای بین‌المللی، چالش‌های محلی، و سازوکارهای حمایت اجتماعی می‌پردازد...",
    author: "تحریریه فریاد",
    date: new Date().toISOString(),
    tags: ["آموزش", "کودکان"],
    category: "حقوق کودکان",
    imageUrl:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1600&auto=format&fit=crop",
    featured: true,
  },
  {
    id: cryptoRandomId(),
    title: "پیشگیری از خشونت خانگی: نقش قانون و جامعه",
    summary: "نقشه راهی برای کاهش خشونت مبتنی بر جنسیت با تمرکز بر خدمات حمایتی.",
    content:
      "خشونت خانگی یک مسئله عمومی است. مقاله حاضر الگوهای مداخله، ابزارهای حقوقی و خدمات پناهگاهی را مرور می‌کند...",
    author: "مهمان: نازنین ر.",
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 6).toISOString(),
    tags: ["خشونت خانگی", "زنان"],
    category: "حقوق زنان",
    imageUrl:
      "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?q=80&w=1600&auto=format&fit=crop",
    featured: false,
  },
];

function cryptoRandomId() {
  if (typeof window !== "undefined" && window.crypto?.getRandomValues) {
    const arr = new Uint32Array(4);
    window.crypto.getRandomValues(arr);
    return Array.from(arr, (n) => n.toString(16)).join("");
  }
  return Math.random().toString(16).slice(2) + Date.now().toString(16);
}

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    if (typeof window === "undefined") return initialValue;
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initialValue;
  });
  useEffect(() => {
    if (typeof window === "undefined") return;
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  return [value, setValue];
}

const categories = [
  "همه",
  "حقوق زنان",
  "حقوق کودکان",
  "آموزش",
  "سلامت",
  "قانون",
];

function Header({ onNavigate, route, isAdmin, onLogout }) {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between" dir="rtl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-black text-white flex items-center justify-center shadow">🕯️</div>
          <div>
            <h1 className="text-xl font-bold">فریاد در تاریکی</h1>
            <p className="text-xs text-muted-foreground">پایگاه مقالات حقوق زنان و کودکان</p>
          </div>
        </div>
        <nav className="flex items-center gap-2">
          {[
            { key: "home", label: "صفحه اصلی" },
            { key: "articles", label: "مقالات" },
            { key: "about", label: "درباره" },
            { key: "admin", label: "پنل مدیریت" },
          ].map((link) => (
            <Button
              key={link.key}
              variant={route === link.key ? "default" : "ghost"}
              className="rounded-2xl"
              onClick={() => onNavigate(link.key)}
            >
              {link.label}
            </Button>
          ))}
          {isAdmin ? (
            <Button variant="outline" className="rounded-2xl" onClick={onLogout}>
              <LogOut className="w-4 h-4 ms-1" /> خروج
            </Button>
          ) : null}
        </nav>
      </div>
    </header>
  );
}

function Hero({ onExplore }) {
  return (
    <section className="relative overflow-hidden" dir="rtl">
      <div className="absolute inset-0 bg-gradient-to-b from-rose-50 to-white" />
      <div className="max-w-6xl mx-auto px-4 py-14 relative">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h2 className="text-3xl md:text-4xl font-extrabold leading-relaxed">
              صدای حقوق، نورِ امید
            </h2>
            <p className="mt-4 text-muted-foreground leading-8">
              در «فریاد در تاریکی» می‌نویسیم و می‌خوانیم تا آگاهی گسترش یابد: آموزش، سلامت، عدالت و امنیت برای زنان و کودکان.
            </p>
            <div className="mt-6 flex gap-3">
              <Button className="rounded-2xl" onClick={onExplore}>
                <BookText className="w-4 h-4 ms-1" /> شروع مطالعه
              </Button>
              <Button
                variant="outline"
                className="rounded-2xl"
                onClick={() =>
                  window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" })
                }
              >
                درباره ما
              </Button>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1520975922284-5f97d2ab71cc?q=80&w=1600&auto=format&fit=crop"
                alt="Faryad Hero"
                className="rounded-3xl shadow-lg"
              />
              <Badge className="absolute top-3 right-3 rounded-2xl px-3 py-1">
                حقوق زنان و کودکان
              </Badge>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ArticleCard({ a, onOpen }) {
  return (
    <motion.div layout>
      <Card className="rounded-2xl shadow-sm hover:shadow-md transition" dir="rtl">
        <img src={a.imageUrl} alt={a.title} className="w-full h-44 object-cover rounded-t-2xl" />
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="text-lg leading-8">{a.title}</CardTitle>
            {a.featured ? <Star className="w-5 h-5 text-yellow-500" /> : null}
          </div>
          <p className="text-xs text-muted-foreground">
            {new Date(a.date).toLocaleDateString("fa-IR")} • {a.author}
          </p>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-7 text-muted-foreground line-clamp-3">{a.summary}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge variant="secondary" className="rounded-2xl">{a.category}</Badge>
            {a.tags?.map((t) => (
              <Badge key={t} className="rounded-2xl">{t}</Badge>
            ))}
          </div>
          <div className="mt-4">
            <Button className="rounded-2xl w-full" variant="outline" onClick={() => onOpen(a)}>
              ادامه مطلب
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function ArticlesView({ articles, onOpen, onFilterChange }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("همه");

  const filtered = useMemo(() => {
    return articles.filter((a) => {
      const inCat = cat === "همه" ? true : (a.category === cat || a.tags?.includes(cat));
      const text = (a.title + " " + a.summary + " " + a.content + " " + (a.tags || []).join(" ")).toLowerCase();
      const ok = text.includes(q.toLowerCase());
      return inCat && ok;
    });
  }, [articles, q, cat]);

  useEffect(() => {
    onFilterChange?.({ q, cat, count: filtered.length });
  }, [q, cat, filtered.length]);

  return (
    <section className="max-w-6xl mx-auto px-4 py-10" dir="rtl">
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="flex items-center gap-2 w-full md:w-1/2">
          <Search className="w-4 h-4" />
          <Input
            placeholder="جستجو در عنوان، برچسب‌ها و متن مقاله…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="rounded-2xl"
          />
        </div>
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="rounded-2xl">
                <Filter className="w-4 h-4 ms-2" /> دسته‌بندی: {cat}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="min-w-[220px]">
              <DropdownMenuLabel>انتخاب دسته‌بندی</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {categories.map((c) => (
                <DropdownMenuCheckboxItem
                  key={c}
                  checked={cat === c}
                  onCheckedChange={() => setCat(c)}
                >
                  {c}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <AnimatePresence>
          {filtered.map((a) => (
            <motion.div key={a.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <ArticleCard a={a} onOpen={onOpen} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filtered.length === 0 && (
        <div className="text-center text-sm text-muted-foreground mt-16">موردی یافت نشد.</div>
      )}
    </section>
  );
}

function ArticleModal({ open, onOpenChange, article }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl" dir="rtl">
        <DialogHeader>
          <DialogTitle className="leading-9">{article?.title}</DialogTitle>
          <p className="text-xs text-muted-foreground">
            {article ? new Date(article.date).toLocaleString("fa-IR") : ""} • {article?.author}
          </p>
        </DialogHeader>
        {article && (
          <div className="space-y-4">
            <img src={article.imageUrl} alt={article.title} className="w-full h-60 object-cover rounded-2xl" />
            <p className="leading-8 whitespace-pre-wrap">{article.content}</p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="rounded-2xl">{article.category}</Badge>
              {article.tags?.map((t) => (
                <Badge key={t} className="rounded-2xl">{t}</Badge>
              ))}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function AdminPanel({ articles, setArticles, isAdmin, onLogin, onLogout }) {
  const [form, setForm] = useState({
    id: null,
    title: "",
    summary: "",
    content: "",
    author: "",
    date: new Date().toISOString(),
    tags: "",
    category: "حقوق زنان",
    imageUrl: "",
    featured: false,
  });
  const [pwd, setPwd] = useState("");

  const stats = useMemo(() => {
    const byCat = articles.reduce((acc, a) => {
      acc[a.category] = (acc[a.category] || 0) + 1;
      return acc;
    }, {});
    return Object.entries(byCat).map(([name, count]) => ({ name, count }));
  }, [articles]);

  function resetForm() {
    setForm({
      id: null,
      title: "",
      summary: "",
      content: "",
      author: "",
      date: new Date().toISOString(),
      tags: "",
      category: "حقوق زنان",
      imageUrl: "",
      featured: false,
    });
  }

  function handleSave() {
    const payload = {
      ...form,
      id: form.id || cryptoRandomId(),
      tags: (form.tags || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    };
    setArticles((prev) => {
      const exists = prev.some((x) => x.id === payload.id);
      const next = exists ? prev.map((x) => (x.id === payload.id ? payload : x)) : [payload, ...prev];
      return next;
    });
    resetForm();
  }

  function handleEdit(a) {
    setForm({ ...a, tags: (a.tags || []).join(", ") });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleDelete(id) {
    setArticles((prev) => prev.filter((x) => x.id !== id));
  }

  if (!isAdmin) {
    return (
      <section className="max-w-5xl mx-auto px-4 py-10" dir="rtl">
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" /> ورود مدیر
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row items-center gap-3">
              <Input
                type="password"
                placeholder="رمز عبور نمایشی: 1234"
                value={pwd}
                onChange={(e) => setPwd(e.target.value)}
                className="rounded-2xl"
              />
              <Button
                className="rounded-2xl"
                onClick={() =>
                  pwd === "1234"
                    ? onLogin()
                    : alert("رمز نادرست است")
                }
              >
                <LogIn className="w-4 h-4 ms-2" /> ورود
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-3">
              * برای محیط واقعی از احراز هویت امن (OAuth/JWT) و نقش‌ها استفاده کنید.
            </p>
          </CardContent>
        </Card>
      </section>
    );
  }

  return (
    <section className="max-w-6xl mx-auto px-4 py-10 space-y-6" dir="rtl">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold">داشبورد مدیریت</h3>
        <Button variant="outline" className="rounded-2xl" onClick={onLogout}>
          <LogOut className="w-4 h-4 ms-2" /> خروج
        </Button>
      </div>

      <div className="grid md:grid-cols-5 gap-5">
        <Card className="md:col-span-3 rounded-2xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="w-5 h-5" /> افزودن/ویرایش مقاله
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Input
              placeholder="عنوان"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="rounded-2xl"
            />
            <Input
              placeholder="خلاصه"
              value={form.summary}
              onChange={(e) => setForm({ ...form, summary: e.target.value })}
              className="rounded-2xl"
            />
            <Textarea
              placeholder="متن مقاله"
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              className="rounded-2xl min-h-[140px]"
            />
            <div className="grid grid-cols-2 gap-3">
              <Input
                placeholder="نویسنده"
                value={form.author}
                onChange={(e) => setForm({ ...form, author: e.target.value })}
                className="rounded-2xl"
              />
              <Input
                placeholder="آدرس تصویر (اختیاری)"
                value={form.imageUrl}
                onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                className="rounded-2xl"
              />
              <Input
                placeholder="برچسب‌ها (با کاما جدا کنید)"
                value={form.tags}
                onChange={(e) => setForm({ ...form, tags: e.target.value })}
                className="rounded-2xl col-span-2"
              />
              <div className="col-span-2 flex items-center gap-3">
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full border rounded-2xl p-2"
                >
                  {categories
                    .filter((c) => c !== "همه")
                    .map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                </select>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                  />{" "}
                  ویژه
                </label>
              </div>
            </div>
            <div className="flex gap-3">
              <Button className="rounded-2xl" onClick={handleSave}>
                ذخیره
              </Button>
              <Button variant="outline" className="rounded-2xl" onClick={resetForm}>
                انصراف
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-2 rounded-2xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" /> آمار مقالات
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-60">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats}>
                  <XAxis dataKey="name" />
                  <YAxis allowDecimals={false} />
                  <RTooltip />
                  <Bar dataKey="count" radius={[10, 10, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              تعداد کل: {articles.length}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle>فهرست مقالات</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-right border-b">
                  <th className="p-2">عنوان</th>
                  <th className="p-2">دسته</th>
                  <th className="p-2">برچسب‌ها</th>
                  <th className="p-2">تاریخ</th>
                  <th className="p-2">ویژه</th>
                  <th className="p-2">اقدامات</th>
                </tr>
              </thead>
              <tbody>
                {articles.map((a) => (
                  <tr key={a.id} className="border-b hover:bg-muted/40">
                    <td className="p-2">{a.title}</td>
                    <td className="p-2">{a.category}</td>
                    <td className="p-2">{(a.tags || []).join(", ")}</td>
                    <td className="p-2">{new Date(a.date).toLocaleDateString("fa-IR")}</td>
                    <td className="p-2">{a.featured ? "✓" : "—"}</td>
                    <td className="p-2 flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="rounded-2xl"
                        onClick={() => handleEdit(a)}
                      >
                        <Edit3 className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        className="rounded-2xl"
                        onClick={() => handleDelete(a.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t" dir="rtl">
      <div className="max-w-6xl mx-auto px-4 py-8 text-sm text-muted-foreground grid md:grid-cols-3 gap-6">
        <div>
          <p className="font-semibold">فریاد در تاریکی</p>
          <p className="mt-2 leading-8">
            پلتفرمی برای ترویج آگاهی و عدالت در حوزه حقوق زنان و کودکان.
          </p>
        </div>
        <div>
          <p className="font-semibold">دسترسی سریع</p>
          <ul className="mt-2 space-y-2 list-disc pr-5">
            <li>منشور اخلاقی</li>
            <li>سیاست حریم خصوصی</li>
            <li>ارتباط با ما: hello@faryad.example</li>
          </ul>
        </div>
        <div>
          <p className="font-semibold">شبکه‌های اجتماعی</p>
          <div className="mt-2 flex gap-3">
            <Button size="sm" variant="outline" className="rounded-2xl">
              تلگرام
            </Button>
            <Button size="sm" variant="outline" className="rounded-2xl">
              ایکس
            </Button>
            <Button size="sm" variant="outline" className="rounded-2xl">
              اینستاگرام
            </Button>
          </div>
        </div>
      </div>
      <div className="text-center text-xs text-muted-foreground pb-6">
        © {new Date().getFullYear()} فریاد در تاریکی
      </div>
    </footer>
  );
}

export default function FaryadDarTarikiApp() {
  const [route, setRoute] = useState("home");
  const [isAdmin, setIsAdmin] = useLocalStorage("faryad_admin", false);
  const [articles, setArticles] = useLocalStorage(
    "faryad_articles",
    seedArticles
  );
  const [selected, setSelected] = useState(null);
  const featured = useMemo(
    () => articles.filter((a) => a.featured).slice(0, 6),
    [articles]
  );

  useEffect(() => {
    document.documentElement.dir = "rtl";
    document.title = "فریاد در تاریکی";
  }, []);

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-white text-gray-900">
        <Header
          onNavigate={setRoute}
          route={route}
          isAdmin={isAdmin}
          onLogout={() => setIsAdmin(false)}
        />

        {route === "home" && (
          <>
            <Hero onExplore={() => setRoute("articles")} />
            <section className="max-w-6xl mx-auto px-4 pb-12" dir="rtl">
              <h3 className="text-xl font-bold">ویژه‌ها</h3>
              <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {featured.map((a) => (
                  <ArticleCard key={a.id} a={a} onOpen={setSelected} />
                ))}
              </div>
            </section>
          </>
        )}

        {route === "articles" && (
          <ArticlesView
            articles={articles}
            onOpen={setSelected}
            onFilterChange={() => {}}
          />
        )}

        {route === "about" && (
          <section className="max-w-4xl mx-auto px-4 py-12 space-y-4 leading-8" dir="rtl">
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle>درباره «فریاد در تاریکی»</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  این وب‌سایت با هدف ترویج و حمایت از حقوق زنان و کودکان ایجاد شده است. ما مقالات تحلیلی، گزارش‌های میدانی و راهنماهای کاربردی منتشر می‌کنیم تا همگان بتوانند برای جامعه‌ای امن‌تر و عادلانه‌تر گام بردارند.
                </p>
                <ul className="list-disc pr-5 mt-4 space-y-2">
                  <li>تمرکز بر آموزش، سلامت، عدالت و امنیت.</li>
                  <li>انتشار محتوای مبتنی بر منابع معتبر و تجربه‌های میدانی.</li>
                  <li>دعوت از پژوهشگران و فعالان برای ارسال مقاله.</li>
                </ul>
              </CardContent>
            </Card>
          </section>
        )}

        {route === "admin" && (
          <AdminPanel
            articles={articles}
            setArticles={setArticles}
            isAdmin={isAdmin}
            onLogin={() => setIsAdmin(true)}
            onLogout={() => setIsAdmin(false)}
          />
        )}

        <Footer />

        <ArticleModal
          open={!!selected}
          onOpenChange={() => setSelected(null)}
          article={selected}
        />
      </div>
    </TooltipProvider>
  );
}