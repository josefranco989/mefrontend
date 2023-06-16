import MainLayout from "components/Layouts/MainLayout";
import { InboxSkeleton } from "components/UI/Inbox/InboxSkeleton";

export default function Test() {
  return (
    <MainLayout>
      {/* <></> */}
      <InboxSkeleton />
    </MainLayout>
  );
}
