import { fetchPriorityOwners } from "api/admin";
import { useEffect, useState } from "react";
import { IUser } from "utilities/types";

export const usePriorityOwners = () => {
  const [priorityOwners, setPriorityOwners] = useState<IUser[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      const admins = await fetchPriorityOwners();
      setPriorityOwners(admins);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    (async () => {
      await fetchData();
    })();
  }, []);

  const update = async () => {
    await fetchData();
  };

  return { priorityOwners, loading, update };
};
