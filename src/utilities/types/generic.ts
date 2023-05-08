export type SimpleFunction = () => void;

export type PromiseFunction = () => Promise<void>;

export type onClickHandler = SimpleFunction | PromiseFunction;

export interface KeyValuePair<T> {
  [key: string]: T;
}
