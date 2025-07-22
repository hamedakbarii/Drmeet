import { ICONS } from "@/constants/icons";
import {
  Box,
  IconButton,
  TablePagination,
  TablePaginationBaseProps,
  useTheme,
} from "@mui/material";
import { TablePaginationActionsProps } from "@mui/material/TablePagination/TablePaginationActions";

import { FC } from "react";

interface IProps extends TablePaginationBaseProps {
  totalCount: number;
  onPageChange: (page: number, rowsPerPage: number) => void;
  rowsPerPageOptions?: any;
  initialPage?: number;
  initialRowsPerPage?: number;
}

function TablePaginationActions(props: TablePaginationActionsProps) {
  const theme = useTheme();
  const { count, page, rowsPerPage, onPageChange } = props;

  const handleFirstPageButtonClick = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    onPageChange(event, 0);
  };

  const handleBackButtonClick = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    onPageChange(event, page - 1);
  };

  const handleNextButtonClick = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    onPageChange(event, page + 1);
  };

  const handleLastPageButtonClick = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    onPageChange(event, Math.max(0, Math.ceil(count / rowsPerPage) - 1));
  };


  return (
    <Box sx={{ flexShrink: 0, ml: 2.5,direction:"rtl" }}>
      <IconButton
        onClick={handleFirstPageButtonClick}
        disabled={page === 0}
        aria-label="first page"
      >
        {theme.direction === "rtl" ? (
          <ICONS.ChevronFirst />
        ) : (
          <ICONS.ChevronLast />
        )}
      </IconButton>
      <IconButton
        onClick={handleBackButtonClick}
        disabled={page === 0}
        aria-label="previous page"
      >
        {theme.direction === "rtl" ? <ICONS.ArrowLeft /> : <ICONS.ArrowRight />}
      </IconButton>
      <IconButton
        onClick={handleNextButtonClick}
        disabled={page >= Math.ceil(count / rowsPerPage) - 1}
        aria-label="next page"
      >
        {theme.direction === "rtl" ? <ICONS.ArrowRight /> : <ICONS.ArrowLeft />}
      </IconButton>
      <IconButton
        onClick={handleLastPageButtonClick}
        disabled={page >= Math.ceil(count / rowsPerPage) - 1}
        aria-label="last page"
      >
        {theme.direction === "rtl" ? (
          <ICONS.ChevronLast />
        ) : (
          <ICONS.ChevronFirst />
        )}
      </IconButton>
    </Box>
  );
}

const TablePaginationUi: FC<IProps> = ({
  totalCount,
  onPageChange,
  rowsPerPageOptions,
  initialPage,
  initialRowsPerPage,
  ...props
}) => {
  // //
  // //
  // const [page, setPage] = useState(0);
  // const [rowsPerPage, setRowsPerPage] = useState(
  //   initialRowsPerPage ? initialRowsPerPage : 25
  // );

  // const onChange = () => {
  //   return;
  // };

  // // useEffect(() => {
  // //   onChange();
  // // }, [page, rowsPerPage]);
  // // useEffect(() => {
  // //   setPage(initialPage ? initialPage : 0);
  // // }, [initialPage]);

  // // const handleChangePage = (
  // //   event: React.MouseEvent<HTMLButtonElement> | null,
  // //   newPage: number
  // // ) => {
  // //   setPage(newPage);
  // // };

  // // const handleChangeRowsPerPage = (
  // //   event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  // // ) => {
  // //   setRowsPerPage(parseInt(event.target.value, 10));
  // //   setPage(0);
  // // };

  return (
    <TablePagination
      className="!border-none"
      count={totalCount}
      page={initialPage ?? 0}
      // onPageChange={() => onPageChange(page, rowsPerPage)}
      onPageChange={(_, page) =>
        onPageChange(page + 1, initialRowsPerPage ?? 10)
      }
      rowsPerPage={initialRowsPerPage ?? 10}
      onRowsPerPageChange={(e) => onPageChange(0, parseInt(e.target.value, 10))}
      showFirstButton
      showLastButton
      labelRowsPerPage=""
      labelDisplayedRows={({ from, to, count, page }) =>
        `${from} تا ${to} از ${count !== -1 ? count : `بیشتر از ${to}`}`
      }
      rowsPerPageOptions={rowsPerPageOptions}
      ActionsComponent={TablePaginationActions}
      {...props}
    />
  );
};
export default TablePaginationUi;
