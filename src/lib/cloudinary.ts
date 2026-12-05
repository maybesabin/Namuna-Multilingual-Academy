import { v2 as cloudinary, UploadApiResponse } from "cloudinary";

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
});

const ROOT_FOLDER = "Namuna Multilingual Academy";

export function uploadImage(buffer: Buffer, folder = ROOT_FOLDER): Promise<UploadApiResponse> {
    return new Promise((resolve, reject) => {
        cloudinary.uploader
            .upload_stream({ folder, resource_type: "image" }, (error, result) => {
                if (error || !result) return reject(error);
                resolve(result);
            })
            .end(buffer);
    });
}

export async function deleteImage(publicId: string) {
    return cloudinary.uploader.destroy(publicId);
}

export default cloudinary;