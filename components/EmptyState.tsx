"use client";

import { Box, Typography, Button } from "@mui/material";
import { InboxOutlined } from "@mui/icons-material";
import PropTypes from "prop-types";

const EmptyState = ({ title, message, actionLabel, onAction }) => {
  return (
    <Box className="flex flex-col items-center justify-center py-16">
      <InboxOutlined sx={{ fontSize: 80, color: "text.secondary", mb: 2 }} />
      <Typography variant="h6" color="text.secondary" gutterBottom>
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary" className="mb-4">
        {message}
      </Typography>
      {actionLabel && onAction && (
        <Button variant="contained" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </Box>
  );
};

EmptyState.propTypes = {
  title: PropTypes.string.isRequired,
  message: PropTypes.string,
  actionLabel: PropTypes.string,
  onAction: PropTypes.func,
};

export default EmptyState;
