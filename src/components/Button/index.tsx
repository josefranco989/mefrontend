import { FC } from "react";
import { ButtonContainer } from "./styles";
import { IButton } from "./types";

export const Button: FC<IButton> = props => {
  const {
    iconLeft,
    style,
    iconRight,
    children,
    disabled = false,
    loading = false,
    onClick,
    variant,
    size = "large",
    rounded = false,
  } = props;
  const clickHandler = () => {
    if (onClick && !loading && !disabled) onClick();
  };
  const btnVariant = variant || "primary";

  return (
    <ButtonContainer
      style={style}
      className={`${loading ? "loading" : ""} ${rounded ? "rounded" : ""} ${btnVariant} ${size}`}
      disabled={disabled}
      onClick={clickHandler}
    >
      {iconLeft && <img src={iconLeft} alt="left-icon" />}
      {children}
      {iconLeft && <img src={iconRight} alt="right-icon" />}
    </ButtonContainer>
  );
};

export default Button;
