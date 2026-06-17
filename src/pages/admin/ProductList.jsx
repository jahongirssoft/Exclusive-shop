import React, { useContext } from 'react';
import { Box, Typography, Paper, List, ListItem, ListItemText, ListItemSecondaryAction, IconButton, Avatar } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useNavigate } from 'react-router-dom';
import ProductContext from '../../store/productStore.jsx';

export default function ProductList() {
  const { products, deleteProduct } = useContext(ProductContext);
  const navigate = useNavigate();

  const handleEdit = (id) => {
    navigate(`/admin/products/${id}/edit`);
  };

  const handleDelete = (id) => {
    if (window.confirm('Mahsulotni o\'chirishga ishonchli mis?')) {
      deleteProduct(id);
    }
  };

  return (
    <Box p={3}>
      <Paper elevation={2} sx={{ p: 2 }}>
        <Typography variant="h5" gutterBottom>
          Mahsulotlar ro\'yxati
        </Typography>
        <List>
          {products.map((p) => (
            <ListItem key={p.id} divider>
              <Avatar src={p.image} variant="square" sx={{ mr: 2 }} />
              <ListItemText primary={p.name} secondary={`${p.price}${p.image ? '' : ''}`} />
              <ListItemSecondaryAction>
                <IconButton edge="end" aria-label="edit" onClick={() => handleEdit(p.id)}>
                  <EditIcon />
                </IconButton>
                <IconButton edge="end" aria-label="delete" onClick={() => handleDelete(p.id)}>
                  <DeleteIcon />
                </IconButton>
              </ListItemSecondaryAction>
            </ListItem>
          ))}
        </List>
      </Paper>
    </Box>
  );
}
