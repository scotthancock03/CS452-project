import React from 'react';
import {
  Box, Typography, IconButton, TextField, Button, Dialog,
  DialogTitle, DialogContent, DialogActions, Stack
} from '@mui/material';
import { Close as CloseIcon } from '@mui/icons-material';
import { styles } from './Inventory.styles';
import { CategoryChip, StockChip } from './inventoryHelpers';

const FIELD_PROPS = {
  fullWidth: true,
  size: 'small',
  slotProps: { inputLabel: { shrink: true } },
};

export function ProductDetailsDialog({
  product,
  onClose,
  canPrev,
  canNext,
  onStep,
}) {
  return (
    <Dialog open={Boolean(product)} onClose={onClose} maxWidth="sm" fullWidth>
      {product && (
        <>
          <DialogTitle sx={styles.dialogTitleRow}>
            <Typography variant="h6" sx={styles.dialogHeading}>
              Product Details
            </Typography>
            <IconButton onClick={onClose} size="small">
              <CloseIcon fontSize="small" />
            </IconButton>
          </DialogTitle>
          <DialogContent dividers sx={styles.dialogContent}>
            <Box sx={styles.detailsGrid}>
              <Box>
                <Typography variant="caption" color="text.secondary" sx={styles.detailLabel}>
                  SKU
                </Typography>
                <Typography variant="body1" sx={styles.skuValue}>
                  {product.sku}
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary" sx={styles.detailLabel}>
                  CATEGORY
                </Typography>
                <Box sx={styles.detailChipWrap}>
                  <CategoryChip category={product.category} size="small" />
                </Box>
              </Box>
              <Box sx={styles.fullSpanField}>
                <Typography variant="caption" color="text.secondary" sx={styles.detailLabel}>
                  ITEM NAME
                </Typography>
                <Typography variant="body1" sx={styles.primaryValue}>
                  {product.name}
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary" sx={styles.detailLabel}>
                  CURRENT STOCK
                </Typography>
                <Box sx={styles.detailChipWrap}>
                  <StockChip
                    quantity={product.quantity}
                    threshold={product.lowStockThreshold ?? 5}
                    size="small"
                  />
                </Box>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary" sx={styles.detailLabel}>
                  LOW STOCK THRESHOLD
                </Typography>
                <Typography variant="body1" sx={styles.thresholdValue}>
                  {product.lowStockThreshold ?? 5}
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary" sx={styles.detailLabel}>
                  UNIT PRICE
                </Typography>
                <Typography variant="body1" sx={styles.priceValue}>
                  ${Number(product.price).toFixed(2)}
                </Typography>
              </Box>
            </Box>
            <Box sx={styles.descriptionSection}>
              <Typography variant="caption" color="text.secondary" sx={styles.detailLabel}>
                DESCRIPTION
              </Typography>
              <Typography variant="body2" sx={styles.descriptionBody}>
                {product.description || 'No description provided.'}
              </Typography>
            </Box>
          </DialogContent>
          <DialogActions>
            <Box sx={styles.dialogNavActions}>
              <Button size="small" disabled={!canPrev} onClick={() => onStep(-1)}>
                Prev
              </Button>
              <Button size="small" disabled={!canNext} onClick={() => onStep(1)}>
                Next
              </Button>
            </Box>
            <Button onClick={onClose} sx={styles.cancelButton}>
              Close
            </Button>
          </DialogActions>
        </>
      )}
    </Dialog>
  );
}

export function ProductFormDialog({
  open,
  editingId,
  formData,
  errors,
  onChange,
  onClose,
  onSave,
}) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={styles.dialogHeading}>
        {editingId ? 'Edit Product' : 'Add New Product'}
      </DialogTitle>
      <DialogContent dividers sx={styles.formDialogContent}>
        <Stack spacing={2.5}>
          <Box sx={styles.formRow}>
            <TextField
              {...FIELD_PROPS}
              label="SKU"
              name="sku"
              value={formData.sku}
              onChange={onChange}
              error={Boolean(errors.sku)}
              helperText={errors.sku}
            />
            <TextField
              {...FIELD_PROPS}
              label="Category"
              name="category"
              value={formData.category}
              onChange={onChange}
              error={Boolean(errors.category)}
              helperText={errors.category}
            />
          </Box>
          <TextField
            {...FIELD_PROPS}
            label="Product Name"
            name="name"
            value={formData.name}
            onChange={onChange}
            error={Boolean(errors.name)}
            helperText={errors.name}
          />
          <Box sx={styles.formRow}>
            <TextField
              {...FIELD_PROPS}
              label="Stock Quantity"
              name="quantity"
              type="number"
              value={formData.quantity}
              onChange={onChange}
              error={Boolean(errors.quantity)}
              helperText={errors.quantity}
            />
            <TextField
              {...FIELD_PROPS}
              label="Price ($)"
              name="price"
              type="number"
              value={formData.price}
              onChange={onChange}
              error={Boolean(errors.price)}
              helperText={errors.price}
            />
            <TextField
              {...FIELD_PROPS}
              label="Low Stock Alert"
              name="lowStockThreshold"
              type="number"
              value={formData.lowStockThreshold}
              onChange={onChange}
              error={Boolean(errors.lowStockThreshold)}
              helperText={errors.lowStockThreshold}
            />
          </Box>
          <TextField
            {...FIELD_PROPS}
            label="Description"
            name="description"
            value={formData.description}
            onChange={onChange}
            multiline
            rows={3}
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} sx={styles.cancelButton}>
          Cancel
        </Button>
        <Button variant="contained" onClick={onSave} sx={styles.submitButton}>
          {editingId ? 'Save Changes' : 'Create Product'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}