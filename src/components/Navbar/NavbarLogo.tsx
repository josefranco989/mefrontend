import { styled } from "@mui/system";

const Image = styled("img")({
  padding: 8,
  borderRadius: 4,
});

export default function NavbarLogo() {
  return <Image src="/images/metokens_logo.svg" alt="logo" />;
}
