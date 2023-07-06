import MainLayout from "components/Layouts/MainLayout";
import { InboxSkeleton } from "components/UI/Inbox/InboxSkeleton";
import { useBalances } from "hooks/contracts/useBalances";

export default function Test() {
  const balances = useBalances("0xa708237fbba82c801b93505fa942b77cf9affd07");
  console.log(balances);
  return (
    <MainLayout>
      {/* <></> */}
      <InboxSkeleton />
    </MainLayout>
  );
}
