export const constructRawMessage = (oneTimeKey: string) => {
  return `You are signing this message to login to meTokens. Here is a one-time key for your login -> ${oneTimeKey}`;
};
