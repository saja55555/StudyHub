// ============================================================================
// server.js - خادم Node.js بسيط لحفظ بيانات نموذج إضافة المادة في ملف إكسل
// ============================================================================

// استيراد مكتبة express لإنشاء السيرفر الذي يستقبل طلبات المتصفح
const express = require('express');

// استيراد مكتبة exceljs لقراءة وكتابة ملفات الإكسل (.xlsx)
const ExcelJS = require('exceljs');

// استيراد وحدة fs للتعامل مع الملفات على القرص
const fs = require('fs');

// استيراد وحدة path للتعامل مع مسارات الملفات
const path = require('path');

// إنشاء تطبيق السيرفر
const app = express();

// تفعيل قراءة البيانات المرسلة بصيغة JSON من المتصفح (req.body)
app.use(express.json());

// مسار ملف الإكسل الذي سيتم حفظ البيانات فيه (في نفس مجلد المشروع)
const EXCEL_FILE = path.join(__dirname, 'courses.xlsx');

// --------------------------------------------------------------------------
// دالة للتأكد من وجود ملف الإكسل، وإنشائه مع عناوين الأعمدة إذا لم يكن موجودًا
// --------------------------------------------------------------------------
async function ensureExcelFile() {
  if (!fs.existsSync(EXCEL_FILE)) {
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet('المواد');

    // عناوين الأعمدة في جدول الإكسل
    sheet.columns = [
      { header: 'الساعات', key: 'hours', width: 15 },
      { header: 'اسم الكتاب', key: 'book', width: 40 },
      { header: 'المصدر', key: 'source', width: 40 },
      { header: 'مسار ملف PDF', key: 'pdf_path', width: 40 }
    ];

    await workbook.xlsx.writeFile(EXCEL_FILE);
  }
}

// --------------------------------------------------------------------------
// نقطة النهاية: POST http://localhost:3000/save
// تستقبل البيانات من نموذج "إضافة مادة" في الواجهة وتخزنها في الإكسل
// --------------------------------------------------------------------------
app.post('/save', async (req, res) => {
  try {
    // استخراج البيانات المرسلة من نموذج الإضافة في الصفحة (index.html)
    const { hours, book, source, pdf_path } = req.body;

    // التأكد من وجود ملف الإكسل قبل الكتابة فيه
    await ensureExcelFile();

    // فتح الملف وإضافة صف جديد بالبيانات المستلمة من النموذج
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(EXCEL_FILE);
    const sheet = workbook.getWorksheet('المواد');
    sheet.addRow({ hours, book, source, pdf_path });

    // حفظ التعديلات في الملف
    await workbook.xlsx.writeFile(EXCEL_FILE);

    // إرسال رد نجاح إلى المتصفح
    res.json({ success: true, message: 'تم الحفظ في الإكسل بنجاح' });
  } catch (error) {
    console.error('خطأ في حفظ البيانات:', error);
    res.status(500).json({ success: false, message: 'فشل الحفظ في الإكسل' });
  }
});

// تشغيل السيرفر على المنفذ 3000
app.listen(3000, () => {
  console.log('الخادم يعمل على http://localhost:3000');
});
