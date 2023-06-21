import { useEffect, useState } from "react";
import { PaginationControls } from "./components/PaginationControls";
import TableRow from "./components/TableRow";
import { IRow, ITable } from "./components/types";
import { Typography } from "@mui/material";
import theme from "styles/theme/theme";
import * as Styled from "./styles";

const Table: React.FC<ITable> = ({
  columns,
  rows,
  pageSize,
  // timeframe,
  // timeframes,
  // setTimeframe,
}) => {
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
