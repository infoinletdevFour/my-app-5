

import React, { useState } from 'react';
import { MoreHorizontal, Edit, Trash2, Eye, ChevronDown, Bookmark, Menu, Hash, ChevronLeft, ChevronRight, Star, Download } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TableProps {
  [key: string]: any; // Accept any prop for flexibility
  data?: any[];
  entity?: string;
  className?: string;
  actions?: string[];
  sortable?: boolean;
  pagination?: boolean;
  filter?: boolean;
  showFilters?: boolean;
  showPagination?: boolean;
}

const Table: React.FC<TableProps> = ({
  data: dataProp,
  entity,
  className,
  onView,
  onEdit,
  onDelete
}) => {
  const initialData = dataProp || [];
  const [data, setData] = useState(initialData);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const handleView = (item: any) => {
    console.log('View clicked:', item);
    onView ? onView(item) : alert(`Viewing ${item.name || '' || 'item'}`);
    setOpenDropdown(null);
  };

  const handleEdit = (item: any) => {
    console.log('Edit clicked:', item);
    onEdit ? onEdit(item) : alert(`Editing ${item.name || '' || 'item'}`);
    setOpenDropdown(null);
  };

  const handleDelete = (item: any) => {
    const itemId = item.id || item._id || item.id;
    console.log('Delete clicked:', item);
    if (!entity) {
      console.error('Cannot delete: entity is required for deleteRow operation');
      return;
    }
    if (confirm('Are you sure you want to delete this item?')) {
      setData(data.filter(d => (d.id || d._id) !== itemId));
      onDelete && onDelete({ id: itemId, entity });
    }
    setOpenDropdown(null);
  };

  const toggleDropdown = (itemId: string) => {
    console.log('Dropdown toggled for item:', itemId);
    setOpenDropdown(openDropdown === itemId ? null : itemId);
  };

  return (
    <div className={cn('w-full max-w-6xl mx-auto p-4', className)}>
      <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
                <th className="text-left py-4 px-6 font-medium text-gray-900 dark:text-gray-100">Product Name</th>
                <th className="text-left py-4 px-6 font-medium text-gray-900 dark:text-gray-100">Category</th>
                <th className="text-left py-4 px-6 font-medium text-gray-900 dark:text-gray-100">Price</th>
                <th className="text-left py-4 px-6 font-medium text-gray-900 dark:text-gray-100">Sold</th>
                <th className="text-left py-4 px-6 font-medium text-gray-900 dark:text-gray-100">Profit</th>
                <th className="w-12 py-4 px-6 font-medium text-gray-900 dark:text-gray-100">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, index) => {
                const itemId = item.id || item._id || index;
                const name = item.name || '';
                const category = item.category || '';
                const price = item.price || '';
                const sold = item.sold || '';
                const profit = item.profit || '';
                const image = item.image || '';

                return (
                  <tr 
                    key={itemId} 
                    className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center text-2xl">
                          {image && typeof image === 'string' && image.length < 5 ? image : '📦'}
                        </div>
                        <span className="font-medium text-gray-900 dark:text-gray-100">{name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-gray-600 dark:text-gray-300">{category}</td>
                    <td className="py-4 px-6 text-gray-900 dark:text-gray-100 font-medium">
                      {typeof price === 'number' ? `$${price}` : price}
                    </td>
                    <td className="py-4 px-6 text-gray-600 dark:text-gray-300">{sold}</td>
                    <td className="py-4 px-6 text-gray-900 dark:text-gray-100 font-medium">
                      {typeof profit === 'number' ? `$${profit}` : profit}
                    </td>
                    <td className="py-4 px-6 relative">
                      <button 
                        onClick={() => toggleDropdown(itemId)}
                        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                      >
                        <MoreHorizontal className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                      </button>
                      
                      {openDropdown === itemId && (
                        <div className="absolute right-0 top-12 z-10 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-1">
                          <button
                            onClick={() => handleView(item)}
                            className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
                          >
                            <Eye className="w-4 h-4" />
                            View Details
                          </button>
                          <button
                            onClick={() => handleEdit(item)}
                            className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
                          >
                            <Edit className="w-4 h-4" />
                            Edit Product
                          </button>
                          <button
                            onClick={() => handleDelete(item)}
                            className="w-full px-4 py-2 text-left text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2"
                          >
                            <Trash2 className="w-4 h-4" />
                            Delete Product
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Table;
    