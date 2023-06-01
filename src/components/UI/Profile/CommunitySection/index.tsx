import Table from "components/Table";
import { ACTIVITY_COLUMNS, HOLDER_COLUMNS, TABLE_FILTERS } from "./data";
import { useEffect, useMemo, useRef, useState } from "react";
import { usePaginatedTransactions } from "hooks/useTransactions";
import { BigNumber, providers } from "ethers";
import { IMetokenDetails } from "utilities/types/metoken";
import { RPC_URLS } from "web3/constants";
import { getHubDetails } from "web3/hub";
import { getMetoken } from "web3/metoken";
import * as Styled from "./styles";
import { Box, CircularProgress, useMediaQuery } from "@mui/material";
import { breakpoints } from "styles/theme";
import { ShouldRender } from "components/ShoulRender";
import theme from "styles/theme/theme";
import { Dropdown } from "components/Dropdown";
import { useHoldingState } from "hooks/useHoldingState";
import { formatCurrency } from "utilities/helpers";
import { useInView } from "react-intersection-observer";

const provider = new providers.JsonRpcProvider(RPC_URLS[Number(process.env.NEXT_PUBLIC_CHAIN_ID)]);

export const CommunitySection = () => {
  // Transactions
  const [skipTransactions, setSkipTransactions] = useState(0);
  const [fetchedTransactions, setFetchedTransaction] = useState<any>([]);
  // const fetchedOnce = useRef(false);
  // const stopFetching = useRef(false);
  const [loadingToken, setLoadingToken] = useState(false);
  const [metoken, setMetoken] = useState<IMetokenDetails | null>(null);
  const [tableFilter, setTableFilter] = useState(TABLE_FILTERS[0]);
  const { transactions, fetching: fetchingTransaction } = usePaginatedTransactions(
    0,
    12,
    skipTransactions,
    metoken,
  );
  const { holdingState, fetching: fetchingHoldingState } = useHoldingState(
    0,
    "0x791deaa46a54ab16939b889c74e4cccbb4ab095d",
    metoken,
  );
  const { ref, inView } = useInView();
  // const [hub, setHub] = useState<HubDetails | undefined>(undefined);

  // console.log({ fetchingTransaction, skipTransactions });

  useEffect(() => {
    if (fetchingTransaction) return;
    if (inView) setSkipTransactions(skipTransactions + 12);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  // console.log(fetchedTransactions.length);

  useEffect(() => {
    console.log("Running");
    if (fetchingTransaction) return;
    setFetchedTransaction([...fetchedTransactions, ...transactions]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [transactions]);

  useEffect(() => {
    (async () => {
      // TODO: Get information from subgraph
      setLoadingToken(true);
      const token = await getMetoken(
        "0x791deaa46a54ab16939b889c74e4cccbb4ab095d",
        "0x791deaa46a54ab16939b889c74e4cccbb4ab095d",
      );
      setLoadingToken(false);
      setMetoken(token);
      if (!token) return;
      // TODO: Get information from subgraph
      // const details = await getHubDetails(provider);
      // if (details) setHub(details);
      // const thresholdRes = await getTokenThreshold(id);
      // if (thresholdRes.status === 404) {
      //   setTokenThreshold("0");
      // } else {
      //   const { message_token_threshold } = await thresholdRes.json();
      //   setTokenThreshold(message_token_threshold);
      // }
    })();
  }, [provider]);

  const [tokenPrice, tvl] = useMemo(() => {
    if (!metoken) return [0, 0];
    const { symbol, balancePooled, balanceLocked, supply } = metoken;

    const numBalancePooled = formatCurrency(balancePooled, symbol);
    const numSupply = formatCurrency(supply, symbol);
    const tokenPrice = Number(numBalancePooled) / 0.5 / Number(numSupply);

    const tvl = BigNumber.from(balancePooled).add(BigNumber.from(balanceLocked));
    const formattedTvl = formatCurrency(tvl.toString(), symbol);

    return [tokenPrice, formattedTvl];
  }, [metoken]);

  const filteredTransactions = useMemo(() => {
    return fetchedTransactions.filter(
      // eslint-disable-next-line
      (tx: any) => {
        return !tableFilter.value || tx.activity === tableFilter.value;
      },
    );
  }, [tableFilter, fetchedTransactions]);

  const newHoldingState = useMemo(() => {
    if (!holdingState) return [];
    return holdingState?.holders
      .map(state => ({
        ...state,
        value: Number(state.amount) * tokenPrice,
      }))
      .filter(state => state.amount !== "0");
  }, [tokenPrice, holdingState]);

  const sm = useMediaQuery(`(min-width: ${breakpoints.sm}px)`);

  const TABLE_VIEWS = ["Activity", `Holders (${newHoldingState.length ?? 0})`];
  const [tableView, setTableView] = useState(TABLE_VIEWS[0]);

  return (
    <Styled.CommunityWrapper>
      <Styled.CommunityHeadingWrapper>
        <Styled.CommunityHeading variant="ui_text3">Community</Styled.CommunityHeading>
      </Styled.CommunityHeadingWrapper>
      <ShouldRender condition={sm}>
        <Styled.TableOptionsSection>
          <Styled.TableOptions>
            {TABLE_VIEWS.map(view => (
              <Styled.TableOption
                key={view}
                active={view === tableView}
                onClick={() => setTableView(view)}
                variant={view === tableView ? "ui_text6" : "ui_sm"}
              >
                {view}
              </Styled.TableOption>
            ))}
          </Styled.TableOptions>
          {tableView === "Activity" && (
            <Styled.TableOptions>
              {TABLE_FILTERS.map(filter => (
                <Styled.TableOption
                  key={filter.label}
                  onClick={() => setTableFilter(filter)}
                  active={filter.label === tableFilter.label}
                  variant={filter.label === tableFilter.label ? "ui_text6" : "ui_sm"}
                >
                  {filter.label}
                </Styled.TableOption>
              ))}
            </Styled.TableOptions>
          )}
        </Styled.TableOptionsSection>
      </ShouldRender>
      <ShouldRender condition={!sm}>
        <Styled.TableOptionsSection>
          <Dropdown
            options={TABLE_VIEWS}
            selected={tableView}
            setSelected={view => setTableView(view)}
          />
          {tableView === "Activity" && (
            <Dropdown
              options={TABLE_FILTERS.map(filter => filter.label)}
              selected={tableFilter.label}
              setSelected={filter =>
                setTableFilter(
                  TABLE_FILTERS.find(tblFilter => tblFilter.label === filter) ?? TABLE_FILTERS[0],
                )
              }
            />
          )}
        </Styled.TableOptionsSection>
      </ShouldRender>
      <ShouldRender condition={tableView === "Activity"}>
        <Table columns={ACTIVITY_COLUMNS} rows={filteredTransactions} />
        <div ref={ref}></div>
        {fetchingTransaction && (
          <Box sx={{ display: "flex" }}>
            <CircularProgress sx={{ color: theme.palette.glass400 }} />
          </Box>
        )}
      </ShouldRender>
      <ShouldRender condition={tableView !== "Activity"}>
        <Table columns={HOLDER_COLUMNS} rows={newHoldingState} />
      </ShouldRender>
    </Styled.CommunityWrapper>
  );
};
