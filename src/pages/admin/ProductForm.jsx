import React, { useContext, useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Box, Typography, Paper, TextField, Button } from '@mui/material';
import ProductContext from '../../store/productStore.jsx';

export default function ProductForm() {
  const { addProduct, updateProduct, products } = useContext(ProductContext);
  const navigate = useNavigate();
  const { id } = useParams(); // undefined for new product

  const isEdit = Boolean(id);
  const existing = products.find((p) => p.id === id);

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');

  useEffect(() => {
    if (isEdit && existing) {
      setName(existing.name);
      setPrice(existing.price);
      setImage(existing.image || '');
    }
  }, [isEdit, existing]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const productData = { name, price, image };
    if (isEdit) {
      updateProduct(id, productData);
    } else {
      addProduct(productData);
    }
    navigate('/admin/products');
  };

  return (
    <Box p={3}>
      <Paper elevation={2} sx={{ p: 3, maxWidth: 600, mx: 'auto' }}>
        <Typography variant="h5" gutterBottom>
          {isEdit ? "Mahsulotni tahrirlash" : "Mahsulot qo'shish"}
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Nomi"
            fullWidth
            margin="normal"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <TextField
            label="Narxi"
            fullWidth
            margin="normal"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
          <TextField
            label="Rasmi (URL)"
            fullWidth
            margin="normal"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />
          <Button
            type="submit"
            variant="contained"
            color="primary"
            sx={{ mt: 2 }}
          >
            Saqlash
          </Button>
        </form>
      </Paper>
    </Box>
  );
}
