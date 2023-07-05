import React, { useState } from "react";
import {
  AvatarContainer,
  BannerContainer,
  Label,
  LabelContainer,
  LabelInnerContainer,
  Upload,
  Avatar,
  Banner,
} from "./styles";
import { parseIpfsImage } from "utilities/helpers";
import { handleImageUpload } from "utilities/helpers/upload";
import { ShouldRender } from "components/ShoulRender";
import { Spinner } from "components/Spinner";

interface PictureInputProps {
  id?: string;
  name?: string;
  label: string;
  src: string;
  setSrc: React.Dispatch<React.SetStateAction<string>>;
  type: "avatar" | "cover";
  error?: string;
}

const uploadImagePath = "/images/icons/input/upload.svg";

const PictureInput = ({ id, label, name, src, setSrc, type }: PictureInputProps) => {
  // eslint-disable-next-line
  const [loading, setLoading] = useState(false);

  const onImgUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    setLoading(true);
    try {
      // const file = e.target.files[0] as File;
      // TODO Dont need this in new schema, remove after some time
      //   const { height, width } = await getFileDimensions(file);
      //   setBackgroundHeight(height);
      //   setBackgroundWidth(width);
      const res = await handleImageUpload(e);
      //   setBackgroundType(file.type);
      //   setUploadedSrc(res || '');
      const parsedImg = parseIpfsImage(res || "");
      // setUploadedSrc(parsedImg);
      setSrc(parsedImg);
    } catch (error) {
      // eslint-disable-next-line
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {label && (
        <LabelContainer>
          <LabelInnerContainer>
            <Label>{label}</Label>
          </LabelInnerContainer>
        </LabelContainer>
      )}

      <input id={id} name={name} style={{ display: "none" }} onChange={onImgUpload} type={"file"} />

      {type === "avatar" && (
        <label htmlFor={id}>
          <AvatarContainer>
            <ShouldRender condition={loading}>
              <Spinner color="#4486E9" height={25} margin={0} width={25} />
            </ShouldRender>
            <ShouldRender condition={!loading}>
              {src !== "" && <Avatar alt="Avatar" src={parseIpfsImage(src)} />}
              <Upload alt="Upload" src={uploadImagePath} className="upload" />
            </ShouldRender>
          </AvatarContainer>
        </label>
      )}

      {type === "cover" && (
        <label htmlFor={id}>
          <BannerContainer>
            <ShouldRender condition={loading}>
              <Spinner color="#4486E9" height={30} margin={0} width={30} />
            </ShouldRender>
            <ShouldRender condition={!loading}>
              {src !== "" && <Banner alt="Banner" src={parseIpfsImage(src)} />}
              <Upload alt="Upload" src={uploadImagePath} className="upload" />
            </ShouldRender>
          </BannerContainer>
        </label>
      )}
    </div>
  );
};

export default PictureInput;
