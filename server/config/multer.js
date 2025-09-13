import multer from "multer";

const upload = multer({
  dest: "uploads/", // all files go into /uploads
  limits: { fileSize: 10 * 1024 * 1024 }, // optional: 10MB max
});

export default upload;
