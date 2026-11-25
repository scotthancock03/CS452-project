import React from 'react';
import {
  Box, Paper, Table, TableHead, TableBody, TableCell, TableContainer,
  TableRow, TableSortLabel, TablePagination, Typography, CircularProgress
} from '@mui/material';

export default function DataTablePage({
  styles,
  title,
  headerControls,
  loading = false,
  columns,
  colWidths,
  order,
  orderBy,
  onSort,
  onResizeMouseDown,
  rows,
  totalCount,
  page,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
  emptyMessage,
  renderMobileCard,
  renderDesktopRow,
  children,
}) {
  return (
    <Paper elevation={0} sx={styles.paperContainer}>
      <Box sx={styles.headerBox}>
        <Typography variant="h5" component="h1" sx={styles.headerTitle}>
          {title}
        </Typography>
        {headerControls}
      </Box>

      {loading ? (
        <Box sx={styles.loadingBox}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          <Box sx={styles.mobileListWrap}>
            {rows.length === 0 ? (
              <Box sx={styles.emptyBox}>
                <Typography color="text.secondary">{emptyMessage}</Typography>
              </Box>
            ) : (
              rows.map((row) => renderMobileCard(row))
            )}
          </Box>

          <Box sx={styles.desktopTableWrap}>
            <TableContainer sx={styles.tableContainer(rowsPerPage)}>
              <Table stickyHeader sx={styles.table(rowsPerPage)} size="small">
                <TableHead sx={styles.tableHeader}>
                  <TableRow>
                    {columns.map((col) => (
                      <TableCell
                        key={col.id}
                        align={col.align || 'left'}
                        sx={
                          styles.tableHeaderCell
                            ? styles.tableHeaderCell(colWidths?.[col.id] ?? col.width)
                            : { width: colWidths?.[col.id] ?? col.width }
                        }
                      >
                        {col.sortable !== false ? (
                          <TableSortLabel
                            active={orderBy === col.id}
                            direction={orderBy === col.id ? order : 'asc'}
                            onClick={() => onSort(col.id)}
                          >
                            {col.label}
                          </TableSortLabel>
                        ) : (
                          col.label
                        )}
                        {col.sortable !== false && onResizeMouseDown && styles.resizer && (
                          <Box
                            sx={styles.resizer}
                            onMouseDown={(e) => onResizeMouseDown(e, col.id)}
                          />
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>

                <TableBody sx={styles.tableBody}>
                  {rows.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={columns.length} align="center" sx={styles.emptyCell}>
                        <Typography color="text.secondary">{emptyMessage}</Typography>
                      </TableCell>
                    </TableRow>
                  ) : (
                    rows.map((row) => renderDesktopRow(row))
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>

          <TablePagination
            rowsPerPageOptions={[10, 25, 50]}
            component="div"
            count={totalCount}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={onPageChange}
            onRowsPerPageChange={onRowsPerPageChange}
            sx={styles.paginationBar}
          />
        </>
      )}

      {children}
    </Paper>
  );
}