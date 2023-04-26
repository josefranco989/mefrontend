import TextField, { TextFieldProps } from "@mui/material/TextField";
import { styled } from "@mui/material/styles";
import InputAdornment from "@mui/material/InputAdornment";
import SearchIcon from "@mui/icons-material/Search";

const SearchTextField = styled(TextField)<TextFieldProps>(({ theme }) => ({
  marginRight: 32,
  border: "none",
  minWidth: 500,
  fontWeight: 400,
  fontSize: "16px",
  lineHeight: "24px",
}));

export default function SearchBox() {
  return (
    <SearchTextField
      variant="standard"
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
  );
}
