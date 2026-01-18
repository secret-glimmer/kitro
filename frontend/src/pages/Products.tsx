import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  MenuItem,
  Pagination,
  TableSortLabel,
  Card,
  CardContent,
  Grid,
  Alert,
  Snackbar,
  CircularProgress,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddAlertIcon from '@mui/icons-material/AddAlert';
import { useLanguage } from '@contexts/LanguageContext';
import { productService } from '@services/productService';
import { Product, ProductSummary } from '@/types';
import { colors } from '@constants/colors';

const Products: React.FC = () => {
  const { t } = useLanguage();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [sortBy, setSortBy] = useState<string>('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [reminderDialogOpen, setReminderDialogOpen] = useState(false);
  const [summaryDialogOpen, setSummaryDialogOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [productSummary, setProductSummary] = useState<ProductSummary | null>(null);
  const [editForm, setEditForm] = useState({
    name: '',
    description: '',
    category: '',
    price: 0,
    stock_quantity: 0,
  });
  const [reminderMessage, setReminderMessage] = useState('');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });

  const ITEMS_PER_PAGE = 10;

  useEffect(() => {
    fetchProducts();
  }, [page, search, sortBy, sortOrder]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const skip = (page - 1) * ITEMS_PER_PAGE;
      const params: any = {
        skip,
        limit: ITEMS_PER_PAGE,
      };
      if (search) params.search = search;
      if (sortBy) {
        params.sort_by = sortBy;
        params.order = sortOrder;
      }

      const [productsData, countData] = await Promise.all([
        productService.getProducts(params),
        productService.getProductCount(search),
      ]);

      setProducts(productsData);
      const total = countData.count;
      setTotalPages(Math.ceil(total / ITEMS_PER_PAGE));
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSort = (field: string) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  const handleEdit = (product: Product) => {
    setSelectedProduct(product);
    setEditForm({
      name: product.name,
      description: product.description || '',
      category: product.category,
      price: product.price,
      stock_quantity: product.stock_quantity,
    });
    setEditDialogOpen(true);
  };

  const handleSaveEdit = async () => {
    if (!selectedProduct) return;

    try {
      await productService.updateProduct(selectedProduct.id, editForm);
      setSnackbar({ open: true, message: t('products.editSuccess'), severity: 'success' });
      setEditDialogOpen(false);
      fetchProducts();
    } catch (error) {
      setSnackbar({ open: true, message: t('common.error'), severity: 'error' });
    }
  };

  const handleDelete = (product: Product) => {
    setSelectedProduct(product);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!selectedProduct) return;

    try {
      await productService.deleteProduct(selectedProduct.id);
      setSnackbar({ open: true, message: t('products.deleteSuccess'), severity: 'success' });
      setDeleteDialogOpen(false);
      fetchProducts();
    } catch (error) {
      setSnackbar({ open: true, message: t('common.error'), severity: 'error' });
    }
  };

  const handleViewSummary = async (product: Product) => {
    try {
      const summary = await productService.getProduct(product.id);
      setProductSummary(summary);
      setSummaryDialogOpen(true);
    } catch (error) {
      console.error('Error fetching product summary:', error);
    }
  };

  const handleCreateReminder = (product: Product) => {
    setSelectedProduct(product);
    setReminderMessage('');
    setReminderDialogOpen(true);
  };

  const handleSaveReminder = async () => {
    if (!selectedProduct) return;

    try {
      await productService.createReminder(selectedProduct.id, reminderMessage);
      setSnackbar({ open: true, message: t('products.reminderSuccess'), severity: 'success' });
      setReminderDialogOpen(false);
    } catch (error) {
      setSnackbar({ open: true, message: t('common.error'), severity: 'error' });
    }
  };

  const categories = ['Electronics', 'Clothing', 'Food', 'Books', 'Sports'];

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ color: colors.primary.main }}>
        {t('products.title')}
      </Typography>

      <Box sx={{ mb: 3, display: 'flex', gap: 2 }}>
        <TextField
          fullWidth
          placeholder={t('products.search')}
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);  
            setPage(1);
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              '& fieldset': {
                borderColor: colors.border.default,
              },
            },
          }}
        />
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 4 }}>
          <CircularProgress />
        </Box>
      ) : (
        <TableContainer 
          component={Paper} 
          sx={{ 
            bgcolor: colors.background.default, 
            border: `1px solid ${colors.border.default}`,
            overflowX: 'auto',
            width: '100%',
          }}
        >
        <Table sx={{ minWidth: 650 }}>
          <TableHead>
            <TableRow>
              <TableCell>
                <TableSortLabel
                  active={sortBy === 'name'}
                  direction={sortBy === 'name' ? sortOrder : 'asc'}
                  onClick={() => handleSort('name')}
                >
                  {t('products.name')}
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>{t('products.category')}</TableCell>
              <TableCell>
                <TableSortLabel
                  active={sortBy === 'price'}
                  direction={sortBy === 'price' ? sortOrder : 'asc'}
                  onClick={() => handleSort('price')}
                >
                  {t('products.price')}
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>{t('products.stock')}</TableCell>
              <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>{t('products.sold')}</TableCell>
              <TableCell>{t('products.actions')}</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  No products found
                </TableCell>
              </TableRow>
            ) : (
              products.map((product) => (
                <TableRow key={product.id} hover>
                  <TableCell
                    onClick={() => handleViewSummary(product)}
                    sx={{ 
                      cursor: 'pointer',
                      maxWidth: { xs: 150, sm: 'none' },
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: { xs: 'nowrap', sm: 'normal' },
                    }}
                  >
                    {product.name}
                  </TableCell>
                  <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>{product.category}</TableCell>
                  <TableCell>€{product.price.toFixed(2)}</TableCell>
                  <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>{product.stock_quantity}</TableCell>
                  <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>{product.total_sold}</TableCell>
                  <TableCell>
                    <IconButton
                      size="small"
                      onClick={() => handleEdit(product)}
                      sx={{ color: colors.actions.edit }}
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => handleDelete(product)}
                      sx={{ color: colors.actions.delete }}
                    >
                      <DeleteIcon />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => handleCreateReminder(product)}
                      sx={{ color: colors.actions.reminder }}
                    >
                      <AddAlertIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
      )}

      {!loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={(_, value) => setPage(value)}
            color="primary"
          />
        </Box>
      )}

      <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{t('products.edit')}</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
            <TextField
              label={t('products.name')}
              value={editForm.name}
              onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
              fullWidth
            />
            <TextField
              label="Description"
              value={editForm.description}
              onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
              fullWidth
              multiline
              rows={3}
            />
            <TextField
              select
              label={t('products.category')}
              value={editForm.category}
              onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
              fullWidth
            >
              {categories.map((cat) => (
                <MenuItem key={cat} value={cat}>
                  {cat}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              label={t('products.price')}
              type="number"
              value={editForm.price}
              onChange={(e) => setEditForm({ ...editForm, price: parseFloat(e.target.value) })}
              fullWidth
            />
            <TextField
              label={t('products.stock')}
              type="number"
              value={editForm.stock_quantity}
              onChange={(e) => setEditForm({ ...editForm, stock_quantity: parseInt(e.target.value) })}
              fullWidth
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialogOpen(false)}>{t('common.cancel')}</Button>
          <Button onClick={handleSaveEdit} variant="contained">
            {t('common.save')}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>{t('products.delete')}</DialogTitle>
        <DialogContent>
          <Typography>{t('products.deleteConfirm')}</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>{t('common.cancel')}</Button>
          <Button onClick={handleConfirmDelete} variant="contained" color="error">
            {t('products.delete')}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Product Summary Dialog */}
      <Dialog open={summaryDialogOpen} onClose={() => setSummaryDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{t('products.summary')}</DialogTitle>
        <DialogContent>
          {productSummary && (
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12}>
                <Card sx={{ border: `1px solid ${colors.border.default}` }}>
                  <CardContent>
                    <Typography variant="body2" color="textSecondary">
                      {t('products.summary.name')}
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                      {productSummary.name}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      {t('products.summary.category')}
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                      {productSummary.category}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      {t('products.summary.inStock')}
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                      {productSummary.in_stock_left}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      {t('products.summary.totalSold')}
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                      {productSummary.total_sold}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      {t('products.summary.totalSoldEur')}
                    </Typography>
                    <Typography variant="body1">
                      €{productSummary.total_sold_eur.toFixed(2)}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSummaryDialogOpen(false)}>{t('common.close')}</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={reminderDialogOpen} onClose={() => setReminderDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{t('products.createReminder')}</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            multiline
            rows={4}
            label="Message"
            value={reminderMessage}
            onChange={(e) => setReminderMessage(e.target.value)}
            sx={{ mt: 2 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setReminderDialogOpen(false)}>{t('common.cancel')}</Button>
          <Button onClick={handleSaveReminder} variant="contained">
            {t('common.save')}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity}>{snackbar.message}</Alert>
      </Snackbar>
    </Box>
  );
};

export default Products;
