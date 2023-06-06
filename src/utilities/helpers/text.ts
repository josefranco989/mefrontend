export const truncateText = (text: string, chars: number): string => {
  return text.length <= chars ? text : `${text.substr(0, chars)}...`;
};
