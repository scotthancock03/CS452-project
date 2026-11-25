import { useState, useMemo } from 'react';

export function useTableState(items, { defaultOrderBy, defaultOrder = 'asc' }) {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [order, setOrder] = useState(defaultOrder);
  const [orderBy, setOrderBy] = useState(defaultOrderBy);

  const handleSort = (prop) => {
    setOrder(orderBy === prop && order === 'asc' ? 'desc' : 'asc');
    setOrderBy(prop);
  };

  const handlePageChange = (_, nextPage) => setPage(nextPage);

  const handleRowsPerPageChange = (e) => {
    setRowsPerPage(Number(e.target.value));
    setPage(0);
  };

  const paginatedItems = useMemo(
    () => items.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
    [items, page, rowsPerPage]
  );

  return {
    page,
    setPage,
    rowsPerPage,
    order,
    orderBy,
    handleSort,
    handlePageChange,
    handleRowsPerPageChange,
    paginatedItems,
  };
}