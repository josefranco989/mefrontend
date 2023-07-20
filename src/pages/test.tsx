import { useState } from "react";
import { InteractionModal } from "components/InteractionModal";
import MainLayout from "components/Layouts/MainLayout";

export default function Test() {
  const [open, setOpen] = useState(true);
  return (
    <MainLayout>
      <InteractionModal open={open} onClose={() => setOpen(false)} text="Something" />
    </MainLayout>
  );
}
