import { styled } from "@mui/material/styles";
import { Typography, TypographyProps } from "@mui/material";

interface DiscoverCardCategoryTextProps {
  categories: any[];
}

const DiscoverCardCategoriesContainer = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  gap: "4px",
  marginTop: "24px",
}));

const DiscoverCardCategoryText = styled(Typography)<TypographyProps>(({ theme }) => ({
  border: `1px solid ${theme.palette.glass300}`,
  borderRadius: "100px",
  color: theme.palette.glass600,
  padding: "10px 12px",
}));

export const DiscoverCardCategoryChip = ({ categories }: DiscoverCardCategoryTextProps) => {
  return (
    <DiscoverCardCategoriesContainer>
      {categories.map((category: string, i: number) => (
        <DiscoverCardCategoryText key={i} variant="ui_xs">
          {category}
        </DiscoverCardCategoryText>
      ))}
    </DiscoverCardCategoriesContainer>
  );
};
