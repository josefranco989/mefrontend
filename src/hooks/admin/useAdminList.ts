import { fetchAdminList } from "api/admin";
import { useEffect, useState } from "react";
import { IUser } from "utilities/types";

export const useAdminList = () => {
  const [adminList, setAdminList] = useState<IUser[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      const admins = await fetchAdminList();
      setAdminList(admins);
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

  return { adminList, loading, update };
};
