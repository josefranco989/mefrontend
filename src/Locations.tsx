export const RootLocation = "/";

export const HomeLocation = "/home";

export const CreateTokenLocation = "/create-token";

export const DaoFarmLocation = "/dao/farm";

export const DaoAirdropLocation = "/dao/airdrop";

export const DaoElectLocation = "/dao/elect";

export const DaoVoteLocation = "/dao/vote";

export const DiscoverLocation = "/discover";

export const InboxLocation = "/inbox";
export const ConversationLocationTemplate = "/inbox/conversation/:id";

export const ConversationLocation = (id: string): string => `/inbox/conversation/${id}`;

export const PortfolioLocation = "/portfolio";

export const AdminLocation = "/admin";

export const SettingsLocation = "/settings";

export const ProfileLocationTemplate = "/profile/:id";
export const ProfileLocation = (id: string): string => `/profile/${id}`;

export const EnsProfileLocationTemplate = "/:ens";
export const EnsProfileLocation = (ens: string): string => `/${ens}`;

export const ProposalLocationTemplate = "/proposal/:id";

export const ProposalLocation = (id: string): string => `/proposal/${id}`;
