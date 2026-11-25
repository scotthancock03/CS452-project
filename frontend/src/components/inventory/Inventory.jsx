import React from 'react';
import {
  Box, TableCell, TableRow, Typography, IconButton, Tooltip,
  TextField, InputAdornment, Button
} from '@mui/material';
import {
  Search as SearchIcon, Add as AddIcon, Edit as EditIcon,
  Delete as DeleteIcon, Refresh as RefreshIcon
} from '@mui/icons-material';
import { styles } from './Inventory.styles';
import DataTablePage from '../common/DataTablePage';
import { CategoryChip, StockChip } from './inventoryHelpers';
import { ProductDetailsDialog, ProductFormDialog } from './ProductDialogs';
import { useInventoryState } from '../../hooks/useInventoryState';

const COLUMNS = [
  { id: 'sku', label: 'SKU', width: '14%' },
  { id: 'name', label: 'Product Name', width: '32%' },
  { id: 'category', label: 'Category', width: '18%' },
  { id: 'quantity', label: 'Stock', width: '12%', align: 'center' },
  { id: 'price', label: 'Price', width: '12%', align: 'right' },
  { id: 'actions', label: 'Actions', width: '12%', align: 'center', sortable: false },
];

const SEARCH_PROPS = {
  fullWidth: true,
  size: 'small',
  slotProps: { inputLabel: { shrink: true } },
};

export default function Inventory() {
  const s = useInventoryState();

  const renderActions = (p) => (
    <Box sx={styles.mobileCardActions}>
      <Tooltip title="Edit">
        <IconButton size="small" color="primary" onClick={(e) => s.handleOpenEdit(e, p)}>
          <EditIcon fontSize="small" />
        </IconButton>
      </Tooltip>
      <Tooltip title="Delete">
        <IconButton size="small" color="error" onClick={(e) => s.handleDelete(e, p.id)}>
          <DeleteIcon fontSize="small" />
        </IconButton>
      </Tooltip>
    </Box>
  );

  return (
    <DataTablePage
      styles={styles}
      title="Inventory Management"
      columns={COLUMNS}
      order={s.order}
      orderBy={s.orderBy}
      onSort={s.handleSort}
      rows={s.paginatedProducts}
      totalCount={s.filtered.length}
      page={s.page}
      rowsPerPage={s.rowsPerPage}
      onPageChange={s.handlePageChange}
      onRowsPerPageChange={s.handleRowsPerPageChange}
      emptyMessage="No matching products found."
      headerControls={
        <Box sx={styles.headerControls}>
          <TextField
            {...SEARCH_PROPS}
            placeholder="Search SKU, Name..."
            value={s.searchQuery}
            onChange={(e) => { s.setSearchQuery(e.target.value); s.setPage(0); }}
            sx={styles.searchField}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" sx={styles.searchIcon} />
                </InputAdornment>
              ),
            }}
          />
          <Button variant="contained" startIcon={<AddIcon />} onClick={s.handleOpenCreate} sx={styles.addButton}>
            Add Product
          </Button>
          <Tooltip title="Refresh List">
            <IconButton onClick={s.loadProducts} sx={styles.refreshButton}>
              <RefreshIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      }
      renderMobileCard={(p) => (
        <Box key={p.id} onClick={() => s.setSelectedProductId(p.id)} sx={styles.mobileCard}>
          <Box sx={styles.mobileCardTop}>
            <Typography variant="body2" sx={styles.skuCell}>{p.sku}</Typography>
            <Typography variant="body2" sx={styles.priceCell}>${Number(p.price).toFixed(2)}</Typography>
          </Box>
          <Typography variant="body1" sx={styles.primaryValue} noWrap>{p.name}</Typography>
          <Box sx={styles.mobileCardBottom}>
            <Box sx={styles.mobileCardBadges}>
              <CategoryChip category={p.category} size="small" />
              <StockChip quantity={p.quantity} threshold={p.lowStockThreshold ?? 5} size="small" />
            </Box>
            {renderActions(p)}
          </Box>
        </Box>
      )}
      renderDesktopRow={(p) => (
        <TableRow key={p.id} hover onClick={() => s.setSelectedProductId(p.id)} sx={styles.tableRow(s.rowsPerPage)}>
          <TableCell sx={styles.skuCell}>{p.sku}</TableCell>
          <TableCell>{p.name}</TableCell>
          <TableCell><CategoryChip category={p.category} /></TableCell>
          <TableCell align="center"><StockChip quantity={p.quantity} threshold={p.lowStockThreshold ?? 5} /></TableCell>
          <TableCell align="right">${Number(p.price).toFixed(2)}</TableCell>
          <TableCell align="center">{renderActions(p)}</TableCell>
        </TableRow>
      )}
    >
      <ProductDetailsDialog
        product={s.selectedProduct}
        onClose={() => s.setSelectedProductId(null)}
        canPrev={s.selectedIndex > 0}
        canNext={s.selectedIndex >= 0 && s.selectedIndex < s.filtered.length - 1}
        onStep={s.handleStepProduct}
      />
      <ProductFormDialog
        open={s.formOpen}
        editingId={s.editingId}
        formData={s.formData}
        errors={s.errors}
        onChange={s.handleFormChange}
        onClose={() => s.setFormOpen(false)}
        onSave={s.handleFormSave}
      />
    </DataTablePage>
  );
}