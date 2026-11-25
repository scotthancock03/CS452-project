import React from 'react';
import { Chip } from '@mui/material';

export function CategoryChip({ category, size = 'medium' }) {
  return (
    <Chip
      label={category}
      size={size}
      sx={{
        bgcolor: '#F1F5F9',
        color: '#334155',
        fontWeight: size === 'small' ? 500 : 600,
        fontSize: '0.75rem',
        height: size === 'small' ? 22 : 24,
      }}
    />
  );
}

export function StockChip({ quantity, threshold = 5, size = 'medium' }) {
  const currentQty = Number(quantity) || 0;
  const rawThreshold = Number(threshold);
  const limit = !Number.isNaN(rawThreshold) && rawThreshold > 0 ? rawThreshold : 5;

  const isCritical = currentQty <= limit;
  const isWarning =
    !isCritical && currentQty <= Math.max(limit * 1.5, limit + 5);

  const bg = isCritical ? '#FCE8E6' : isWarning ? '#FEF3C7' : '#E6F4EA';
  const text = isCritical ? '#C5221F' : isWarning ? '#B45309' : '#137333';

  return (
    <Chip
      label={currentQty}
      size={size}
      sx={{
        backgroundColor: `${bg} !important`,
        color: `${text} !important`,
        fontWeight: 700,
        fontSize: '0.75rem',
        height: size === 'small' ? 22 : 24,
        '& .MuiChip-label': {
          color: `${text} !important`,
        },
      }}
    />
  );
}

export function validateProductForm(formData, products, editingId) {
  const errors = {};
  const skuTrimmed = (formData.sku || '').trim();

  if (!skuTrimmed) {
    errors.sku = 'Please add a SKU';
  } else if (!/^[A-Z0-9]{4,12}$/.test(skuTrimmed)) {
    errors.sku = 'SKU must be 4–12 letters/numbers';
  } else if (products.some((p) => p.sku === skuTrimmed && p.id !== editingId)) {
    errors.sku = 'SKU already exists';
  }

  if (!(formData.name || '').trim()) {
    errors.name = 'Please add an item name';
  }

  if (!(formData.category || '').trim()) {
    errors.category = 'Please select a category';
  }

  const numericChecks = [
    ['quantity', 'Please add a stock quantity', 'Quantity cannot be negative'],
    ['price', 'Please add a price', 'Price cannot be negative'],
    [
      'lowStockThreshold',
      'Please add a low stock threshold',
      'Threshold cannot be negative',
    ],
  ];

  numericChecks.forEach(([field, requiredMsg, negativeMsg]) => {
    const val = formData[field];
    if (val === '' || val === null || val === undefined) {
      errors[field] = requiredMsg;
    } else if (Number(val) < 0) {
      errors[field] = negativeMsg;
    }
  });

  return errors;
}