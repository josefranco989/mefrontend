import { uploadImage } from "api/users";

export const handleImageUpload = async (
  event: React.ChangeEvent<HTMLInputElement>,
): Promise<string | undefined> => {
  if (!event.target.files) return undefined;
  const file = event.target.files[0] as File;
  let size = file.size;
  size = size / 1024 / 1024;
  if (size > 0.2) {
    alert("File too large. Image must be less than 200 KB.");
    return undefined;
  }
  const uploadedImage = await uploadImage([file]);
  if (!uploadedImage) return undefined;
  return uploadedImage.ipfsUri;
};

export const loadImage = async (blob: Blob): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    function onError() {
      reject(new Error("Failed to load image"));
    }

    const image = new Image();
    image.onerror = onError;
    image.onload = function () {
      resolve(image);
    };

    const reader = new FileReader();
    reader.onerror = onError;
    reader.onload = function (readerEvent) {
      if (readerEvent.target?.result == null) {
        onError();
      } else {
        image.src = readerEvent.target.result as string;
      }
    };
    reader.readAsDataURL(blob);
  });
};
