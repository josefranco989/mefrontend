import { Button } from "components/Button";
import { IOrbisProfile, IService } from "utilities/types";
import { useWallet } from "hooks/useWallet";
import { useConversation } from "hooks/useConversations";
import { FC, useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import cube from "@public/images/icons/cube.svg";
import { completeTransaction, createSpendTransaction } from "api/transactions";
import { useRouter } from "next/router";
import { getTransactionUrl, getChecksumAddress } from "web3/helpers";
import { useFoundryContract } from "hooks/contracts/useFoundryContract";
import {
  calculateRequiredCollateral,
  formatCurrency,
  parseCurrencyAsBigNumber,
} from "utilities/helpers";
import { useMetokenContract } from "hooks/contracts/useMetokenContract";
import { useXmtp } from "contexts/Xmtp";
import { IMetokenDetails } from "utilities/types/metoken";
import * as Styled from "./styles";
import { BookServiceModal } from "components/BookServiceModal";
import { BigNumber, Signer } from "ethers";
import { IUseBalances } from "hooks/contracts/useBalances";
import Image from "next/image";
import { useAuth } from "contexts/Auth";

const chainId = process.env.NEXT_PUBLIC_CHAIN_ID;

interface ServiceRowProps {
  ownProfile: boolean;
  metoken: IMetokenDetails;
  profile: IOrbisProfile;
  service: IService;
  balances: IUseBalances;
  // refreshProfie: () => void;
  // updateMeTokenState: () => Promise<void>;
}

export const ServiceRow: FC<ServiceRowProps> = ({
  service,
  ownProfile,
  metoken,
  profile,
  balances,
  // refreshProfie,
  // updateMeTokenState,
}) => {
  const { name, description, cost, token } = service;
  const router = useRouter();
  const { isConnected } = useAuth();
  const { signer, address } = useWallet();
  const { sendMessage } = useConversation(getChecksumAddress(profile.address || ""));
  const [collateralAmount, setCollateralAmount] = useState("");
  const [open, setOpen] = useState(false);

  const [loadingMessage, setLoadingMessage] = useState("");
  const [txUrl, setTxUrl] = useState("");

  const { calculateMeTokensMinted } = useFoundryContract();
  const { transfer } = useMetokenContract(metoken.address, signer as Signer);

  const onEdit = () => {
    router.push("/settings?tab=services");
  };

  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_DIAMOND_CONTRACT || !metoken) return;
    (async () => {
      const res =
        token === "DAI"
          ? await calculateMeTokensMinted(metoken.address, parseCurrencyAsBigNumber(cost, "DAI"))
          : calculateRequiredCollateral(
              BigNumber.from(metoken?.balancePooled),
              BigNumber.from("1"),
              BigNumber.from(metoken?.baseY),
              parseCurrencyAsBigNumber(cost),
              BigNumber.from(metoken?.reserveWeight),
              BigNumber.from(metoken?.supply),
            );
      const formattedCurrency = formatCurrency(res.toString(), token);
      setCollateralAmount(formattedCurrency);
    })();
    // eslint-disable-next-line
  }, [metoken, cost, token, address]);

  const onBookService = async (memo = "") => {
    if (!(chainId && metoken?.address && metoken?.symbol && profile.address && service.cost !== 0))
      return;
    try {
      setLoadingMessage("Sending tokens");
      const tx = await transfer(profile.address, service.cost.toString(), metoken?.symbol);

      if (!tx) {
        toast.error("Error sending meToken");
        return;
      }
      setTxUrl(getTransactionUrl(Number(chainId), tx.hash));

      const transaction = await createSpendTransaction({
        to: profile.address.toLowerCase(),
        from: address as string,
        hash: tx.hash,
      });
      if (!transaction) {
        // eslint-disable-next-line no-console
        console.error("Failed to email meToken owner");
      }

      setLoadingMessage("Verifying transaction");
      const { status } = await tx.wait();
      if (transaction) {
        const success = await completeTransaction({ hash: transaction?.hash });
        if (!success) {
          // eslint-disable-next-line no-console
          console.error("Failed to email meToken owner");
        }
      }

      setLoadingMessage("Notifying owner");
      await sendMessage(memo);

      if (status === 1) {
        toast.success("meTokens successfully sent");
        // refreshProfie();
        // updateMeTokenState();
        setOpen(false);
      } else toast.error("Error sending meTokens");
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error(e);
      toast.error("Error sending meTokens");
    } finally {
      setTxUrl("");
      setLoadingMessage("");
    }
  };

  const askedOnce = useRef(false);
  const { connected, connectXmtp, initXmtp } = useXmtp();

  useEffect(() => {
    if (!connected && signer && open && !askedOnce.current) {
      (async () => {
        connectXmtp(signer);
        await initXmtp(signer);
      })();
      askedOnce.current = true;
    }
    //eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return (
    <>
      <Styled.EachServiceContainer>
        <Styled.ServiceIconColumn>
          <Image alt="Send Message" src={cube.src} width={16} height={16} />
        </Styled.ServiceIconColumn>
        <Styled.ServiceNameColumn>
          <div>
            <Styled.ServiceTitle>{name}</Styled.ServiceTitle>
            <Styled.ServiceSubTitle>{description}</Styled.ServiceSubTitle>
          </div>
        </Styled.ServiceNameColumn>
        <Styled.ServicePriceColumn>
          {token === "DAI" ? (
            <div>
              <Styled.ServicePrice>
                {Number(collateralAmount).toFixed(2)} ${metoken.symbol}
              </Styled.ServicePrice>
              <Styled.ServiceSubTitle>${cost.toFixed(2)} USD</Styled.ServiceSubTitle>
            </div>
          ) : (
            <div>
              <Styled.ServicePrice>
                {cost.toFixed(2)} ${token}
              </Styled.ServicePrice>
              <Styled.ServiceSubTitle>
                ${Number(collateralAmount).toFixed(2)} USD
              </Styled.ServiceSubTitle>
            </div>
          )}
        </Styled.ServicePriceColumn>
        {isConnected ? (
          <Styled.ServiceButtonColumn>
            {ownProfile ? (
              <Button rounded onClick={onEdit}>
                Edit
              </Button>
            ) : (
              <Button rounded onClick={() => setOpen(true)}>
                Book
              </Button>
            )}
          </Styled.ServiceButtonColumn>
        ) : (
          <Styled.ServiceButtonColumn>
            <Button rounded disabled>
              Book
            </Button>
          </Styled.ServiceButtonColumn>
        )}
      </Styled.EachServiceContainer>

      <BookServiceModal
        open={open}
        onBookService={onBookService}
        onClose={() => setOpen(false)}
        profile={profile}
        metoken={metoken}
        service={service}
        loadingMessage={loadingMessage}
        txUrl={txUrl}
        balances={balances}
      />
    </>
  );
};
