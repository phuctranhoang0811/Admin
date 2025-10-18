import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  TextField,
  MenuItem,
  Button,
  Avatar,
  Tooltip,
  FormControl,
  InputLabel,
  Select,
} from "@mui/material";
import {
  Visibility,
  Edit,
  Print,
  LocalShipping,
  Search,
  Download,
} from "@mui/icons-material";
import { format } from "date-fns";

const Orders: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const fulfillmentStatuses = [
    { value: "unfulfilled", label: "Unfulfilled", color: "error" },
    { value: "processing", label: "Processing", color: "warning" },
    { value: "shipped", label: "Shipped", color: "info" },
    { value: "delivered", label: "Delivered", color: "success" },
    { value: "canceled", label: "Canceled", color: "default" },
    { value: "returned", label: "Returned", color: "secondary" },
  ];

  const getStatusColor = (status: string) => {
    const statusConfig = fulfillmentStatuses.find((s) => s.value === status);
    return statusConfig?.color || "default";
  };

  // Mock orders data for display
  const mockOrders = [
    {
      id: "1",
      orderNumber: "ORD-001",
      customer: {
        firstName: "Sarah",
        lastName: "Johnson",
        email: "sarah.johnson@email.com",
      },
      total: 501,
      paymentStatus: "paid",
      fulfillmentStatus: "processing",
      createdAt: "2025-10-17T14:30:00Z",
    },
    {
      id: "2",
      orderNumber: "ORD-002",
      customer: {
        firstName: "Michael",
        lastName: "Chen",
        email: "michael.chen@email.com",
      },
      total: 1250,
      paymentStatus: "paid",
      fulfillmentStatus: "shipped",
      createdAt: "2025-10-17T12:15:00Z",
    },
    {
      id: "3",
      orderNumber: "ORD-003",
      customer: {
        firstName: "Emma",
        lastName: "Williams",
        email: "emma.williams@email.com",
      },
      total: 850,
      paymentStatus: "paid",
      fulfillmentStatus: "delivered",
      createdAt: "2025-10-17T10:45:00Z",
    },
    {
      id: "4",
      orderNumber: "ORD-004",
      customer: {
        firstName: "David",
        lastName: "Rodriguez",
        email: "david.rodriguez@email.com",
      },
      total: 2100,
      paymentStatus: "paid",
      fulfillmentStatus: "processing",
      createdAt: "2025-10-17T09:20:00Z",
    },
    {
      id: "5",
      orderNumber: "ORD-005",
      customer: {
        firstName: "Lisa",
        lastName: "Anderson",
        email: "lisa.anderson@email.com",
      },
      total: 675,
      paymentStatus: "pending",
      fulfillmentStatus: "unfulfilled",
      createdAt: "2025-10-17T08:30:00Z",
    },
  ];

  return (
    <Box>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
      >
        <Typography variant="h4" fontWeight="bold">
          Orders Management
        </Typography>
        <Button variant="outlined" startIcon={<Download />}>
          Export Orders
        </Button>
      </Box>

      {/* Filters */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box
            sx={{
              display: "flex",
              gap: 2,
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            <Box sx={{ flex: "1 1 300px" }}>
              <TextField
                fullWidth
                placeholder="Search orders..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <Search sx={{ mr: 1, color: "action.active" }} />
                  ),
                }}
              />
            </Box>
            <Box sx={{ flex: "1 1 200px" }}>
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select
                  value={statusFilter}
                  label="Status"
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <MenuItem value="">All Statuses</MenuItem>
                  {fulfillmentStatuses.map((status) => (
                    <MenuItem key={status.value} value={status.value}>
                      {status.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>
            <Box sx={{ flex: "1 1 150px" }}>
              <TextField
                fullWidth
                label="Start Date"
                type="date"
                InputLabelProps={{ shrink: true }}
              />
            </Box>
            <Box sx={{ flex: "1 1 150px" }}>
              <TextField
                fullWidth
                label="End Date"
                type="date"
                InputLabelProps={{ shrink: true }}
              />
            </Box>
            <Button
              variant="outlined"
              onClick={() => {
                setSearchTerm("");
                setStatusFilter("");
              }}
            >
              Clear
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Orders Table */}
      <Card>
        <CardContent>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Order</TableCell>
                  <TableCell>Customer</TableCell>
                  <TableCell>Date</TableCell>
                  <TableCell align="right">Total</TableCell>
                  <TableCell>Payment</TableCell>
                  <TableCell>Fulfillment</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {mockOrders.map((order) => (
                  <TableRow key={order.id} hover>
                    <TableCell>
                      <Typography variant="body2" fontWeight="600">
                        {order.orderNumber}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box display="flex" alignItems="center">
                        <Avatar sx={{ width: 32, height: 32, mr: 1 }}>
                          {order.customer.firstName[0]}
                        </Avatar>
                        <Box>
                          <Typography variant="body2" fontWeight="500">
                            {`${order.customer.firstName} ${order.customer.lastName}`}
                          </Typography>
                          <Typography variant="caption" color="textSecondary">
                            {order.customer.email}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {format(new Date(order.createdAt), "MMM dd, yyyy")}
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        {format(new Date(order.createdAt), "HH:mm")}
                      </Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Typography variant="body2" fontWeight="600">
                        ${order.total}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={order.paymentStatus}
                        color={
                          order.paymentStatus === "paid" ? "success" : "warning"
                        }
                        size="small"
                        sx={{ textTransform: "capitalize" }}
                      />
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={order.fulfillmentStatus}
                        color={getStatusColor(order.fulfillmentStatus) as any}
                        size="small"
                        sx={{ textTransform: "capitalize" }}
                      />
                    </TableCell>
                    <TableCell align="center">
                      <Tooltip title="View Details">
                        <IconButton size="small">
                          <Visibility />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Update Status">
                        <IconButton size="small">
                          <Edit />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Print Invoice">
                        <IconButton size="small">
                          <Print />
                        </IconButton>
                      </Tooltip>
                      {order.fulfillmentStatus === "shipped" && (
                        <Tooltip title="Track Shipment">
                          <IconButton size="small">
                            <LocalShipping />
                          </IconButton>
                        </Tooltip>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Orders;
