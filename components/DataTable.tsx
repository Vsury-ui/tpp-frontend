"use client";

import { useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { 
  Chip, 
  Button, 
  Popover, 
  Box, 
  Typography, 
  IconButton,
  Divider 
} from "@mui/material";
import { 
  MoreVert, 
  PlayArrow, 
  Close 
} from "@mui/icons-material";
import { useSelector } from "react-redux";
import { STATUS_COLORS } from "@/lib/constants/mockData";
import EmptyState from "./EmptyState";
import styles from "@/lib/pages/Dashboard.styles";

const DataTable = () => {
  const { filteredRequests } = useSelector((state) => state.requests);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedRow, setSelectedRow] = useState(null);

  const handleOpenPopover = (event, row) => {
    setAnchorEl(event.currentTarget);
    setSelectedRow(row);
  };

  const handleClosePopover = () => {
    setAnchorEl(null);
    setSelectedRow(null);
  };

  const open = Boolean(anchorEl);

  const columns = [
    {
      field: "journeyId",
      headerName: "Journey ID",
      flex: 1,
      minWidth: 120,
    },
    {
      field: "applicationId",
      headerName: "Application ID",
      flex: 1,
      minWidth: 130,
    },
    {
      field: "name",
      headerName: "Name",
      flex: 1.5,
      minWidth: 150,
    },
    {
      field: "stage",
      headerName: "Stage",
      flex: 0.5,
      minWidth: 80,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "status",
      headerName: "Status",
      flex: 1,
      minWidth: 130,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={STATUS_COLORS[params.value]}
          size="small"
          sx={styles.statusChip}
        />
      ),
    },
    {
      field: "action",
      headerName: "Action",
      flex: 0.5,
      minWidth: 100,
      sortable: false,
      align: "center",
      headerAlign: "center",
      renderCell: (params) => (
        <IconButton
          size="small"
          onClick={(e) => handleOpenPopover(e, params.row)}
          sx={{
            color: "#667eea",
            "&:hover": {
              backgroundColor: "rgba(102, 126, 234, 0.1)",
            },
          }}
        >
          <MoreVert />
        </IconButton>
      ),
    },
  ];

  const handleResumeJourney = () => {
    console.log("Resuming journey for:", selectedRow);
    alert(`Resuming journey for ${selectedRow?.name} (${selectedRow?.journeyId})`);
    handleClosePopover();
  };

  if (filteredRequests.length === 0) {
    return (
      <EmptyState
        title="No Requests Found"
        message="Try adjusting your search or filter criteria"
      />
    );
  }

  return (
    <>
      <Box sx={styles.tableContainer}>
        <DataGrid
          rows={filteredRequests}
          columns={columns}
          initialState={{
            pagination: {
              paginationModel: { pageSize: 10 },
            },
          }}
          pageSizeOptions={[5, 10, 20, 50, 100]}
          disableSelectionOnClick
          disableRowSelectionOnClick
          sx={styles.dataGrid}
        />
      </Box>

      {/* Action Popover */}
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClosePopover}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        sx={styles.popover}
      >
        <Box sx={styles.popoverContent}>
          {/* Header */}
          <Box sx={styles.popoverHeader}>
            <PlayArrow sx={styles.popoverIcon} />
            <Typography sx={styles.popoverTitle}>
              {selectedRow?.status === "In Progress" ? "Approval Pending" : "Request Details"}
            </Typography>
            <IconButton
              size="small"
              onClick={handleClosePopover}
              sx={{ ml: "auto", color: "#64748b" }}
            >
              <Close fontSize="small" />
            </IconButton>
          </Box>

          {/* Details */}
          {selectedRow && (
            <Box sx={styles.popoverInfoGrid}>
              <Box sx={styles.popoverInfoItem}>
                <Typography sx={styles.popoverLabel}>Journey ID</Typography>
                <Typography sx={styles.popoverValue}>{selectedRow.journeyId}</Typography>
              </Box>
              <Box sx={styles.popoverInfoItem}>
                <Typography sx={styles.popoverLabel}>Application ID</Typography>
                <Typography sx={styles.popoverValue}>{selectedRow.applicationId}</Typography>
              </Box>
              <Box sx={styles.popoverInfoItem}>
                <Typography sx={styles.popoverLabel}>Applicant Name</Typography>
                <Typography sx={styles.popoverValue}>{selectedRow.name}</Typography>
              </Box>
              <Box sx={styles.popoverInfoItem}>
                <Typography sx={styles.popoverLabel}>Stage</Typography>
                <Typography sx={styles.popoverValue}>{selectedRow.stage}</Typography>
              </Box>
              <Box sx={styles.popoverInfoItem}>
                <Typography sx={styles.popoverLabel}>Status</Typography>
                <Chip
                  label={selectedRow.status}
                  color={STATUS_COLORS[selectedRow.status]}
                  size="small"
                  sx={{ ...styles.statusChip, width: "fit-content" }}
                />
              </Box>
            </Box>
          )}

          {/* Actions */}
          {selectedRow?.status === "Incomplete" && (
            <Box sx={styles.popoverActions}>
              <Button
                fullWidth
                variant="contained"
                startIcon={<PlayArrow />}
                onClick={handleResumeJourney}
                sx={{
                  ...styles.popoverActionButton,
                  ...styles.popoverPrimaryButton,
                }}
              >
                Resume Journey
              </Button>
            </Box>
          )}
          {selectedRow?.status === "In Progress" && (
            <Box sx={{ ...styles.popoverActions, justifyContent: "center" }}>
              <Typography
                sx={{
                  color: "#667eea",
                  fontWeight: 600,
                  fontSize: "0.95rem",
                  textAlign: "center",
                }}
              >
                Journey completed - Awaiting approval
              </Typography>
            </Box>
          )}
        </Box>
      </Popover>
    </>
  );
};

export default DataTable;
