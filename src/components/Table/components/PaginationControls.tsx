import { ArrowLeftOutlined, ArrowRightOutlined } from "@mui/icons-material";
import { styled } from "@mui/material";

const PaginationContainer = styled("div")(() => ({
  color: "rgba(99, 99, 99, 1)",
  display: "flex",
  fontSize: "14px",
  fontWeight: 700,
  justifyContent: "center",
  padding: "30px 0px 24px 0px",
  width: "100%",
}));

const PaginationButton = styled("button")(() => ({
  alignItems: "center",
  background: "transparent",
  border: "none",
  display: "flex",
  justifyContent: "center",
  "&:hover": {
    cursor: "pointer",
  },
}));

const NumberContainer = styled("div")(() => ({
  display: "flex",
  "& div": {
    marginRight: "22px",
    "&:first-child": {
      marginLeft: "22px",
    },
  },
}));

const StyledNumber = styled("div")(() => ({
  borderRadius: "4px",
  cursor: "pointer",
  padding: "3px 6px",
}));

interface IPaginationControls {
  currentPage: number;
  totalPages: number;
  onPageBack: () => void;
  onPageForward: () => void;
  // eslint-disable-next-line
  onSelectPage: (index: number) => void;
}

export const PaginationControls: React.FC<IPaginationControls> = ({
  currentPage,
  totalPages,
  onPageBack,
  onPageForward,
  onSelectPage,
}) => {
  return (
    <PaginationContainer>
      <PaginationButton onClick={() => currentPage !== 1 && onPageBack()}>
        <ArrowLeftOutlined style={{ fill: currentPage === 1 ? "#ADB5B6" : "#004CBF" }} />
      </PaginationButton>
      <div>
        <NumberContainer>
          {new Array(totalPages).fill("").map((_, index) => {
            if (index === 0 || index + 1 === totalPages || Math.abs(index + 1 - currentPage) < 3) {
              return (
                <StyledNumber
                  key={index}
                  onClick={() => onSelectPage(index + 1)}
                  style={{
                    background: currentPage === index + 1 ? "#004CBF" : "inherit",
                    color: currentPage === index + 1 ? "#FFFFFF" : "inherit",
                    fontWeight: currentPage === index + 1 ? 700 : 400,
                  }}
                >
                  {index + 1}
                </StyledNumber>
              );
            } else if (Math.abs(index + 1 - currentPage) === 3) {
              return <StyledNumber key={index}>...</StyledNumber>;
            } else return <></>;
          })}
        </NumberContainer>
      </div>
      <PaginationButton onClick={() => currentPage !== totalPages && onPageForward()}>
        <ArrowRightOutlined style={{ fill: currentPage === totalPages ? "#ADB5B6" : "#004CBF" }} />
      </PaginationButton>
    </PaginationContainer>
  );
};
