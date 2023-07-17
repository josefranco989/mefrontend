import { FC, useEffect, useState } from "react";
import { Button } from "components/Button";
import { useAuth } from "contexts/Auth";
import { useWallet } from "hooks/useWallet";
import { formatCurrency, parseCurrencyAsBigNumber } from "utilities/helpers";
import { IServiceRowProps } from "./types";
import caret from "@public/images/icons/caret.svg";
import * as Styled from "./styles";
import { useFoundryContract } from "hooks/contracts/useFoundryContract";

export const ServiceRow: FC<IServiceRowProps> = ({
  service,
  handleDeleteService,
  deletingService,
  onUpdate,
}) => {
  const { id, name, description, cost, token } = service;
  const { orbisProfile } = useAuth();
  const metoken = orbisProfile?.metoken;
  const { provider, address } = useWallet();
  const [open, setOpen] = useState(false);
  const [collateralAmount, setCollateralAmount] = useState("");

  const { calculateMeTokensMinted, calculateAssetsReturned } = useFoundryContract();

  useEffect(() => {
    // console.log("EACH SERVICE: ", service)
    if (!metoken || !provider || !address) return;
    (async () => {
      const res =
        token === "DAI"
          ? await calculateMeTokensMinted(metoken.address, parseCurrencyAsBigNumber(cost, "DAI"))
          : await calculateAssetsReturned(
              metoken.address,
              parseCurrencyAsBigNumber(cost, metoken.symbol),
              address,
            );
      const formattedCurrency = formatCurrency(res.toString(), token);
      setCollateralAmount(formattedCurrency);
    })();
    // eslint-disable-next-line
  }, [metoken, provider, cost, token, address]);

  return (
    <Styled.ServiceRow>
      <Styled.ServiceInfo>
        <Styled.RowLeft>
          <Styled.LeftName>{name}</Styled.LeftName>
          <Styled.LeftRemaining>{description}</Styled.LeftRemaining>
        </Styled.RowLeft>
        <Styled.RowRight>
          {token === "DAI" ? (
            <Styled.RightCost>
              <Styled.CostMetoken>
                {Number(collateralAmount).toFixed(2)} {metoken?.symbol}
              </Styled.CostMetoken>
              <Styled.CostUsd>${cost.toFixed(2)} USD</Styled.CostUsd>
            </Styled.RightCost>
          ) : (
            <Styled.RightCost>
              <Styled.CostMetoken>
                {cost.toFixed(2)} {token}
              </Styled.CostMetoken>
              <Styled.CostUsd>${Number(collateralAmount).toFixed(2)} USD</Styled.CostUsd>
            </Styled.RightCost>
          )}
          <Styled.RightMore onClick={() => setOpen(!open)}>
            {open ? "Less" : "More"}
            <Styled.Caret
              alt="Caret"
              src={caret.src}
              style={{
                transform: open ? "rotate(180deg)" : "rotate(0deg)",
              }}
            />
          </Styled.RightMore>
        </Styled.RowRight>
      </Styled.ServiceInfo>
      {open && (
        <Styled.RowDetails>
          {/* <div className={styles.row__description}>{description}</div> */}
          <Styled.ButtonWrapper>
            <Button
              variant="secondary"
              onClick={() => handleDeleteService(id)}
              loading={deletingService}
            >
              Delete
            </Button>
            <Button onClick={() => onUpdate(id)}>Edit</Button>
          </Styled.ButtonWrapper>
        </Styled.RowDetails>
      )}
    </Styled.ServiceRow>
  );
};
