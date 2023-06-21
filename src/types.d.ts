declare module "fake-tag" {
  // eslint-disable-next-line
  function gql(literals: TemplateStringsArray, ...placeholders: string[]): string;
  export = gql;
}

declare module "@pinata/ipfs-gateway-tools/dist/browser";
