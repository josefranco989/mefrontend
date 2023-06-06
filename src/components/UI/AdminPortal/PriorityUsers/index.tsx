import React, { useEffect, useState } from "react";
import Button from "components/Button";
import { DragDropContext, Draggable, DropResult } from "react-beautiful-dnd";
import { StrictModeDroppable } from "components/StrictDroppable";
import { usePriorityOwners } from "hooks/admin/usePriorityOwners";
import { IUser } from "utilities/types";
import { arrayEquals, getShortenedAddress } from "utilities/helpers";
import { addPriorityOwner, deletePriorityOwner, reOrderPriorityOwner } from "api/admin";
import { toast } from "react-toastify";
import { ShouldRender } from "components/ShoulRender";
import { Spinner } from "components/Spinner";
import * as Styled from "./styles";

export const PriorityUsersComponent = () => {
  const [priorityAddress, setPriorityAddress] = useState("");
  const { priorityOwners, loading: fetchingPriorityOwners, update } = usePriorityOwners();
  const [newOrderOwners, setNewOrderOwners] = useState<IUser[]>([]);
  const [adding, setAdding] = useState(false);
  const [removing, setRemoving] = useState(false);
  const [reordering, setReordering] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPriorityAddress(e.target.value);
  };

  useEffect(() => {
    setNewOrderOwners(priorityOwners);
  }, [priorityOwners]);

  const handleAddPriorityOwner = async () => {
    try {
      setAdding(true);
      const priorityOwner = await addPriorityOwner(priorityAddress);
      if (priorityOwner) toast.info("Priority owner added successfully.");
      else toast.info("Could not add priority owner.");
    } catch (error: any) {
      toast.warn(error.response.data.message);
    } finally {
      setPriorityAddress("");
      setAdding(false);
    }
    update();
  };

  const handleDeletePriorityOwner = async (address: string) => {
    try {
      setRemoving(true);
      const priorityOwner = await deletePriorityOwner(address);
      if (priorityOwner) toast.info("Priority owner deleted successfully.");
      else toast.info("Could not delete priority owner.");
    } catch (error: any) {
      console.log(error);
      toast.warn(error?.response?.data?.message);
    } finally {
      setRemoving(false);
    }
    update();
  };

  const onDragEnd = (result: DropResult) => {
    const { source, destination } = result;
    if (!destination) return;
    if (source.index === destination?.index) return;
    // Remove item from source.index and insert it at destination.index
    const newOrder = [...newOrderOwners];
    const removedItem = newOrder.splice(source.index, 1);
    newOrder.splice(destination.index, 0, ...removedItem);
    setNewOrderOwners(newOrder);
  };

  const handleChangeOrder = async () => {
    try {
      setReordering(true);
      const newList = newOrderOwners.reduce<IUser[]>((acc, item, index) => {
        if (priorityOwners[index]?.address === item.address) return acc;
        item.priorityRank = priorityOwners.length - index;
        acc.push(item);
        return acc;
      }, []);
      await reOrderPriorityOwner(newList);
      update();
    } catch (error) {
      console.log(error);
    } finally {
      setReordering(false);
    }
  };

  return (
    <Styled.PriorityUsersWrapper>
      <Styled.SubTitle variant="ui_text3">Priority Owners Interface:</Styled.SubTitle>
      <Styled.InterfacePill>
        <Styled.PillInput
          value={priorityAddress}
          name="priorityAddress"
          placeholder="Priority Owner's Address"
          onChange={handleInputChange}
        />
        <Button onClick={handleAddPriorityOwner} loading={adding}>
          {adding ? "Adding" : "Add"}
        </Button>
      </Styled.InterfacePill>
      <DragDropContext onDragEnd={onDragEnd}>
        <StrictModeDroppable droppableId="droppable-1">
          {(provided, snapshot) => {
            return (
              <Styled.PillsContainer
                ref={provided.innerRef}
                // style={{ backgroundColor: snapshot.isDraggingOver ? 'blue' : 'grey' }}
                {...provided.droppableProps}
              >
                {newOrderOwners.map((owner, index) => (
                  <Draggable
                    draggableId={`draggable-${index}`}
                    index={index}
                    key={`${owner}-${index}`}
                  >
                    {(provided, snapshot) => (
                      <Styled.Pill
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                      >
                        <div>
                          <Styled.PillText>{owner.publicProfile.username}</Styled.PillText>
                          <Styled.PillText>{getShortenedAddress(owner.address)}</Styled.PillText>
                        </div>
                        <Button
                          onClick={() => handleDeletePriorityOwner(owner.address)}
                          loading={removing}
                        >
                          {removing ? "Removing" : "Remove"}
                        </Button>
                      </Styled.Pill>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </Styled.PillsContainer>
            );
          }}
        </StrictModeDroppable>
      </DragDropContext>
      <ShouldRender condition={fetchingPriorityOwners}>
        <Spinner />
      </ShouldRender>
      {!arrayEquals(newOrderOwners, priorityOwners) && (
        <Button onClick={handleChangeOrder} loading={reordering}>
          {reordering ? "Reordering" : "Change order"}
        </Button>
      )}
    </Styled.PriorityUsersWrapper>
  );
};
