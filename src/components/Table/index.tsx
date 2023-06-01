import { useEffect, useState } from "react";
// import { useOutsideAlerter } from "hooks/useOutsideAlerter";
import { PaginationControls } from "./components/PaginationControls";
import TableRow from "./components/TableRow";
import { IRow, ITable } from "./components/types";
import { Typography } from "@mui/material";
import theme from "styles/theme/theme";
import * as Styled from "./styles";

// const useStyles = createUseStyles((theme: MeTokensTheme) => ({
//   header: {
//     background: theme.color.glass100,
//     width: '100%',
//     '& th': {
//       ...theme.typography.ui.text6,
//       color: theme.color.glass600,
//       paddingBlock: '21px',
//     },
//   },
//   menu: {
//     background: '#FFFFFF',
//     boxShadow: '1px 4px 10px rgba(0, 0, 0, 0.15)',
//     borderRadius: '4px',
//     color: '#000',
//     cursor: 'default',
//     padding: '16px',
//     position: 'absolute',
//     right: 0,
//     top: 20,
//     '& div': {
//       cursor: 'pointer',
//       margin: '4px 0',
//     },
//   },
//   table: {
//     borderCollapse: 'collapse',
//     width: '1000px',
//   },
//   tableContainer: {
//     overflowX: 'auto',
//     width: '100vw',
//   },
//   timeframe: {
//     alignItems: 'center',
//     cursor: 'pointer',
//     display: 'flex',
//     marginLeft: '5px',
//     position: 'relative',
//   },
//   [`@media(min-width: ${Breakpoints.sm}px)`]: {
//     table: {
//       width: '100%',
//     },
//     tableContainer: {
//       width: '100%',
//     },
//   },
// }));

const Table: React.FC<ITable> = ({
  columns,
  rows,
  pageSize,
  timeframe,
  timeframes,
  setTimeframe,
}) => {
  // const styles = useStyles();
  const [currentPage, setCurrentPage] = useState<number>(1);
  // const [showMenu, setShowMenu] = useState(false);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [paginatedData, setPaginatedData] = useState<IRow[]>(rows);
  // const timeframeRef = useRef(null);
  // useOutsideAlerter(timeframeRef, () => setShowMenu(false));

  useEffect(() => {
    setPaginatedData(rows);
    // When a filter is applied make sure current page is set back to one.
    setCurrentPage(1);
  }, [rows]);

  useEffect(() => {
    if (pageSize) {
      setTotalPages(Math.ceil(rows.length / pageSize));
      if (rows.length > pageSize) {
        setPaginatedData(rows.slice((currentPage - 1) * pageSize, currentPage * pageSize));
      }
    }
  }, [currentPage, rows, pageSize]);

  const onPageBack = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const onPageForward = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const onSelectPage = (index: number) => {
    setCurrentPage(index);
  };

  // const handleTimeframe = (frame: string) => {
  //   if (!setTimeframe) return;
  //   setShowMenu(false);
  //   setTimeframe(frame);
  // };

  return (
    <Styled.TableContainer>
      <Styled.Table>
        <thead>
          <Styled.HeaderRow>
            {columns.map((column, i) => (
              <Styled.TableHeader key={`${column.heading}-${i}`} style={{ ...column.headerStyle }}>
                <Typography variant="ui_xs" color={theme.palette.glass900}>
                  {column.heading}
                </Typography>
              </Styled.TableHeader>
            ))}
          </Styled.HeaderRow>
        </thead>
        <tbody>
          {(pageSize ? paginatedData : rows).map((row, i) => (
            <TableRow key={`${row.id}-${i}`} columns={columns} row={row} />
          ))}
        </tbody>
      </Styled.Table>
      {rows.length > 0 && pageSize && (
        <PaginationControls
          currentPage={currentPage}
          totalPages={totalPages}
          onPageBack={onPageBack}
          onPageForward={onPageForward}
          onSelectPage={onSelectPage}
        />
      )}
    </Styled.TableContainer>
  );
};

export default Table;
