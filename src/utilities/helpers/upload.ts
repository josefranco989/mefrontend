import { uploadImage } from "api/users";
import makeBlockie from "ethereum-blockies-base64";
import { IPFS_BANNERS } from "utils/data";
import { ADDRESS_ZERO } from "web3/constants";

export const getRandomIpfsBanner = (): {
  height: number;
  width: number;
  mimeType: string;
  src: string;
} => {
  const random_index = Math.floor(Math.random() * 5);
  return IPFS_BANNERS[random_index];
};

export const getRandomAvatar = async (
  address: string,
): Promise<{
  height: number;
  width: number;
  mimeType: string;
  src: string;
}> => {
  const file_content = {
    content: makeBlockie(address || ADDRESS_ZERO).split(",")[1],
    file_name: "random_blockie",
    mime_type: "image.png",
  };
  const file = base64ToFile(file_content);
  const { height, width } = await getFileDimensions(file);
  const res = await handleImageUploadToServer([file]);
  return {
    height,
    width,
    mimeType: file.type,
    src: res || "",
  };
};

export const handleImageUploadToServer = async ([file]: File[]) => {
  const uploadedImage = await uploadImage([file]);
  if (!uploadedImage) return undefined;
  return uploadedImage.ipfsUri;
};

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
  return await handleImageUploadToServer([file]);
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

export const base64ToFile = (file: {
  content: string;
  file_name: string;
  mime_type: string;
}): File => {
  let { content, file_name, mime_type } = file;
  content = content || "random.png";
  file_name = file_name || "random.png";
  mime_type = mime_type || "image.png";
  const bstr = atob(content);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);

  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }

  return new File([u8arr], file_name, { type: mime_type });
};

export const getFileDimensions = async (file: File): Promise<{ height: number; width: number }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    //Read the contents of Image File.
    reader.readAsDataURL(file);
    reader.onload = function (e) {
      //Initiate the JavaScript Image object.
      const image = new Image();

      //Set the Base64 string return from FileReader as source.
      image.src = e?.target?.result?.toString() || "";

      image.onload = function () {
        resolve({ height: image.height, width: image.width });
      };
    };
  });
};
