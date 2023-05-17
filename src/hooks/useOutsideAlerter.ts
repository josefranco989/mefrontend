import { MutableRefObject, Dispatch, SetStateAction, useEffect } from "react";

export const useOutsideAlerter = (
  ref: MutableRefObject<Element | null>,
  callback: Dispatch<SetStateAction<boolean>>,
) => {
  /**
   * Alert if clicked on outside of element
   */
  // eslint-disable-next-line
  function handleClickOutside(event: any) {
    if (ref.current && !ref.current.contains(event.target)) {
      callback(false);
    }
  }

  useEffect(() => {
    // Bind the event listener
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      // Unbind the event listener on clean up
      document.removeEventListener("mousedown", handleClickOutside);
    };
  });
};
