import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, "./public/temp")
    },
    filename: function (req, file, cb) {
      const safeName = path.basename(file.originalname);
      cb(null, safeName)
    }
})

export const upload = multer({storage})