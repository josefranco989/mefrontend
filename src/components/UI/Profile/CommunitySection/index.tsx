import { FC, useEffect, useMemo, useState } from "react";
import { Box, CircularProgress, useMediaQuery } from "@mui/material";
import { useInView } from "react-intersection-observer";
import Table from "components/Table";
import theme from "styles/theme/theme";
import { usePaginatedTransactions } from "hooks/useTransactions";
import { useHoldingState } from "hooks/useHoldingState";
import { IMetokenDetails } from "utilities/types/metoken";
import { breakpoints } from "styles/theme";
import { ShouldRender } from "components/ShoulRender";
import { Dropdown } from "components/Dropdown";
import { ACTIVITY_COLUMNS, HOLDER_COLUMNS, TABLE_FILTERS } from "./data";
import * as Styled from "./styles";

interface CommunitySectionProps {
  ownerAddress: string;
  metoken: IMetokenDetails | null;
  tokenPrice: number;
}

export const CommunitySection: FC<CommunitySectionProps> = ({
  ownerAddress,
  metoken,
  tokenPrice,
}) => {
  const [skipTransactions, setSkipTransactions] = useState(0);
  const [fetchedTransactions, setFetchedTransaction] = useState<any>([]);
  const [tableFilter, setTableFilter] = useState(TABLE_FILTERS[0]);
  const { transactions, fetching: fetchingTransaction } = usePaginatedTransactions(
    0,
    12,
    skipTransactions,
    metoken,
  );
  const { holdingState, fetching: fetchingHoldingState } = useHoldingState(
    0,
    ownerAddress,
    metoken,
  );
  const { ref, inView } = useInView();

  useEffect(() => {
    if (fetchingTransaction) return;
    if (inView) setSkipTransactions(skipTransactions + 12);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  useEffect(() => {
    if (fetchingTransaction) return;
    setFetchedTransaction([...fetchedTransactions, ...transactions]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [transactions]);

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

  const TABLE_VIEWS = [
    "Activity",
    newHoldingState.length === 0 ? "Holders" : `Holders (${newHoldingState.length})`,
  ];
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
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              pt: 6,
              pl: 6,
              pr: 6,
            }}
          >
            <CircularProgress sx={{ color: theme.palette.glass400 }} />
          </Box>
        )}
      </ShouldRender>
      <ShouldRender condition={tableView !== "Activity"}>
        <Table columns={HOLDER_COLUMNS} rows={newHoldingState} />
        {fetchingHoldingState && (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              pt: 6,
              pl: 6,
              pr: 6,
            }}
          >
            <CircularProgress sx={{ color: theme.palette.glass400 }} />
          </Box>
        )}
      </ShouldRender>
    </Styled.CommunityWrapper>
  );
};
