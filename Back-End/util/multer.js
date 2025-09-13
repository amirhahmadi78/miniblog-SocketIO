const multer = require("multer");
const path = require("path");

// محل ذخیره فایل‌ها
const SaveFile=path.join(__dirname,"..","images")
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "images/"); // پوشه uploads کنار پروژه باشه
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname); 
    // اسم فایل جدید = زمان فعلی + پسوند اصلی
  }
});

// فیلتر برای فقط عکس‌ها
const fileFilter = (req, file, cb) => {
 
  if (file.mimetype==="image/jpg"||file.mimetype==="image/jpeg"||file.mimetype==="image/png"||file.mimetype==="image/gif") {
    cb(null, true);
  } else {
    cb(new Error("فقط فایل عکس مجازه!"));
  }
};

// ساختن middleware
const upload = multer({ storage:storage, fileFilter:fileFilter });

module.exports = upload;
