import { IJsxDropdownOption } from "components/JsxDropdown";
import { ChangeEvent, Dispatch, SetStateAction } from "react";
import { KeyValuePair } from "utils/types";

export interface IServiceInput {
  name: string;
  description: string;
  cost: number;
  token: string;
}

export interface IService extends IServiceInput {
  id: string;
}

export interface IServiceFormProps {
  serviceInput: IServiceInput;
  addingService: boolean;
  updatingService: boolean;
  handleAddService: () => void;
  setServiceInputs: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  tokenOption: IJsxDropdownOption;
  setTokenOption: Dispatch<SetStateAction<IJsxDropdownOption>>;
  options: Array<IJsxDropdownOption>;
  hasServices: boolean;
  serviceToUpdate?: IService;
  handleUpdateService: (id: string) => Promise<void>;
  onCancelUpdate: () => void;
  errors: KeyValuePair<string>;
}

export interface IServiceRowProps {
  service: IService;
  deletingService: boolean;
  handleDeleteService: (id: string) => void;
  onUpdate: (id: string) => void;
}
