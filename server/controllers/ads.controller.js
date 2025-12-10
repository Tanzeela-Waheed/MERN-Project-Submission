import { AWSS3 } from "../config/aws-ses.js";
import { nanoid } from "nanoid";

/* Upload-Image */
export const uploadImage = async (req, res) => {
  try {
    const { image } = req.body;

    const base64Image = new Buffer.from(
      image.replace(/^data:image\/\w+;base64,/, ""),
      "base64"
    );
    const type = image.split(";")[0].split("/")[1];
    

    /* image params */
    const params = {
      Bucket: "bitenspicebucket",
      Key: `${nanoid()}.${type}`,
      Body: base64Image,
      ACL: "public-read",
      ContentEncoding: "base64",
      ContentType: `image/${type}`,
    };

    AWSS3.upload(params, (err, data) => {
      if (err) {
       console.log(err);
       res.sendStatus(400)
      }
      else{
     console.log(data);
     res.send(data)
      }
    });
  } catch (err) {
    console.error(err);
    res.json({ error:"Upload Failed...try again"})
  }
};


/* Delete-Image */
export const deleteImage = (req, res) => {
    try {
        const { Key, Bucket } = req.body;
        AWSS3.deleteObject({ Bucket, Key }, (err, data) => {
            if (err) {
                console.log(err);
                res.sendStatus(400);
            } else {
                res.send({ ok: true });
            }
        });
    } catch (err) {
        console.log(err);
    }
};


/* Save Image To DB */
export const saveImageToDB = async (req, res) => {
  try {
    const { image } = req.body;
    if (!image) return res.status(400).json({ error: "Image URL missing" });

    const newImage = new Cars({
      image, // AWS image URL
      name: "Uploaded from UploadImage.jsx",
    });

    await newImage.save();
    res.json({ success: true, message: "Image saved to DB" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to save image" });
  }
};




/*AWS par image upload/delete karta hai aur response React ko bhejta hai*/