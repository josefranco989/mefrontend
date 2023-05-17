import { FC, useEffect, useState } from "react";
import { Button } from "components/Button";
import { useAuth } from "contexts/Auth";
import { useWallet } from "hooks/useWallet";
import { formatCurrency, parseCurrencyAsBigNumber } from "utilities/helpers";
import { ADDRESS_ZERO } from "web3/constants";
import { calculateAssetsReturned, calculateMeTokensMinted } from "utilities/helpers";
import { IServiceRowProps } from "./types";
import caret from "@public/images/icons/caret.svg";
import * as Styled from "./styles";

const { REACT_APP_DIAMOND_CONTRACT: DIAMOND_CONTRACT } = process.env;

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

  useEffect(() => {
    if (!DIAMOND_CONTRACT || !metoken || !provider) return;
    // (async () => {
    //   const res =
    //     token === "DAI"
    //       ? await calculateMeTokensMinted(
    //           provider,
    //           DIAMOND_CONTRACT,
    //           metoken.address,
    //           parseCurrencyAsBigNumber(cost, "DAI"),
    //         )
    //       : await calculateAssetsReturned(
    //           provider,
    //           DIAMOND_CONTRACT,
    //           metoken.address,
    //           parseCurrencyAsBigNumber(cost, metoken.symbol),
    //           address || ADDRESS_ZERO,
    //         );
    //   const formattedCurrency = formatCurrency(res.toString(), token);
    //   setCollateralAmount(formattedCurrency);
    // })();
  }, [metoken, provider, cost, token, address]);

  console.log(caret);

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
              <Styled.CostMetoken>${cost.toFixed(2)} USD</Styled.CostMetoken>
              <Styled.CostUsd>
                {Number(collateralAmount).toFixed(2)} ${token}
              </Styled.CostUsd>
            </Styled.RightCost>
          ) : (
            <Styled.RightCost>
              <Styled.CostMetoken>
                {cost.toFixed(2)} ${token}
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
