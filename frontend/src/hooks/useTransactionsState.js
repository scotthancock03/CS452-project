import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useTableState } from './useTableState';
import { getTransactions, deleteTransaction } from '../components/services/api';

export function useTransactionsState(columns) {
  const [transactions, setTransactions] = useState([]);
  const [colWidths, setColWidths] = useState(
    columns.reduce((acc, col) => ({ ...acc, [col.id]: col.defaultWidth }), {})
  );
  const [loading, setLoading] = useState(false);

  const resizeRef = useRef({ startX: 0, startWidth: 0, colId: null });
  const table = useTableState([], { defaultOrderBy: 'createdAt', defaultOrder: 'desc' });
  const { order, orderBy, page, rowsPerPage, setPage } = table;

  const loadTransactions = useCallback(async () => {
    setLoading(true);
    try {
      setTransactions(await getTransactions());
    } catch (err) {
      console.error('Failed to load transactions:', err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTransactions();
  }, [loadTransactions]);

  const handleMouseMove = useCallback((e) => {
    const { startX, startWidth, colId } = resizeRef.current;
    if (!colId) return;
    setColWidths((prev) => ({ ...prev, [colId]: `${Math.max(80, startWidth + (e.clientX - startX))}px` }));
  }, []);

  const handleMouseUp = useCallback(() => {
    resizeRef.current.colId = null;
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', handleMouseUp);
  }, [handleMouseMove]);

  const handleMouseDown = (e, colId) => {
    e.stopPropagation();
    e.preventDefault();
    resizeRef.current = { startX: e.clientX, startWidth: e.currentTarget.parentElement?.offsetWidth || 100, colId };
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  useEffect(() => () => {
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', handleMouseUp);
  }, [handleMouseMove, handleMouseUp]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this transaction record?')) return;
    try {
      await deleteTransaction(id);
      setTransactions((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  const paginatedTransactions = useMemo(() => {
    const sorted = [...transactions].sort((a, b) => {
      const aVal = orderBy === 'createdAt' ? new Date(a[orderBy]).getTime() : a[orderBy];
      const bVal = orderBy === 'createdAt' ? new Date(b[orderBy]).getTime() : b[orderBy];
      return (aVal < bVal ? -1 : aVal > bVal ? 1 : 0) * (order === 'asc' ? 1 : -1);
    });
    return sorted.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
  }, [transactions, orderBy, order, page, rowsPerPage]);

  return {
    ...table,
    setPage,
    transactions,
    loading,
    colWidths,
    paginatedTransactions,
    loadTransactions,
    handleMouseDown,
    handleDelete,
  };
}