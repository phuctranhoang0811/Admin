import React, { useEffect } from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  useTheme,
} from "@mui/material";
import {
  TrendingUp,
  ShoppingCart,
  People,
  Percent,
  AttachMoney,
  Visibility,
} from "@mui/icons-material";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../store";
import { fetchDashboardData } from "../../store/slices/dashboardSlice";
import { format } from "date-fns";

const Dashboard: React.FC = () => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const { metrics, revenueData, loading } = useSelector(
    (state: RootState) => state.dashboard
  );

  useEffect(() => {
    dispatch(fetchDashboardData() as any);
  }, [dispatch]);

  const mockRecentOrders = [
    {
      id: "ORD-001",
      customer: "Sarah Johnson",
      total: 501,
      status: "processing",
      date: "2025-10-17T14:30:00Z",
    },
    {
      id: "ORD-002",
      customer: "Michael Chen",
      total: 1250,
      status: "shipped",
      date: "2025-10-17T12:15:00Z",
    },
    {
      id: "ORD-003",
      customer: "Emma Williams",
      total: 850,
      status: "delivered",
      date: "2025-10-17T10:45:00Z",
    },
    {
      id: "ORD-004",
      customer: "David Rodriguez",
      total: 2100,
      status: "processing",
      date: "2025-10-17T09:20:00Z",
    },
    {
      id: "ORD-005",
      customer: "Lisa Anderson",
      total: 675,
      status: "unfulfilled",
      date: "2025-10-17T08:30:00Z",
    },
  ];

  const mockTopProducts = [
    { name: "Custom Áo Dài - Red Silk", sold: 45, revenue: 22500 },
    { name: "Wedding Dress - Classic White", sold: 12, revenue: 18000 },
    { name: "Business Suit - Navy Blue", sold: 28, revenue: 16800 },
    { name: "Evening Dress - Black Velvet", sold: 18, revenue: 14400 },
    { name: "Casual Áo Dài - Floral Pattern", sold: 35, revenue: 12250 },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered":
        return "success";
      case "shipped":
        return "info";
      case "processing":
        return "warning";
      case "unfulfilled":
        return "error";
      default:
        return "default";
    }
  };

  const MetricCard = ({
    title,
    value,
    icon,
    change,
    color = "primary",
  }: {
    title: string;
    value: string | number;
    icon: React.ReactNode;
    change?: string;
    color?: "primary" | "secondary" | "success" | "warning";
  }) => (
    <Card sx={{ height: "100%", mb: 2 }}>
      <CardContent>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Box>
            <Typography color="textSecondary" gutterBottom variant="body2">
              {title}
            </Typography>
            <Typography variant="h4" component="div" fontWeight="bold">
              {value}
            </Typography>
            {change && (
              <Box display="flex" alignItems="center" mt={1}>
                <TrendingUp
                  sx={{ fontSize: 16, color: "success.main", mr: 0.5 }}
                />
                <Typography variant="body2" color="success.main">
                  {change}
                </Typography>
              </Box>
            )}
          </Box>
          <Box
            sx={{
              backgroundColor: `${color}.light`,
              borderRadius: 2,
              p: 1.5,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {icon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );

  if (loading) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom fontWeight="bold" sx={{ mb: 3 }}>
        Dashboard Overview
      </Typography>

      {/* Key Metrics */}
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, mb: 4 }}>
        <Box sx={{ flex: "1 1 250px", minWidth: 250 }}>
          <MetricCard
            title="Today's Revenue"
            value={`$${metrics?.todayRevenue?.toLocaleString() || "0"}`}
            icon={<AttachMoney sx={{ color: "primary.main" }} />}
            change="+12.5%"
            color="primary"
          />
        </Box>
        <Box sx={{ flex: "1 1 250px", minWidth: 250 }}>
          <MetricCard
            title="Today's Orders"
            value={metrics?.todayOrders || 0}
            icon={<ShoppingCart sx={{ color: "secondary.main" }} />}
            change="+8.2%"
            color="secondary"
          />
        </Box>
        <Box sx={{ flex: "1 1 250px", minWidth: 250 }}>
          <MetricCard
            title="New Customers"
            value={metrics?.newCustomers || 0}
            icon={<People sx={{ color: "success.main" }} />}
            change="+15.3%"
            color="success"
          />
        </Box>
        <Box sx={{ flex: "1 1 250px", minWidth: 250 }}>
          <MetricCard
            title="Conversion Rate"
            value={`${metrics?.conversionRate || 0}%`}
            icon={<Percent sx={{ color: "warning.main" }} />}
            change="+2.1%"
            color="warning"
          />
        </Box>
      </Box>

      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
        {/* Revenue Chart */}
        <Box sx={{ flex: "1 1 600px" }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom fontWeight="600">
                Revenue Trend (Last 7 Days)
              </Typography>
              <Box sx={{ width: "100%", height: 300 }}>
                <ResponsiveContainer>
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis
                      dataKey="date"
                      tickFormatter={(value) =>
                        format(new Date(value), "MMM dd")
                      }
                    />
                    <YAxis
                      tickFormatter={(value) => `$${value.toLocaleString()}`}
                    />
                    <Tooltip
                      labelFormatter={(value) =>
                        format(new Date(value), "MMM dd, yyyy")
                      }
                      formatter={(value: any) => [
                        `$${value.toLocaleString()}`,
                        "Revenue",
                      ]}
                    />
                    <Line
                      type="monotone"
                      dataKey="revenue"
                      stroke={theme.palette.primary.main}
                      strokeWidth={3}
                      dot={{
                        fill: theme.palette.primary.main,
                        strokeWidth: 2,
                        r: 6,
                      }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Box>

        {/* Top Products */}
        <Box sx={{ flex: "1 1 300px" }}>
          <Card sx={{ height: "100%" }}>
            <CardContent>
              <Typography variant="h6" gutterBottom fontWeight="600">
                Top Selling Products
              </Typography>
              <Box>
                {mockTopProducts.map((product, index) => (
                  <Box
                    key={index}
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    py={1.5}
                    borderBottom={
                      index < mockTopProducts.length - 1
                        ? `1px solid ${theme.palette.divider}`
                        : "none"
                    }
                  >
                    <Box>
                      <Typography variant="body2" fontWeight="500" noWrap>
                        {product.name}
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        {product.sold} sold
                      </Typography>
                    </Box>
                    <Typography
                      variant="body2"
                      fontWeight="600"
                      color="primary.main"
                    >
                      ${product.revenue.toLocaleString()}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Box>

        {/* Recent Orders */}
        <Box sx={{ flex: "1 1 100%" }}>
          <Card>
            <CardContent>
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mb={2}
              >
                <Typography variant="h6" fontWeight="600">
                  Recent Orders
                </Typography>
                <IconButton>
                  <Visibility />
                </IconButton>
              </Box>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Order ID</TableCell>
                      <TableCell>Customer</TableCell>
                      <TableCell>Date</TableCell>
                      <TableCell align="right">Total</TableCell>
                      <TableCell>Status</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {mockRecentOrders.map((order) => (
                      <TableRow key={order.id} hover>
                        <TableCell>
                          <Typography variant="body2" fontWeight="600">
                            {order.id}
                          </Typography>
                        </TableCell>
                        <TableCell>{order.customer}</TableCell>
                        <TableCell>
                          {format(new Date(order.date), "MMM dd, yyyy HH:mm")}
                        </TableCell>
                        <TableCell align="right">
                          <Typography variant="body2" fontWeight="600">
                            ${order.total}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={order.status}
                            color={getStatusColor(order.status) as any}
                            size="small"
                            sx={{ textTransform: "capitalize" }}
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  );
};

export default Dashboard;
