import React, { useState, useMemo } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import Pagination from "../Moduledatenbank/Pagination";

const DynamicTable = ({
  columns,
  rows,
  page,
  totalPages,
  handleFirstPage,
  handleLastPage,
  handlePreviousPage,
  handleNextPage,
  handlePageClick,
  sortable = false, // Add a prop to indicate if sorting is enabled
  tableWidth, // Allow setting a custom table width
}) => {
  const [sortConfig, setSortConfig] = useState(null);
  const [hoveredColumn, setHoveredColumn] = useState(null); // State to track hovered column

  const sortedRows = useMemo(() => {
    let sortableRows = [...rows];
    if (sortConfig !== null) {
      sortableRows.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === "ascending" ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === "ascending" ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableRows;
  }, [rows, sortConfig]);

  const handleSort = (columnKey) => {
    let direction = "ascending";
    if (
      sortConfig &&
      sortConfig.key === columnKey &&
      sortConfig.direction === "ascending"
    ) {
      direction = "descending";
    }
    setSortConfig({ key: columnKey, direction });
  };

  return (
    <div
      style={{
        marginTop: "50px",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div style={{ width: tableWidth }}>
        <TableContainer component={Paper}>
          <Table
            sx={{ tableLayout: "fixed", minWidth: 650 }} // Ensure fixed table layout
            aria-label="dynamic table"
          >
            <TableHead>
              <TableRow>
                {columns.map((column, index) => (
                  <TableCell
                    key={index}
                    align="center" // Center the column name
                    style={{
                      fontWeight: "bold",
                      fontSize: "18px",
                      width:
                        index === columns.length - 1
                          ? "400px"
                          : column.width || `${100 / columns.length}%`, // Distribute column widths evenly
                    }}
                    onMouseEnter={() => setHoveredColumn(column.field)} // Set hovered column on mouse enter
                    onMouseLeave={() => setHoveredColumn(null)} // Clear hovered column on mouse leave
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {column.label}
                      {sortable && (
                        <span style={{ marginLeft: "5px" }}>
                          {hoveredColumn === column.field && ( // Show icon only if this column is hovered
                            <i
                              className={`fas fa-sort fa-lg`}
                              onClick={() => handleSort(column.field)} // Add click handler for sorting
                              style={{ cursor: "pointer" }} // Change cursor to pointer
                            />
                          )}
                        </span>
                      )}
                    </div>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {sortedRows.map((row, rowIndex) => (
                <TableRow
                  key={rowIndex}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  {columns.map((column, colIndex) => (
                    <TableCell
                      key={colIndex}
                      align="center"
                      style={{
                        fontSize: "18px",
                        width:
                          colIndex === columns.length - 1
                            ? "auto"
                            : column.width || `${100 / columns.length}%`,
                      }}
                    >
                      {row[column.field]}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {totalPages > 1 && (
          <Pagination
            page={page}
            totalPages={totalPages}
            handleFirstPage={handleFirstPage}
            handleLastPage={handleLastPage}
            handlePreviousPage={handlePreviousPage}
            handleNextPage={handleNextPage}
            handlePageClick={handlePageClick}
          />
        )}
      </div>
    </div>
  );
};

export default DynamicTable;
