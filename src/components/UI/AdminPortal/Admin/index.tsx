import React, { useState } from "react";
import Button from "components/Button";
import { getShortenedAddress } from "utilities/helpers";
import { useAdminList } from "hooks/admin/useAdminList";
import { toast } from "react-toastify";
import { addAdmin, deleteAdmin } from "api/admin";
import { ShouldRender } from "components/ShoulRender";
import { Spinner } from "components/Spinner";
import * as Styled from "./styles";

export const AdminComponent = () => {
  const [adminAddress, setAdminAddress] = useState("");
  const { adminList, loading, update } = useAdminList();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAdminAddress(e.target.value);
  };

  const handleAddAdmin = async () => {
    try {
      const addedAdmin = await addAdmin(adminAddress);
      if (addedAdmin) toast.info("Admin added successfully.");
      else toast.info("Could not add admin.");
    } catch (error: any) {
      toast.warn(error.response.data.message);
    }
    update();
  };

  const handleDeleteAdmin = async (address: string) => {
    try {
      const deletedAdmin = await deleteAdmin(address);
      if (deletedAdmin) toast.info("Admin removed successfully.");
      else toast.info("Could not remove admin.");
    } catch (error: any) {
      toast.warn(error.response.data.message);
    }
    update();
  };

  return (
    <Styled.AdminWrapper>
      <Styled.SubTitle variant="ui_text3">Admins Interface:</Styled.SubTitle>
      <Styled.InterfacePill>
        <Styled.PillInput
          value={adminAddress}
          name="adminAddress"
          placeholder="Admin's Address"
          onChange={handleInputChange}
        />
        <Button onClick={handleAddAdmin}>Add</Button>
      </Styled.InterfacePill>
      <Styled.PillsContainer>
        {adminList.map((admin, index) => (
          <Styled.Pill key={`${admin}-${index}`}>
            <div>
              <Styled.PillText>{admin.publicProfile.username}</Styled.PillText>
              <Styled.PillText>{getShortenedAddress(admin.address)}</Styled.PillText>
            </div>
            <Button onClick={() => handleDeleteAdmin(admin.address)}>Remove</Button>
          </Styled.Pill>
        ))}
        <ShouldRender condition={loading}>
          <Spinner />
        </ShouldRender>
      </Styled.PillsContainer>
    </Styled.AdminWrapper>
  );
};
