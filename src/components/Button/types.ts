import { CSSProperties, ReactNode } from "react";

export type onClickHanlder = SimpleFunction | PromiseFunction;

export type SimpleFunction = () => void;

export type PromiseFunction = () => Promise<void>;

export type ButtonSizes = "large" | "medium" | "small" | "fullSize";

export type ButtonVariant = "primary" | "secondary" | "green" | "tertiary" | "tertiary__alt";

export type IconPosition = "left" | "right";

export type IconSpacing = 6 | 8 | 10;

export interface IButton {
  size?: ButtonSizes;
  variant?: ButtonVariant;
  style?: CSSProperties;
  children: ReactNode;
  iconLeft?: string;
  iconRight?: string;
  iconSpacing?: IconSpacing;
  disabled?: boolean;
  loading?: boolean;
  onClick?: onClickHanlder;
  rounded?: boolean;
}
