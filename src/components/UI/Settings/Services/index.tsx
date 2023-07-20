import { IJsxDropdownOption } from "components/JsxDropdown";
import dai from "@public/images/logos/dai.png";
import { ChangeEvent, FC, useState, useEffect } from "react";
// import { toast } from 'react-toastify';
import { KeyValuePair } from "utils/types";
import { generateRandomString } from "utilities/helpers";
import { ServiceForm } from "./ServiceForm";
import { ServiceRow } from "./ServiceRow";
import { IService, IServiceInput } from "./types";
import { useAuth } from "contexts/Auth";
import { useMediaQuery } from "@mui/material";
import { breakpoints } from "styles/theme";
import { toast } from "react-toastify";
import * as Styled from "./styles";
import { useWallet } from "hooks/useWallet";
import { IMetokenDetails } from "utilities/types/metoken";
import { getMetoken } from "web3/metoken";

const EMPTY_SERVICE: IServiceInput = {
  name: "",
  description: "",
  cost: 0,
  token: "DAI",
};

export const ServicesSettings: FC = () => {
  const { orbisProfile, updateProfile } = useAuth();
  const { address, provider } = useWallet();

  const metoken = orbisProfile?.metoken;

  const [serviceInput, setServiceInput] = useState<IServiceInput>(EMPTY_SERVICE);

  const [services, setServices] = useState<IService[]>(orbisProfile?.services || []);
  const [errors, setErrors] = useState<KeyValuePair<string>>({});

  const setServiceInputs = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setServiceInput({ ...serviceInput, [name]: value });
  };

  const [priceEstimationData, setPriceEstimationData] = useState<IMetokenDetails | null>(null);
  const [isFetchingData, setIsFetchingData] = useState<boolean>(true);

  useEffect(() => {
    initData();
  }, [metoken, provider, address]);

  const initData = async () => {
    setIsFetchingData(true);
    if (address) {
      try {
        const res = await getMetoken(address);
        setPriceEstimationData(res);
        setIsFetchingData(false);
      } catch (e) {
        console.log(e);
      }
    }
  };

  const options: Array<IJsxDropdownOption> = [
    {
      value: metoken?.symbol || "",
      displayText: metoken?.symbol || "",
      logo: orbisProfile?.pfp || "",
      isIpfsLogo: true,
    },
    {
      value: "DAI",
      displayText: `DAI`,
      logo: dai.src,
      isIpfsLogo: false,
    },
  ];
  const [tokenOption, setTokenOption] = useState<IJsxDropdownOption>(options[0]);
  const [addingService, setAddingService] = useState(false);
  const [deletingService, setDeletingService] = useState(false);
  const [updatingService, setUpdatingService] = useState(false);
  const [serviceToUpdate, setServiceToUpdate] = useState<IService>();

  const validateFormData = () => {
    const { name, description } = serviceInput;
    let _errors = {};
    if (name === "") _errors = { ..._errors, name: "Name can not be empty" };
    if (description === "") _errors = { ..._errors, description: "Description can not be empty" };
    return {
      status: Object.keys(_errors).length === 0,
      validationErrors: _errors,
    };
  };

  const handleAddService = async () => {
    const { name, description, cost } = serviceInput;
    setErrors({});
    const { status, validationErrors } = validateFormData();
    if (!status) {
      setErrors(validationErrors);
      return;
    }
    setAddingService(true);
    const token = tokenOption.value;
    const updatedServices = [
      ...(orbisProfile?.services || []),
      {
        id: generateRandomString(6),
        name,
        description,
        cost: Number(cost),
        token,
      },
    ];
    try {
      await updateProfile({ ...orbisProfile, services: updatedServices });
      setServices(updatedServices);
      setServiceInput(EMPTY_SERVICE);
      toast.success("Service added successfully");
    } catch (error) {
      // eslint-disable-next-line
      console.log(error);
      toast.error("Could not add service.");
    } finally {
      setAddingService(false);
    }
  };

  const handleDeleteService = async (id: string) => {
    try {
      setDeletingService(true);
      const updatedServices = services.filter(service => service.id !== id);
      await updateProfile({ ...orbisProfile, services: updatedServices });
      setServices(updatedServices);
      toast.success("Service added successfully");
    } catch (error) {
      // eslint-disable-next-line
      console.log(error);
      toast.error("Could not add service.");
    } finally {
      setDeletingService(false);
    }
  };

  const handleUpdateService = async (id: string) => {
    try {
      const { name, description, cost } = serviceInput;
      if (name === "" || description === "") return;
      setUpdatingService(true);
      const token = tokenOption.value;
      const excludedServices = services.filter(service => service.id !== id);
      const updatedServices = [
        ...excludedServices,
        {
          id,
          name,
          description,
          cost: Number(cost),
          token,
        },
      ];
      await updateProfile({ ...orbisProfile, services: updatedServices });
      setServices(updatedServices);
      setServiceToUpdate(undefined);
      setServiceInput(EMPTY_SERVICE);
      toast.success("Service added successfully");
    } catch (error) {
      // eslint-disable-next-line
      console.log(error);
      toast.error("Could not add service.");
    } finally {
      setUpdatingService(false);
    }
  };

  const onUpdate = (id: string) => {
    const serviceToUpdate = services.find(service => service.id === id);
    if (!serviceToUpdate) return;
    const { id: serviceId, ...rest } = serviceToUpdate;
    setServiceInput({ ...rest });
    setTokenOption(serviceToUpdate.token === "DAI" ? options[0] : options[1]);
    setServiceToUpdate(serviceToUpdate);
  };

  const onCancelUpdate = () => {
    setServiceInput(EMPTY_SERVICE);
    setServiceToUpdate(undefined);
  };

  const isMobile = !useMediaQuery(`(min-width: ${breakpoints.sm}px)`);

  return (
    <Styled.ServicesWrapper>
      {!isMobile && <Styled.ServicesHeading>Services</Styled.ServicesHeading>}
      <Styled.ServicesDescription>
        What are some interesting services people can hire you to complete for them? These will be
        listed publicly on your profile.
      </Styled.ServicesDescription>
      <Styled.Separator></Styled.Separator>
      {services.map((service, index) => {
        return (
          <ServiceRow
            key={index}
            deletingService={deletingService}
            service={service}
            handleDeleteService={handleDeleteService}
            onUpdate={onUpdate}
            priceEstimationData={priceEstimationData}
            isFetchingData={isFetchingData}
          />
        );
      })}
      <ServiceForm
        serviceInput={serviceInput}
        addingService={addingService}
        handleAddService={handleAddService}
        setServiceInputs={setServiceInputs}
        tokenOption={tokenOption}
        setTokenOption={setTokenOption}
        options={options}
        hasServices={services.length > 0}
        handleUpdateService={handleUpdateService}
        onCancelUpdate={onCancelUpdate}
        serviceToUpdate={serviceToUpdate}
        updatingService={updatingService}
        errors={errors}
        priceEstimationData={priceEstimationData}
      />
    </Styled.ServicesWrapper>
  );
};
