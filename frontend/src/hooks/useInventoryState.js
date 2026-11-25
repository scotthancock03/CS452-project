import { useState, useEffect, useCallback, useMemo } from 'react';
import { useTableState } from './useTableState';
import { validateProductForm } from '../components/inventory/inventoryHelpers';
import { getItems, createItem, updateItem, deleteItem } from '../components/services/api';

const EMPTY_FORM = {
  sku: '',
  name: '',
  category: '',
  quantity: '',
  price: '',
  lowStockThreshold: 5,
  description: '',
};

export function useInventoryState() {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  const table = useTableState([], { defaultOrderBy: 'name', defaultOrder: 'asc' });
  const { order, orderBy, page, rowsPerPage, setPage } = table;

  const loadProducts = useCallback(async () => {
    try {
      setProducts(await getItems());
    } catch (err) {
      console.error('Failed to load items:', err.message);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const handleOpenCreate = () => {
    setEditingId(null);
    setFormData(EMPTY_FORM);
    setErrors({});
    setFormOpen(true);
  };

  const handleOpenEdit = (e, item) => {
    e.stopPropagation();
    setEditingId(item.id);
    setFormData({
      ...EMPTY_FORM,
      ...item,
      lowStockThreshold: item.lowStockThreshold ?? 5,
      description: item.description || '',
    });
    setErrors({});
    setFormOpen(true);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: name === 'sku' ? value.toUpperCase() : value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleFormSave = async () => {
    const validationErrors = validateProductForm(formData, products, editingId);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const payload = {
      sku: formData.sku.trim(),
      name: formData.name.trim(),
      category: formData.category.trim(),
      quantity: Math.floor(Number(formData.quantity)),
      price: Number(formData.price),
      lowStockThreshold: Math.floor(Number(formData.lowStockThreshold)),
      description: formData.description.trim(),
    };

    try {
      if (editingId) {
        const updated = await updateItem(editingId, payload);
        setProducts((prev) => prev.map((p) => (p.id === editingId ? updated : p)));
      } else {
        const created = await createItem(payload);
        setProducts((prev) => [created, ...prev]);
      }
      setFormOpen(false);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if (!window.confirm('Delete this product?')) return;
    try {
      await deleteItem(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
      if (selectedProductId === id) setSelectedProductId(null);
    } catch (err) {
      alert(err.message);
    }
  };

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products
      .filter((p) => !q || [p.sku, p.name, p.category, p.description].some((v) => String(v || '').toLowerCase().includes(q)))
      .sort((a, b) => {
        const aVal = a[orderBy] ?? '';
        const bVal = b[orderBy] ?? '';
        if (typeof aVal === 'number' && typeof bVal === 'number') return (aVal - bVal) * (order === 'asc' ? 1 : -1);
        return String(aVal).localeCompare(String(bVal)) * (order === 'asc' ? 1 : -1);
      });
  }, [products, searchQuery, orderBy, order]);

  const paginatedProducts = useMemo(
    () => filtered.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
    [filtered, page, rowsPerPage]
  );

  const selectedIndex = filtered.findIndex((p) => p.id === selectedProductId);
  const selectedProduct = selectedIndex >= 0 ? filtered[selectedIndex] : null;
  const handleStepProduct = (offset) => {
    const next = selectedIndex + offset;
    if (next >= 0 && next < filtered.length) setSelectedProductId(filtered[next].id);
  };

  return {
    ...table,
    setPage,
    searchQuery,
    setSearchQuery,
    filtered,
    paginatedProducts,
    selectedProduct,
    selectedIndex,
    setSelectedProductId,
    handleStepProduct,
    formOpen,
    setFormOpen,
    editingId,
    formData,
    errors,
    loadProducts,
    handleOpenCreate,
    handleOpenEdit,
    handleFormChange,
    handleFormSave,
    handleDelete,
  };
}