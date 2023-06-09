import { useState, useEffect } from "react";
import { useMediaQuery } from "@mui/material";
import MainLayout from "components/Layouts/MainLayout";
import * as Styled from "components/UI/Inbox/styles";
import { breakpoints, theme } from "styles/theme";
import { Conversation as ConversationType, IUserSearchResult } from "components/UI/Inbox/types";
import { useWallet } from "hooks/useWallet";
import { useConversation } from "hooks/useConversations";
import { ADDRESS_ZERO } from "web3/constants";
import { useXmtp } from "contexts/Xmtp";
import { useChats } from "contexts/Chat";
import { useAccount } from "wagmi";
import { useAuth } from "contexts/Auth";
import Button from "components/Button";
import { IFormattedConversation } from "contexts/Chat/types";
import ConversationList from "components/UI/Inbox/ConversationList";
import { IOrbisProfile, KeyValuePair } from "utilities/types";
import { SelfIdProfile } from "utilities/helpers/selfId";
import { Breakpoints } from "styles/theme/breakpoints";
import Chat from "components/UI/Inbox/ChatSection";
import { getHoldersConversations, getPortfolioConversations } from "components/UI/Inbox/utils";
import { InboxSkeleton } from "components/UI/Inbox/InboxSkeleton";
import { getMigrationStatus, getPublicProfile, getSearchResults } from "api/users";
import { getOrbisProfileByAddress } from "utilities/helpers";
import { useDebounce } from "hooks/useDebounce";

const CHAIN_ID = process.env.NODE_PUBLIC_CHAIN_ID || "5";

const Inbox = () => {
  const { connectXmtp, initXmtp, connected, conversations, loadingConversations } = useXmtp();

  const { address, provider, signer } = useWallet();

  const { chats } = useChats();

  const [userConversations, setUserConversations] = useState<IFormattedConversation[]>(chats);

  const sm = useMediaQuery(`(min-width: ${breakpoints.sm}px)`);

  const [openModal, setOpenModal] = useState<boolean>(false);
  const [convFilter, setConvFilter] = useState<string>("holders");
  const [searchInput, setSearchInput] = useState<string>("");
  const [showMobileConv, setShowMobileConv] = useState<boolean>(false);
  const [filtering, setFiltering] = useState(true);
  const debouncedSearchInput = useDebounce(searchInput, 700);

  const [selfIdProfileMap, setSelfIdProfileMap] = useState<KeyValuePair<IOrbisProfile>>({});

  let recipient = "";

  const getSelectedConv = () => {
    const conv = userConversations.find(
      conversation => conversation.peerAddress.toLowerCase() === recipient,
    );
    if (!conv) return undefined;
    setConvFilter("all");
    const { peerAddress, messages, latestMessage, lastSentOn, sendMessage } = conv;
    return {
      peerAddress,
      messages,
      latestMessage,
      lastSentOn,
      sendMessage,
    };
  };

  const [selectedConv, setSelectedConv] = useState<IFormattedConversation | undefined>(
    getSelectedConv,
  );

  useEffect(() => {
    handleConenctXmtp();
    //eslint-disable-next-line react-hooks/exhaustive-deps
  }, [provider]);

  const handleConenctXmtp = async () => {
    if (connected || !provider) return;
    try {
      connectXmtp(signer);
      await initXmtp(signer);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (!connected) return;
    (async () => {
      const profileEntries = await Promise.all(
        conversations.map(async conversation => {
          const { peerAddress } = conversation;
          const hasMigrated = await getMigrationStatus(peerAddress.toLowerCase());
          let profile: IOrbisProfile | undefined;
          if (hasMigrated) {
            profile = await getOrbisProfileByAddress(peerAddress.toLowerCase());
          } else {
            profile = await getPublicProfile(peerAddress.toLowerCase());
          }
          if (!profile) {
            const ens = await provider.lookupAddress(peerAddress);
            return [[peerAddress], { username: ens }];
          }
          return [[peerAddress], profile];
        }),
      );
      const profileMap: KeyValuePair<IOrbisProfile> = Object.fromEntries(profileEntries);
      setSelfIdProfileMap(profileMap);
    })();
  }, [connected, conversations]);

  useEffect(() => {
    (async () => {
      const filteredConversation = await getFilteredConversations(convFilter);
      if (debouncedSearchInput === "") {
        setUserConversations(filteredConversation);
        return;
      }
      let users: IUserSearchResult[];
      if (debouncedSearchInput.indexOf(".eth") > -1 && provider) {
        const address = await provider.resolveName(debouncedSearchInput);
        if (address) users = await getSearchResults(address);
        else users = [];
      } else users = await getSearchResults(debouncedSearchInput);

      const searchedConversations = filteredConversation.filter(
        conversation =>
          users.findIndex(
            user => user.address.toLowerCase() === conversation.peerAddress.toLowerCase(),
          ) !== -1,
      );
      setUserConversations(searchedConversations);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearchInput]);

  useEffect(() => {
    filterConversations(convFilter, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chats]);

  const filterConversations = async (
    filter: string,
    calledAfter = false,
  ): Promise<IFormattedConversation[]> => {
    if (!calledAfter) setFiltering(true);
    setConvFilter(filter);
    if (!(address && process.env.NEXT_PUBLIC_CHAIN_ID)) {
      setFiltering(false);
      return [];
    }
    const newConversations: IFormattedConversation[] = await getFilteredConversations(filter);
    setUserConversations(newConversations);
    setFiltering(false);
    return newConversations;
  };

  const getFilteredConversations = async (filter: string) => {
    let newConversations: IFormattedConversation[] = [];
    if (!(address && process.env.NEXT_PUBLIC_CHAIN_ID)) return newConversations;
    if (filter === "holders") {
      newConversations = await getHoldersConversations(chats, address, CHAIN_ID);
    }
    if (filter === "portfolio") {
      newConversations = await getPortfolioConversations(chats, address, CHAIN_ID);
    }
    if (filter === "all") newConversations = chats;
    newConversations = chats;
    return newConversations;
  };

  const hideConversation = () => {
    setSelectedConv(undefined);
    setShowMobileConv(false);
  };

  const handleSelectConversation = async (peerAddress: string) => {
    const conversation = userConversations.find(
      conversation => conversation.peerAddress === peerAddress,
    );
    setSelectedConv(conversation);
    setShowMobileConv(true);
  };

  const largeDevice = useMediaQuery(`(min-width: ${Breakpoints.sm}px)`);
  const loading = filtering || loadingConversations;

  if (!connected) {
    return (
      <MainLayout>
        <Styled.XmtpInboxContainer>
          <Styled.ConversationListSection>
            <Styled.ConversationTitle>
              {"Inbox"}
              <Styled.Interface>
                <Styled.InterfaceTop>
                  <Styled.Search>
                    <img src="/images/inbox/search.svg" />
                    <Styled.Input placeholder="Search inbox" style={{ border: "none" }} />
                  </Styled.Search>
                  <Button>New Message</Button>
                </Styled.InterfaceTop>
              </Styled.Interface>
              <div style={{ width: "100%", padding: "40px" }}>
                <Button
                  style={{
                    padding: "20px",
                    fontSize: "18px",
                    width: "100%",
                  }}
                  onClick={handleConenctXmtp}
                  variant="primary"
                >
                  Connect XMTP
                </Button>
              </div>
            </Styled.ConversationTitle>
          </Styled.ConversationListSection>
        </Styled.XmtpInboxContainer>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <Styled.XmtpInboxContainer>
        <Styled.ConversationListSection>
          <Styled.ConversationTitle>{"Inbox"}</Styled.ConversationTitle>

          <Styled.Interface>
            <Styled.InterfaceTop>
              <Styled.Search>
                <img
                  src="/images/inbox/search.svg"
                  style={{
                    marginRight: "12px",
                    fontSize: "16px",
                    lineHeight: "24px",
                  }}
                />
                <Styled.Input placeholder="Search inbox" />
              </Styled.Search>

              <Button style={{ width: "fit-content" }}>New Message</Button>
            </Styled.InterfaceTop>

            <Styled.Filters>
              <Styled.TextButton onClick={() => filterConversations("holders")}>
                Holders
              </Styled.TextButton>
              <Styled.TextButton onClick={() => filterConversations("portfolio")}>
                Portfolio
              </Styled.TextButton>
              <Styled.TextButton onClick={() => filterConversations("all")}>All</Styled.TextButton>
            </Styled.Filters>
          </Styled.Interface>

          {loading ? (
            <InboxSkeleton />
          ) : (
            <ConversationList
              userConversations={userConversations}
              selectedConversation={selectedConv}
              handleSelectConversation={handleSelectConversation}
              selfIdProfileMap={selfIdProfileMap}
            />
          )}
        </Styled.ConversationListSection>

        {largeDevice && selectedConv && (
          <Styled.ChatSectionOuter>
            <Chat
              conversation={selectedConv}
              selfIdProfile={selfIdProfileMap[selectedConv?.peerAddress || ""]}
              onHideConversation={hideConversation}
            />
          </Styled.ChatSectionOuter>
        )}
      </Styled.XmtpInboxContainer>
    </MainLayout>
  );
};

export default Inbox;
