import { FC, useEffect, useState } from "react";
import { Button } from "components/Button";
import { useAuth } from "contexts/Auth";
import { useWallet } from "hooks/useWallet";
import {
  calculateRequiredCollateral,
  formatCurrency,
  parseCurrencyAsBigNumber,
} from "utilities/helpers";
import { IServiceRowProps } from "./types";
import caret from "@public/images/icons/caret.svg";
import * as Styled from "./styles";
import { useFoundryContract } from "hooks/contracts/useFoundryContract";
import { BigNumber } from "ethers";
import { Skeleton } from "@mui/material";

export const ServiceRow: FC<IServiceRowProps> = ({
  service,
  handleDeleteService,
  deletingService,
  onUpdate,
  priceEstimationData,
  isFetchingData,
}) => {
  const { id, name, description, cost, token } = service;
  const { orbisProfile } = useAuth();
  const metoken = orbisProfile?.metoken;
  const { provider, address } = useWallet();
  const [open, setOpen] = useState(false);
  const [collateralAmount, setCollateralAmount] = useState("");

  const { calculateMeTokensMinted } = useFoundryContract();

  useEffect(() => {
    if (!metoken || !provider || !address) return;
    (async () => {
      const res =
        token === "DAI"
          ? await calculateMeTokensMinted(metoken.address, parseCurrencyAsBigNumber(cost, "DAI"))
          : priceEstimationData
          ? calculateRequiredCollateral(
              BigNumber.from(priceEstimationData?.balancePooled),
              BigNumber.from("1"),
              BigNumber.from(priceEstimationData?.baseY),
              parseCurrencyAsBigNumber(cost),
              BigNumber.from(priceEstimationData?.reserveWeight),
              BigNumber.from(priceEstimationData?.supply),
            )
          : BigNumber.from("0");
      const formattedCurrency = formatCurrency(res.toString(), token);
      setCollateralAmount(formattedCurrency);
    })();
    // eslint-disable-next-line
  }, [metoken, provider, cost, priceEstimationData, token, address]);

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
              <Styled.CostUsd>
                {isFetchingData ? (
                  <Skeleton
                    variant="rectangular"
                    width={100}
                    height={"1em"}
                    style={{ borderRadius: "5px" }}
                  />
                ) : (
                  <>~ ${cost.toFixed(2)} USD</>
                )}
              </Styled.CostUsd>
            </Styled.RightCost>
          ) : (
            <Styled.RightCost>
              <Styled.CostMetoken>
                {cost.toFixed(2)} {token}
              </Styled.CostMetoken>
              <Styled.CostUsd>
                {isFetchingData ? (
                  <Skeleton
                    variant="rectangular"
                    width={100}
                    height={"1em"}
                    style={{ borderRadius: "5px" }}
                  />
                ) : (
                  <>~ ${Number(collateralAmount).toFixed(2)} USD</>
                )}
              </Styled.CostUsd>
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
