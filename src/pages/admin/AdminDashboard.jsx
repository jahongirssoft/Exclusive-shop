import React, { useContext } from 'react';
import { Box, Typography, Grid, Paper, Avatar } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import InsertChartIcon from '@mui/icons-material/InsertChart';
import ProductContext from '../../store/productStore.jsx';

export default function AdminDashboard() {
  const { products } = useContext(ProductContext);
  const totalProducts = products.length;

  return (
    <Box p={3} sx={{ minHeight: '80vh', background: 'linear-gradient(135deg, #f5f7fa, #c3cfe2)' }}>
      <Typography variant="h4" gutterBottom>
        Admin Panel Dashboard
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 2, display: 'flex', alignItems: 'center' }}>
            <Avatar sx={{ bgcolor: '#1976d2', mr: 2 }}>
              <ShoppingCartIcon />
            </Avatar>
            <Box>
              <Typography variant="subtitle1">Total Products</Typography>
              <Typography variant="h5" component="div">{totalProducts}</Typography>
            </Box>
          </Paper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 2, display: 'flex', alignItems: 'center' }}>
            <Avatar sx={{ bgcolor: '#9c27b0', mr: 2 }}>
              <InsertChartIcon />
            </Avatar>
            <Box>
              <Typography variant="subtitle1">Sales (placeholder)</Typography>
              <Typography variant="h5" component="div">$0.00</Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
