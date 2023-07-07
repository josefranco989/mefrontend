import InputAdornment from "@mui/material/InputAdornment";
import SearchIcon from "@mui/icons-material/Search";
import Avatar from "components/Avatar";
import { useRef, useState } from "react";
import { useRouter } from "next/router";
import { ProfileLocation } from "Locations";
import { formatAddress, formatNumber, parseIpfsImage } from "utilities/helpers";
import { useDebounce } from "hooks/useDebounce";
import { useSearchResults } from "hooks/useSearchResults";
import { ShouldRender } from "components/ShoulRender";
import { Spinner } from "components/Spinner";
import { useOutsideAlerter } from "hooks/useOutsideAlerter";
import * as Styled from "./styles";

export default function SearchBox() {
  const [searchItem, setSearchItem] = useState("");
  const debouncedSearchItem = useDebounce(searchItem, 500);
  const { searchResults, loading } = useSearchResults(debouncedSearchItem);
  const router = useRouter();

  const searchRef = useRef<HTMLDivElement>(null);

  const clearAndCloseSearch = () => {
    setSearchItem("");
  };

  useOutsideAlerter(searchRef, clearAndCloseSearch);

  return (
    <Styled.SearchContainer ref={searchRef}>
      <Styled.SearchTextField
        variant="standard"
        value={searchItem}
        onChange={e => setSearchItem(e.target.value)}
        placeholder="Search by meToken, username, ENS, address, or skill..."
        InputProps={{
          disableUnderline: true,
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        }}
      />
      <Styled.SearchMenu>
        <Styled.SearchResults>
          {searchResults.map(user => {
            return (
              <Styled.SearchResult
                key={user.address}
                onClick={() => router.push(ProfileLocation(user.address))}
              >
                <Styled.ResultLeft>
                  <Avatar
                    address={user.address}
                    height={40}
                    width={40}
                    image={parseIpfsImage(user.image)}
                  />
                  <div>
                    <Styled.SearchKey>
                      {user.username || formatAddress(user.address, "")}
                    </Styled.SearchKey>
                    <Styled.Symbol>${user.symbol}</Styled.Symbol>
                  </div>
                </Styled.ResultLeft>
                <Styled.TvlContainer>
                  <Styled.Tvl variant="ui_text5">${formatNumber(user.tvl)}</Styled.Tvl>
                  <Styled.TvlChange positive={user.tvlChange >= 0}>
                    {user.tvlChange >= 0 ? "+" : "-"} {formatNumber(user.tvlChange)}%
                  </Styled.TvlChange>
                </Styled.TvlContainer>
              </Styled.SearchResult>
            );
          })}
        </Styled.SearchResults>

        <ShouldRender condition={loading}>
          <Spinner />
        </ShouldRender>
        <ShouldRender
          condition={searchResults.length === 0 && debouncedSearchItem !== "" && !loading}
        >
          <Styled.StatusText>No results</Styled.StatusText>
        </ShouldRender>
      </Styled.SearchMenu>
    </Styled.SearchContainer>
  );
}
