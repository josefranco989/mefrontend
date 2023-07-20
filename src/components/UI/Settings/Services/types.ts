import { IJsxDropdownOption } from "components/JsxDropdown";
import { ChangeEvent, Dispatch, SetStateAction } from "react";
import { IMetokenDetails } from "utilities/types/metoken";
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
  // eslint-disable-next-line
  setServiceInputs: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  tokenOption: IJsxDropdownOption;
  setTokenOption: Dispatch<SetStateAction<IJsxDropdownOption>>;
  options: Array<IJsxDropdownOption>;
  hasServices: boolean;
  serviceToUpdate?: IService;
  // eslint-disable-next-line
  handleUpdateService: (id: string) => Promise<void>;
  onCancelUpdate: () => void;
  errors: KeyValuePair<string>;
  priceEstimationData: IMetokenDetails | null;
}

export interface IServiceRowProps {
  service: IService;
  deletingService: boolean;
  // eslint-disable-next-line
  handleDeleteService: (id: string) => void;
  // eslint-disable-next-line
  onUpdate: (id: string) => void;
  priceEstimationData: IMetokenDetails | null;
  isFetchingData: boolean;
}
