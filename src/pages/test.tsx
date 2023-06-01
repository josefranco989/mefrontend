import MainLayout from "components/Layouts/MainLayout";
import { CommunitySection } from "components/UI/Profile/CommunitySection";
import { useEffect, useMemo, useState } from "react";
import { formatCurrency } from "utilities/helpers";
import { IMetokenDetails } from "utilities/types/metoken";
import { getMetoken } from "web3/metoken";

export default function Test() {
  const [loadingToken, setLoadingToken] = useState(false);
  const [metoken, setMetoken] = useState<IMetokenDetails | null>(null);

  useEffect(() => {
    (async () => {
      setLoadingToken(true);
      const token = await getMetoken(
        "0x791deaa46a54ab16939b889c74e4cccbb4ab095d",
        "0x791deaa46a54ab16939b889c74e4cccbb4ab095d",
      );
      setLoadingToken(false);
      setMetoken(token);
    })();
  }, []);

  const tokenPrice = useMemo(() => {
    if (!metoken) return 0;
    const { symbol, balancePooled, supply } = metoken;

    const numBalancePooled = formatCurrency(balancePooled, symbol);
    const numSupply = formatCurrency(supply, symbol);
    const tokenPrice = Number(numBalancePooled) / 0.5 / Number(numSupply);

    return tokenPrice;
  }, [metoken]);

  return (
    <MainLayout>
      <CommunitySection
        ownerAddress={"0x791deaa46a54ab16939b889c74e4cccbb4ab095d"}
        metoken={metoken}
        tokenPrice={tokenPrice}
      />
    </MainLayout>
  );
}
