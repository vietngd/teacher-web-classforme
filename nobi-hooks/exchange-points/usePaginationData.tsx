import React, { useState } from "react";

export function usePaginationData(data: any, itemsPerPage: any) {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const totalPage = Math.ceil(data?.total / itemsPerPage);
  const totalResult = data?.total;
  function currentData() {
    return data?.items
  }
  async function changePage(page: any, callApi?: any) {
    const pageNumber = Math.max(1, page);
    setCurrentPage(Math.min(pageNumber, totalPage));
    if (callApi) {
      callApi(Math.min(pageNumber, totalPage));
    }
  }

  return { changePage, currentData, currentPage, totalPage, totalResult };
}