import multer from "multer";
import fs from "fs";
import path from "path";

// Just ensure the folder exists ONCE before multer runs
const dir = "uploads/suggestions";
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

// Now configure multer normally
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, dir),
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname.replace(/\s+/g, "_")),
});

const upload = multer({ storage });

export default upload;
