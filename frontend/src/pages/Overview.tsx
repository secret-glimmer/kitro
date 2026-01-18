import React, { useEffect, useState, useRef } from 'react';
import {
  Grid,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  Chip,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  CircularProgress,
} from '@mui/material';
import { PieChart } from '@mui/x-charts/PieChart';
import { LineChart } from '@mui/x-charts/LineChart';
import { useLanguage } from '@contexts/LanguageContext';
import { overviewService } from '@services/overviewService';
import {
  OverviewMetrics,
  CategoryStock,
  TopProduct,
  SalesDataPoint,
} from '@/types';
import { colors } from '@constants/colors';

const Overview: React.FC = () => {
  const { t } = useLanguage();
  const [metrics, setMetrics] = useState<OverviewMetrics | null>(null);
  const [categoryStock, setCategoryStock] = useState<CategoryStock[]>([]);
  const [topProducts, setTopProducts] = useState<TopProduct[]>([]);
  const [salesData, setSalesData] = useState<SalesDataPoint[]>([]);
  const [timePeriod, setTimePeriod] = useState<string>('week');
  const [loading, setLoading] = useState(true);
  const [salesLoading, setSalesLoading] = useState(false);
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const [chartWidth, setChartWidth] = useState(800);
  const pieChartContainerRef = useRef<HTMLDivElement>(null);
  const [pieChartWidth, setPieChartWidth] = useState(500);

  useEffect(() => {
    fetchInitialData();
  }, []);

  useEffect(() => {
    fetchSalesData();
  }, [timePeriod]);

  useEffect(() => {
    const updateChartWidth = () => {
      if (chartContainerRef.current) {
        setChartWidth(chartContainerRef.current.offsetWidth);
      }
    };

    updateChartWidth();
    window.addEventListener('resize', updateChartWidth);
    
    const resizeObserver = new ResizeObserver(() => {
      updateChartWidth();
    });
    
    if (chartContainerRef.current) {
      resizeObserver.observe(chartContainerRef.current);
    }
    
    return () => {
      window.removeEventListener('resize', updateChartWidth);
      resizeObserver.disconnect();
    };
  }, [salesData]);

  useEffect(() => {
    const updatePieChartWidth = () => {
      if (pieChartContainerRef.current) {
        const containerWidth = pieChartContainerRef.current.offsetWidth;
        const calculatedWidth = Math.min(containerWidth - 48, 600);
        setPieChartWidth(calculatedWidth);
      }
    };

    updatePieChartWidth();
    window.addEventListener('resize', updatePieChartWidth);
    
    const resizeObserver = new ResizeObserver(() => {
      updatePieChartWidth();
    });
    
    if (pieChartContainerRef.current) {
      resizeObserver.observe(pieChartContainerRef.current);
    }
    
    return () => {
      window.removeEventListener('resize', updatePieChartWidth);
      resizeObserver.disconnect();
    };
  }, [categoryStock]);

  const fetchInitialData = async () => {
    try {
      setLoading(true);
      const [metricsData, categoryData, topData, salesData] = await Promise.all([
        overviewService.getMetrics(),
        overviewService.getCategoryStock(),
        overviewService.getTopProducts(),
        overviewService.getSalesOverTime(timePeriod as 'week' | 'month' | 'year'),
      ]);

      setMetrics(metricsData);
      setCategoryStock(categoryData);
      setTopProducts(topData);
      setSalesData(salesData);
    } catch (error) {
      console.error('Error fetching overview data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchSalesData = async () => {
    try {
      setSalesLoading(true);
      const salesData = await overviewService.getSalesOverTime(timePeriod as 'week' | 'month' | 'year');
      setSalesData(salesData);
    } catch (error) {
      console.error('Error fetching sales data:', error);
    } finally {
      setSalesLoading(false);
    }
  };

  const getStockStatusColor = (status: string) => {
    switch (status) {
      case 'Out of Stock':
        return 'error';
      case 'Low Stock':
        return 'warning';
      case 'In Stock':
        return 'success';
      default:
        return 'default';
    }
  };

  if (loading) {
    return <Typography>{t('common.loading')}</Typography>;
  }

  const pieData = categoryStock.map((item, index) => ({
    id: index,
    value: item.count,
    label: item.category,
  }));

  const lineData = salesData.map((item) => ({
    date: item.date,
    total: item.total_sold,
  }));

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ color: colors.primary.main }}>
        {t('overview.title')}
      </Typography>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: colors.background.default, border: `1px solid ${colors.border.default}` }}>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                {t('overview.totalSold')}
              </Typography>
              <Typography variant="h4" sx={{ color: colors.primary.main }}>
                {(metrics?.total_products_sold || 0).toLocaleString()}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: colors.background.default, border: `1px solid ${colors.border.default}` }}>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                {t('overview.totalAvailable')}
              </Typography>
              <Typography variant="h4" sx={{ color: colors.primary.main }}>
                {(metrics?.total_products_available || 0).toLocaleString()}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: colors.background.default, border: `1px solid ${colors.border.default}` }}>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                {t('overview.totalGains')}
              </Typography>
              <Typography variant="h4" sx={{ color: colors.primary.main }}>
                €{(metrics?.total_gains_after_taxes || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: colors.background.default, border: `1px solid ${colors.border.default}` }}>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                {t('overview.avgGain')}
              </Typography>
              <Typography variant="h4" sx={{ color: colors.primary.main }}>
                €{(metrics?.avg_gain_per_product || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, height: 400, bgcolor: colors.background.default, border: `1px solid ${colors.border.default}` }}>
            <Typography variant="h6" gutterBottom>
              {t('overview.categoryStock')}
            </Typography>
            {pieData.length > 0 ? (
              <Box ref={pieChartContainerRef} sx={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
                <PieChart
                  series={[
                    {
                      data: pieData,
                      innerRadius: 0,
                      outerRadius: Math.min(pieChartWidth * 0.3, 140),
                      paddingAngle: 2,
                      cornerRadius: 3,
                    },
                  ]}
                  colors={[colors.chart.teal, colors.chart.green, colors.chart.orange, colors.chart.gray, colors.chart.darkGray]}
                  width={pieChartWidth}
                  height={300}
                  margin={{ 
                    top: 20, 
                    right: pieChartWidth > 400 ? 120 : 80, 
                    bottom: 20, 
                    left: 20 
                  }}
                  slotProps={{
                    legend: {
                      direction: 'column',
                      position: { vertical: 'middle', horizontal: 'right' },
                      itemMarkWidth: 12,
                      itemMarkHeight: 12,
                      markGap: 5,
                      itemGap: 6,
                    },
                  }}
                />
              </Box>
            ) : (
              <Typography>No data available</Typography>
            )}
          </Paper>
        </Grid>

        {/* Top Products */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, height: 400, bgcolor: colors.background.default, border: `1px solid ${colors.border.default}` }}>
            <Typography variant="h6" gutterBottom>
              {t('overview.topProducts')}
            </Typography>
            <Box sx={{ mt: 2 }}>
              {topProducts.map((product) => (
                <Box
                  key={product.id}
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    py: 1,
                    borderBottom: `1px solid ${colors.border.default}`,
                  }}
                >
                  <Box>
                    <Typography variant="body1" fontWeight="medium">
                      {product.name}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      {t('overview.totalSold')}: {product.total_sold}
                    </Typography>
                  </Box>
                  <Chip
                    label={
                      product.stock_status === 'Out of Stock'
                        ? t('overview.stockStatus.out')
                        : product.stock_status === 'Low Stock'
                        ? t('overview.stockStatus.low')
                        : t('overview.stockStatus.in')
                    }
                    color={getStockStatusColor(product.stock_status) as any}
                    size="small"
                    sx={
                      product.stock_status === 'In Stock'
                        ? {
                            bgcolor: colors.primary.main,
                            color: colors.background.default,
                          }
                        : {}
                    }
                  />
                </Box>
              ))}
              {topProducts.length === 0 && (
                <Typography>No products available</Typography>
              )}
            </Box>
          </Paper>
        </Grid>

        {/* Sales Over Time */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3, bgcolor: colors.background.default, border: `1px solid ${colors.border.default}` }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
              <Typography variant="h6">
                {t('overview.salesOverTime')}
              </Typography>
              <FormControl size="small" sx={{ minWidth: 120 }}>
                <InputLabel>{t('overview.filter.period')}</InputLabel>
                <Select
                  value={timePeriod}
                  label={t('overview.filter.period')}
                  onChange={(e) => setTimePeriod(e.target.value)}
                >
                  <MenuItem value="week">{t('overview.filter.week')}</MenuItem>
                  <MenuItem value="month">{t('overview.filter.month')}</MenuItem>
                  <MenuItem value="year">{t('overview.filter.year')}</MenuItem>
                </Select>
              </FormControl>
            </Box>
            {salesLoading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 300 }}>
                <CircularProgress />
              </Box>
            ) : lineData.length > 0 ? (
              <Box ref={chartContainerRef} sx={{ width: '100%', height: 300 }}>
                <LineChart
                  width={chartWidth}
                  height={300}
                  series={[
                    {
                      data: lineData.map((d) => d.total),
                      label: 'Sales (EUR)',
                      color: colors.chart.green,
                    },
                  ]}
                  xAxis={[
                    {
                      scaleType: 'point',
                      data: lineData.map((d) => d.date),
                    },
                  ]}
                />
              </Box>
            ) : (
              <Typography>No sales data available</Typography>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Overview;
