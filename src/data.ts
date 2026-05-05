import { AppData } from "./types";

export const initialApps: AppData[] = [
  {
    id: "app-1",
    name: "محرر الصور المتقدم",
    iconUrl: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=128&h=128&fit=crop&auto=format",
    version: "v2.1.0",
    updateDate: "2024-05-10",
    os: "Android 8.0+",
    description: "تطبيق متقدم لتعديل الصور وإضافة فلاتر رائعة بلمسة واحدة. يدعم الذكاء الاصطناعي لتحسين جودة الصور.",
    gallery: [
      "https://images.unsplash.com/photo-1579389083046-13fce09d29c3?w=800&h=450&fit=crop",
      "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=800&h=450&fit=crop"
    ],
    changelog: [
      "إضافة فلاتر نيون جديدة.",
      "تحسين أداء معالجة الصور.",
      "إصلاح الأعطال في واجهة المستخدم."
    ],
    downloadUrl: "https://github.com/example/releases/latest/download/app.apk",
    hasNewUpdate: true,
    status: "Live"
  },
  {
    id: "app-2",
    name: "متصفح الخيال",
    iconUrl: "https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=128&h=128&fit=crop&auto=format",
    version: "v1.0.5",
    updateDate: "2024-04-20",
    os: "Android 10.0+",
    description: "متصفح ويب سريع وآمن يركز على الخصوصية وحجب الإعلانات المزعجة.",
    gallery: [
      "https://images.unsplash.com/photo-1618037326880-9af6d9d15024?w=800&h=450&fit=crop"
    ],
    changelog: [
      "تحسين سرعة تحميل الصفحات.",
      "تحديث قائمة حجب الإعلانات المدمجة."
    ],
    downloadUrl: "https://github.com/example/releases/latest/download/browser.apk",
    hasNewUpdate: false,
    status: "Beta"
  },
  {
    id: "app-3",
    name: "تطبيق المهام الذكي",
    iconUrl: "https://images.unsplash.com/photo-1549488344-c71c4c810609?w=128&h=128&fit=crop&auto=format",
    version: "v3.0.0",
    updateDate: "2024-05-15",
    os: "Android 9.0+",
    description: "نظم وقتك ومواعيدك مع تطبيق المهام الذكي المدعوم بالإشعارات الذكية وتقسيم المشاريع.",
    gallery: [
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&h=450&fit=crop",
      "https://images.unsplash.com/photo-1507925922837-3269b62fbb15?w=800&h=450&fit=crop"
    ],
    changelog: [
      "إطلاق التصميم الجديد بالكامل.",
      "دعم الوضع الليلي الداكن.",
      "مزامنة سحابية جديدة لبياناتك."
    ],
    downloadUrl: "https://github.com/example/releases/latest/download/tasks.apk",
    hasNewUpdate: true,
    status: "Coming Soon"
  }
];
