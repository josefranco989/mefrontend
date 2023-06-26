import { KeyValuePair } from "utilities/types";

export interface ValidationResponse {
  status: boolean;
  error: string;
}

/**
 * Validates quote data
 * @param data: Object of key value pairs of form data.
 * @param exclude: Array<string>
 * @returns validation status and array of errors
 */
export const validateFormData = (
  data: any,
  include: string[] = [""],
  exclude: string[] = [""],
): {
  status: boolean;
  errors: KeyValuePair<string>;
} => {
  let errors = {};
  const formItems = Object.keys(data);
  const requiredItems = formItems.filter(
    formItem => include.indexOf(formItem) !== -1 && exclude.indexOf(formItem) === -1,
  );

  if (requiredItems.includes("username")) {
    const { error, status } = validateUsername(data.username);
    if (!status) errors = { ...errors, username: error };
  }

  if (requiredItems.includes("email")) {
    const { error, status } = validateEmail(data.email);
    if (!status) errors = { ...errors, email: error };
  }

  if (requiredItems.includes("tokenName")) {
    const { error, status } = validateTokenName(data.tokenName);
    if (!status) errors = { ...errors, tokenName: error };
  }

  if (requiredItems.includes("tokenSymbol")) {
    const { error, status } = validateTokenSymbol(data.tokenSymbol);
    if (!status) errors = { ...errors, tokenSymbol: error };
  }

  return {
    status: Object.keys(errors).length < 1,
    errors,
  };
};

/**
 * Validates email.
 * @param username string
 * @returns { status: boolean, error: string }
 */
export const validateUsername = (username: string): ValidationResponse => {
  if (username.trim() === "" || username === undefined)
    return { status: false, error: "Username is required" };

  return { status: true, error: "" };
};

/**
 * Validates email.
 * @param description string
 * @returns { status: boolean, error: string }
 */
export const validateDescription = (description: string): ValidationResponse => {
  if (description.trim() === "" || description === undefined)
    return { status: false, error: "Description is required" };

  return { status: true, error: "" };
};

/**
 * Validates email.
 * @param tokenName string
 * @returns { status: boolean, error: string }
 */
export const validateTokenName = (tokenName: string): ValidationResponse => {
  if (tokenName.trim() === "" || tokenName === undefined)
    return { status: false, error: "Token name is required" };

  return { status: true, error: "" };
};

/**
 * Validates email.
 * @param tokenSymbol string
 * @returns { status: boolean, error: string }
 */
export const validateTokenSymbol = (tokenSymbol: string): ValidationResponse => {
  if (tokenSymbol.trim() === "" || tokenSymbol === undefined)
    return { status: false, error: "Token symbol is required" };

  return { status: true, error: "" };
};

/**
 * Validates email.
 * @param email string
 * @returns { status: boolean, error: string }
 */
export const validateEmail = (email: string): ValidationResponse => {
  if (email.trim() === "" || email === undefined)
    return { status: false, error: "Email is required" };

  const mailformat = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  if (!email.match(mailformat)) return { status: false, error: "Email is invalid" };

  return { status: true, error: "" };
};
