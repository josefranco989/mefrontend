import gql from "fake-tag";

export const DailyCurrencyPriceCandlesDetails = gql`
  fragment DailyCurrencyPriceCandlesDetails on DailyCurrencyPriceCandle {
    id
    close
    to
  }
`;

export const HoldingStateDetails = gql`
  fragment HoldingStateDetails on Holding {
    id
    state {
      amount
    }
    firstState: stateHistory(
      first: 1
      where: { timestamp_lte: $weekStart }
      orderBy: timestamp
      orderDirection: desc
    ) {
      amount
    }
    token {
      id
      state {
        currentRate
        sellRate
      }
      before: hourlyStates(
        first: 1
        where: { end_lte: $weekStart }
        orderBy: end
        orderDirection: desc
      ) {
        end
        last {
          currentRate
        }
      }
      after: hourlyStates(where: { end_gt: $weekStart }, orderBy: end, orderDirection: desc) {
        end
        last {
          currentRate
        }
      }
    }
  }
`;

export const HourlyCurrencyPriceCandlesDetails = gql`
  fragment HourlyCurrencyPriceCandlesDetails on HourlyCurrencyPriceCandle {
    id
    close
    to
  }
`;

export const HubDetails = gql`
  fragment HubDetails on Hub {
    id
    active
    asset
    owner
    refundRatio
    updating
    vault
  }
`;

export const DailyTokenHistoryDetails = gql`
  fragment DailyTokenHistoryDetails on DailyMeTokenState {
    id
    start
    end
    first {
      id
      currentRate
      sellRate
      tvl
      supply
      balanceLocked
      balancePooled
      spendRate
      totalHolders
    }
    last {
      id
      currentRate
      sellRate
      tvl
      supply
      balanceLocked
      balancePooled
      spendRate
      totalHolders
    }
  }
`;

export const HourlyTokenHistoryDetails = gql`
  fragment HourlyTokenHistoryDetails on HourlyMeTokenState {
    id
    start
    end
    last {
      id
      currentRate
      sellRate
      tvl
      supply
      balanceLocked
      balancePooled
      spendRate
      totalHolders
    }
  }
`;

export const HourlyMeTokenDetails = gql`
  fragment HourlyMeTokenDetails on MeToken {
    id
    after: hourlyStates(where: { end_gt: $startTime }, orderBy: end, orderDirection: desc) {
      end
      last {
        tvl
      }
    }
    before: hourlyStates(
      first: 1
      where: { end_lte: $startTime }
      orderBy: end
      orderDirection: desc
    ) {
      end
      last {
        tvl
      }
    }
    createdAt
    owner {
      id
    }
    state {
      timestamp
      tvl
    }
    symbol
  }
`;

export const DailyMeTokenDetails = gql`
  fragment DailyMeTokenDetails on MeToken {
    id
    after: dailyStates(where: { end_gt: $startTime }, orderBy: end, orderDirection: desc) {
      end
      last {
        tvl
      }
    }
    before: dailyStates(
      first: 1
      where: { end_lte: $startTime }
      orderBy: end
      orderDirection: desc
    ) {
      end
      last {
        tvl
      }
    }
    createdAt
    owner {
      id
    }
    state {
      timestamp
      tvl
    }
    symbol
  }
`;

export const MeTokenDetails = gql`
  fragment MeTokenDetails on MeToken {
    id
    hub {
      id
    }
    name
    owner {
      id
    }
    state {
      balanceLocked
      balancePooled
      supply
      totalHolders
      tvl
    }
    symbol
  }
`;

export const MeTokenWeeklyDetails = gql`
  fragment MeTokenWeeklyDetails on MeToken {
    id
    after: hourlyStates(
      first: 1
      where: { end_gt: $startTime }
      orderBy: end
      orderDirection: desc
    ) {
      end
      last {
        tvl
      }
    }
    before: hourlyStates(
      first: 1
      where: { end_lte: $startTime }
      orderBy: end
      orderDirection: desc
    ) {
      end
      last {
        tvl
      }
    }
    hub {
      id
    }
    name
    owner {
      id
    }
    state {
      balanceLocked
      balancePooled
      supply
      totalHolders
      tvl
    }
    symbol
  }
`;

export const LatestMeTokenStateDetails = gql`
  fragment LatestMeTokenStateDetails on MeToken {
    id
    state {
      currentRate
      sellRate
      tvl
    }
  }
`;

export const MeTokenHoldingDetails = gql`
  fragment MeTokenHoldingDetails on MeToken {
    id
    holdings(first: 1000) {
      amount
      user {
        id
      }
    }
    owner {
      holdings {
        amount
        token {
          owner {
            id
          }
          symbol
        }
      }
      totalHoldings
    }
    state {
      currentRate
      supply
      totalHolders
    }
    symbol
    after: hourlyStates(where: { end_gte: $weekStart }, orderBy: end, orderDirection: desc) {
      end
      last {
        currentRate
      }
    }
    before: hourlyStates(
      first: 1
      where: { end_lte: $weekStart }
      orderBy: end
      orderDirection: desc
    ) {
      end
      last {
        currentRate
      }
    }
  }
`;

export const ProfileOverviewDetails = gql`
  fragment ProfileOverviewDetails on User {
    id
    holdings {
      id
      state {
        amount
      }
      token {
        id
        owner {
          id
        }
        before: hourlyStates(
          first: 1
          where: { end_lte: $startTime }
          orderBy: end
          orderDirection: desc
        ) {
          end
        }
        after: hourlyStates(where: { end_gt: $startTime }, orderBy: end, orderDirection: desc) {
          end
        }
        state {
          currentRate
          timestamp
          sellRate
          supply
          tvl
        }
      }
    }
    metoken {
      id
      state {
        timestamp
        totalHolders
        tvl
      }
    }
  }
`;

export const PortfolioHistoryDetails = gql`
  fragment PortfolioHistoryDetails on User {
    id
    holdings {
      id
      state {
        amount
        tokenState {
          balanceLocked
          balancePooled
          currentRate
          sellRate
          supply
        }
      }
      stateHistory(where: { timestamp_gt: $startTime }, orderBy: timestamp, orderDirection: desc) {
        amount
        timestamp
        tokenState {
          balanceLocked
          balancePooled
          currentRate
          sellRate
          supply
        }
      }
      # Get starting state which will be the first state to exist before or exactly at the beginning of given timeframe
      startState: stateHistory(
        first: 1
        where: { timestamp_lte: $startTime }
        orderBy: timestamp
        orderDirection: desc
      ) {
        amount
        timestamp
        tokenState {
          balanceLocked
          balancePooled
          currentRate
          sellRate
          supply
        }
      }
    }
  }
`;

export const TransactionDetails = gql`
  fragment TransactionDetails on TokenTransaction {
    id
    type
    from
    to
    collateralAmount
    metokenAmount
    timestamp
  }
`;

export const TopHolderDetails = gql`
  fragment TopHolderDetails on Holding {
    id
    amount
    user {
      id
    }
  }
`;

export const UserHoldingStateHistoryDetails = gql`
  fragment UserHoldingStateHistoryDetails on User {
    id
    holdings(where: { id: $holdingId }) {
      id
      after: stateHistory(
        where: { timestamp_gt: $startTime }
        orderBy: timestamp
        orderDirection: desc
      ) {
        amount
        timestamp
      }
      before: stateHistory(
        first: 1
        where: { timestamp_lte: $startTime }
        orderBy: timestamp
        orderDirection: desc
      ) {
        amount
        timestamp
      }
    }
  }
`;
