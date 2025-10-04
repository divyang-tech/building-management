// src/modules/manage-listings/components/PropertyTable/index.tsx
import { useState } from 'react';
import {
  Box,
  Checkbox,
  IconButton,
  Paper,
  Popover,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  MenuItem,
  MenuList,
} from '@mui/material';
import { MoreVerticalIcon, EditIcon, DeleteIcon, EyeIcon } from 'lucide-react';

import Typography from '../../../../components/Typography';
import {
  PropertyImage,
  PropertyInfo,
  StatusChip,
  StyledTableContainer,
  StyledTableHead,
  StyledTableRow,
  IOSSwitch,
} from './styles';

interface PropertyTableProps {
  activeTab: string;
}

const PropertyTable = ({ activeTab }: PropertyTableProps) => {
  const [properties, setProperties] = useState([
    {
      id: 1,
      name: 'Murphy House',
      address: '3891 Ranchview Dr. Richardson, New York 62639',
      category: 'Residential',
      status: 'Pre-launch',
      lastUpdated: '01/02/2025',
      price: '$250.00 USD',
      featured: true,
      image: '/api/placeholder/40/40',
      statusColor: '#FF9500',
      selected: false,
    },
    {
      id: 2,
      name: 'Greenview Residences',
      address: '2457 Oak Street Seattle, WA 98102',
      category: 'Commercial',
      status: 'Under construction',
      lastUpdated: '31/01/2025',
      price: '$250.00 USD',
      featured: false,
      image: '/api/placeholder/40/40',
      statusColor: '#EF4444',
      selected: false,
    },
    {
      id: 3,
      name: 'The Maple Grove Apartments',
      address: '625 Maple Avenue Portland, OR 97201',
      category: 'Commercial',
      status: 'Ready to move',
      lastUpdated: '30/01/2025',
      price: '$250.00 USD',
      featured: false,
      image: '/api/placeholder/40/40',
      statusColor: '#1AB942',
      selected: false,
    },
    {
      id: 4,
      name: 'Riverside Villas',
      address: '1854 River Road Phoenix, TX 73360',
      category: 'Commercial',
      status: 'Ready to move',
      lastUpdated: '29/01/2025',
      price: '$250.00 USD',
      featured: false,
      image: '/api/placeholder/40/40',
      statusColor: '#1AB942',
      selected: false,
    },
    {
      id: 5,
      name: 'Sunset Villa',
      address: '827 Sunset Drive Malibu, CA 90265',
      category: 'Commercial',
      status: 'Under construction',
      lastUpdated: '29/01/2025',
      price: '$250.00 USD',
      featured: true,
      image: '/api/placeholder/40/40',
      statusColor: '#EF4444',
      selected: false,
    },
    {
      id: 6,
      name: 'Greenview Manor',
      address: '9812 Parkway Boulevard Seattle, CA 90265',
      category: 'Residential',
      status: 'Ready to move',
      lastUpdated: '04/02/2025',
      price: '$250.00 USD',
      featured: true,
      image: '/api/placeholder/40/40',
      statusColor: '#1AB942',
      selected: false,
    },
    {
      id: 7,
      name: 'Hilltop Retreat',
      address: '472 Scenic Way Asheville, NC 28801',
      category: 'Residential',
      status: 'Pre-launch',
      lastUpdated: '28/01/2025',
      price: '$250.00 USD',
      featured: false,
      image: '/api/placeholder/40/40',
      statusColor: '#FF9500',
      selected: false,
    },
    {
      id: 8,
      name: 'Downtown Loft',
      address: '412 Second Way Asheville, NC 28801',
      category: 'Residential',
      status: 'Pre-launch',
      lastUpdated: '27/01/2025',
      price: '$250.00 USD',
      featured: true,
      image: '/api/placeholder/40/40',
      statusColor: '#FF9500',
      selected: false,
    },
    {
      id: 9,
      name: 'Lakeview Cottage',
      address: '3461 Lakeside Drive Orlando, FL 32801',
      category: 'Residential',
      status: 'Pre-launch',
      lastUpdated: '26/01/2025',
      price: '$250.00 USD',
      featured: true,
      image: '/api/placeholder/40/40',
      statusColor: '#FF9500',
      selected: false,
    },
  ]);

  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const [selectedProperty, setSelectedProperty] = useState<number | null>(null);

  // Handle popover menu
  const handleMenuClick = (
    event: React.MouseEvent<HTMLButtonElement>,
    propertyId: number
  ) => {
    setAnchorEl(event.currentTarget);
    setSelectedProperty(propertyId);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedProperty(null);
  };

  // Handle checkbox selection
  const handleSelectProperty = (propertyId: number) => {
    setProperties((prev) =>
      prev.map((property) =>
        property.id === propertyId
          ? { ...property, selected: !property.selected }
          : property
      )
    );
  };

  // Handle select all checkbox
  const handleSelectAll = () => {
    const allSelected = properties.every((property) => property.selected);
    setProperties((prev) =>
      prev.map((property) => ({ ...property, selected: !allSelected }))
    );
  };

  // Handle featured toggle
  const handleFeaturedToggle = (propertyId: number) => {
    setProperties((prev) =>
      prev.map((property) =>
        property.id === propertyId
          ? { ...property, featured: !property.featured }
          : property
      )
    );
  };

  // Handle menu actions
  const handleViewDetails = () => {
    console.log('View details for property:', selectedProperty);
    handleMenuClose();
  };

  const handleEditProperty = () => {
    console.log('Edit property:', selectedProperty);
    handleMenuClose();
  };

  const handleDeleteProperty = () => {
    if (selectedProperty) {
      setProperties((prev) =>
        prev.filter((property) => property.id !== selectedProperty)
      );
    }
    handleMenuClose();
  };

  const isAllSelected = properties.every((property) => property.selected);
  const isIndeterminate =
    properties.some((property) => property.selected) && !isAllSelected;

  return (
    <StyledTableContainer>
      <Table>
        <StyledTableHead>
          <TableRow sx={{ p: 0, '& .MuiTableCell-root': { padding: 0 } }}>
            <TableCell padding="none">
              <Checkbox
                indeterminate={isIndeterminate}
                checked={isAllSelected}
                onChange={handleSelectAll}
                sx={{
                  color: '#9CA3AF',
                  '&.Mui-checked': {
                    color: '#151C67E5',
                  },
                  '&.MuiCheckbox-indeterminate': {
                    color: '#151C67E5',
                  },
                }}
              />
            </TableCell>
            <TableCell>Properties Name</TableCell>
            <TableCell>Category</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Last Updated</TableCell>
            <TableCell>Price</TableCell>
            <TableCell>Featured</TableCell>
            <TableCell width={50}></TableCell>
          </TableRow>
        </StyledTableHead>
        <TableBody>
          {properties.map((property) => (
            <StyledTableRow key={property.id}>
              <TableCell padding="checkbox">
                <Checkbox
                  checked={property.selected}
                  onChange={() => handleSelectProperty(property.id)}
                  sx={{
                    color: '#9CA3AF',
                    '&.Mui-checked': {
                      color: '#151C67E5',
                    },
                  }}
                />
              </TableCell>
              <TableCell>
                <PropertyInfo>
                  <PropertyImage
                    src={property.image}
                    alt={property.name}
                    variant="rounded"
                  />
                  <Stack>
                    <Typography color="common.black">
                      {property.name}
                    </Typography>
                    <Typography variant="textSmRegular">
                      {property.address}
                    </Typography>
                  </Stack>
                </PropertyInfo>
              </TableCell>
              <TableCell>
                <Typography variant="textSmRegular">
                  {property.category}
                </Typography>
              </TableCell>
              <TableCell>
                <StatusChip
                  statusColor={property.statusColor}
                  label={property.status}
                  size="small"
                />
              </TableCell>
              <TableCell>
                <Typography variant="textSmRegular">
                  {property.lastUpdated}
                </Typography>
              </TableCell>
              <TableCell>
                <Typography color="common.black">{property.price}</Typography>
              </TableCell>
              <TableCell>
                <IOSSwitch
                  checked={property.featured}
                  onChange={() => handleFeaturedToggle(property.id)}
                />
              </TableCell>
              <TableCell>
                <IconButton
                  size="small"
                  onClick={(e) => handleMenuClick(e, property.id)}
                >
                  <MoreVerticalIcon size={16} />
                </IconButton>
              </TableCell>
            </StyledTableRow>
          ))}
        </TableBody>
      </Table>

      {/* Popover Menu */}
      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={handleMenuClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        PaperProps={{
          sx: {
            borderRadius: 2,
            boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)',
            mt: 0.5,
          },
        }}
      >
        <MenuList sx={{ py: 1, minWidth: 160 }}>
          <MenuItem onClick={handleViewDetails} sx={{ gap: 2, py: 1.5 }}>
            <EyeIcon size={16} />
            <Typography variant="textSmRegular">View Details</Typography>
          </MenuItem>
          <MenuItem onClick={handleEditProperty} sx={{ gap: 2, py: 1.5 }}>
            <EditIcon size={16} />
            <Typography variant="textSmRegular">Edit Property</Typography>
          </MenuItem>
          <MenuItem
            onClick={handleDeleteProperty}
            sx={{
              gap: 2,
              py: 1.5,
              color: '#EF4444',
              '&:hover': {
                backgroundColor: '#FEF2F2',
              },
            }}
          >
            <DeleteIcon size={16} />
            <Typography variant="textSmRegular" color="inherit">
              Delete
            </Typography>
          </MenuItem>
        </MenuList>
      </Popover>
    </StyledTableContainer>
  );
};

export default PropertyTable;
