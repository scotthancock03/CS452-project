import React from 'react';
import { Box, TableCell, TableRow, Typography, Chip, IconButton, Tooltip } from '@mui/material';
import { Refresh as RefreshIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { styles } from './Transactions.styles';
import DataTablePage from '../common/DataTablePage';
import { useTransactionsState } from '../../hooks/useTransactionsState';

const COLUMNS = [
  { id: 'sku', label: 'SKU', defaultWidth: '15%' },
  { id: 'itemName', label: 'Item Name', defaultWidth: '30%' },
  { id: 'category', label: 'Category', defaultWidth: '18%' },
  { id: 'quantity', label: 'Quantity Change', align: 'center', defaultWidth: '15%' },
  { id: 'createdAt', label: 'Date & Time Recorded', defaultWidth: '14%' },
  { id: 'actions', label: 'Actions', align: 'center', sortable: false, defaultWidth: '8%' },
];

export default function Transactions() {
  const s = useTransactionsState(COLUMNS);

  const renderQty = (row) => (
    <Chip
      label={row.quantity > 0 ? `+${row.quantity}` : row.quantity}
      size="small"
      sx={styles.stockChip(row.quantity > 0)}
    />
  );

  const renderDelete = (id) => (
    <Tooltip title="Delete Record">
      <IconButton size="small" color="error" onClick={() => s.handleDelete(id)}>
        <DeleteIcon fontSize="small" />
      </IconButton>
    </Tooltip>
  );

  return (
    <DataTablePage
      styles={styles}
      title="Transaction History"
      loading={s.loading}
      loadingBoxSx={styles.loadingBox}
      columns={COLUMNS}
      colWidths={s.colWidths}
      order={s.order}
      orderBy={s.orderBy}
      onSort={s.handleSort}
      onResizeMouseDown={s.handleMouseDown}
      rows={s.paginatedTransactions}
      totalCount={s.transactions.length}
      page={s.page}
      rowsPerPage={s.rowsPerPage}
      onPageChange={s.handlePageChange}
      onRowsPerPageChange={s.handleRowsPerPageChange}
      emptyMessage="No transactions recorded yet."
      headerControls={
        <Tooltip title="Refresh History">
          <IconButton onClick={() => { s.setPage(0); s.loadTransactions(); }} sx={styles.refreshButton}>
            <RefreshIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      }
      renderMobileCard={(row) => (
        <Box key={row.id} sx={styles.mobileCard}>
          <Box sx={styles.mobileCardTop}>
            <Typography variant="body2" sx={styles.skuCell}>{row.sku}</Typography>
            <Typography variant="caption" sx={styles.dateText}>{new Date(row.createdAt).toLocaleString()}</Typography>
          </Box>
          <Typography variant="body1" sx={styles.itemTitle} noWrap>{row.itemName}</Typography>
          <Box sx={styles.mobileCardBottom}>
            <Box sx={styles.mobileCardBadges}>
              <Chip label={row.category || 'General'} size="small" sx={styles.categoryChip} />
              {renderQty(row)}
            </Box>
            {renderDelete(row.id)}
          </Box>
        </Box>
      )}
      renderDesktopRow={(row) => (
        <TableRow key={row.id} hover sx={styles.tableRow(s.rowsPerPage)}>
          <TableCell sx={styles.skuCell}>{row.sku}</TableCell>
          <TableCell>{row.itemName}</TableCell>
          <TableCell><Chip label={row.category || 'General'} sx={styles.categoryChip} /></TableCell>
          <TableCell align="center">{renderQty(row)}</TableCell>
          <TableCell>{new Date(row.createdAt).toLocaleString()}</TableCell>
          <TableCell align="center">{renderDelete(row.id)}</TableCell>
        </TableRow>
      )}
    />
  );
}