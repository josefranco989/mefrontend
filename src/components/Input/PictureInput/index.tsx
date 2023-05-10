import React, { useState } from "react";
import {
  AvatarContainer,
  BannerContainer,
  Label,
  LabelContainer,
  LabelInnerContainer,
  Upload,
} from "./styles";

interface PictureInputProps {
  id?: string;
  label: string;
  src: string;
  setSrc?: React.Dispatch<React.SetStateAction<string>>;
  type: "avatar" | "cover";
  error?: string;
}

const PictureInput = ({ id, label, src, setSrc, type, error }: PictureInputProps) => {
  const [loading, setLoading] = useState(false);

  return (
    <div>
      {label && (
        <LabelContainer>
          <LabelInnerContainer>
            <Label>{label}</Label>
          </LabelInnerContainer>
        </LabelContainer>
      )}

      <input
        id={type}
        style={{ display: "none" }}
        onChange={() => console.log("Uploading...")}
        type={"file"}
      />

      {type === "avatar" && (
        <label htmlFor={type}>
          <AvatarContainer>
            <Upload alt="Upload" src={"/images/icons/input/upload.svg"} className={`upload`} />
          </AvatarContainer>
        </label>
      )}

      {type === "cover" && (
        <label htmlFor={type}>
          <BannerContainer>
            <Upload alt="Upload" src={"/images/icons/input/upload.svg"} className={`upload`} />
          </BannerContainer>
        </label>
      )}
    </div>
  );
};

export default PictureInput;
