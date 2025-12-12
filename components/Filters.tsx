"use client";

import { TextField, Select, MenuItem, FormControl, InputLabel, Box, InputAdornment } from "@mui/material";
import { Search } from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import { setSearchTerm, setStatusFilter } from "@/lib/features/requests/requestsSlice";
import { STATUS_OPTIONS } from "@/lib/constants/mockData";
import styles from "@/lib/pages/Dashboard.styles";

const Filters = () => {
  const dispatch = useDispatch();
  const { searchTerm, statusFilter } = useSelector((state) => state.requests);

  const handleSearchChange = (e) => {
    dispatch(setSearchTerm(e.target.value));
  };

  const handleStatusChange = (e) => {
    dispatch(setStatusFilter(e.target.value));
  };

  return (
    <Box sx={styles.filtersContainer}>
      <TextField
        placeholder="Search by Application ID"
        variant="outlined"
        size="medium"
        value={searchTerm}
        onChange={handleSearchChange}
        sx={styles.searchField}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Search sx={{ color: "#64748b" }} />
            </InputAdornment>
          ),
        }}
      />
      <FormControl size="medium" sx={styles.filterSelect}>
        <InputLabel>Filter by Status</InputLabel>
        <Select
          value={statusFilter}
          label="Filter by Status"
          onChange={handleStatusChange}
        >
          {STATUS_OPTIONS.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
};

export default Filters;
