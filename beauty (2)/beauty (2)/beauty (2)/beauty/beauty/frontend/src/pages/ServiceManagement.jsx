import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useApp } from '../context/AppContext'
import { 
  Settings, 
  Plus, 
  Edit, 
  Trash2, 
  Save, 
  X,
  Scissors,
  DollarSign
} from 'lucide-react'
import toast from 'react-hot-toast'

const ServiceManagement = () => {
  const { 
    services, 
    createService, 
    updateService, 
    deleteService, 
    loading 
  } = useApp()
  
  const [showModal, setShowModal] = useState(false)
  const [editingService, setEditingService] = useState(null)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [serviceToDelete, setServiceToDelete] = useState(null)

  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  const handleCreateService = () => {
    setEditingService(null)
    reset()
    setShowModal(true)
  }

  const handleEditService = (service) => {
    setEditingService(service)
    reset({
      name: service.name,
      price: service.price
    })
    setShowModal(true)
  }

  const handleDeleteClick = (service) => {
    setServiceToDelete(service)
    setShowDeleteModal(true)
  }

  const handleDeleteConfirm = async () => {
    if (serviceToDelete) {
      try {
        await deleteService(serviceToDelete.id)
        setShowDeleteModal(false)
        setServiceToDelete(null)
      } catch (error) {
        console.error('Error deleting service:', error)
      }
    }
  }

  const onSubmit = async (data) => {
    try {
      if (editingService) {
        await updateService(editingService.id, data)
      } else {
        await createService(data)
      }
      setShowModal(false)
      setEditingService(null)
      reset()
    } catch (error) {
      console.error('Error saving service:', error)
    }
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2
    }).format(amount)
  }

  const totalRevenue = services.reduce((sum, service) => sum + parseFloat(service.price), 0)

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-elegant font-bold text-auraa-gold mb-2">
              Service Management
            </h1>
            <p className="text-gray-600">
              Manage your salon services and pricing
            </p>
          </div>
          <button
            onClick={handleCreateService}
            className="btn-primary flex items-center"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Service
          </button>
        </div>
      </div>

      {/* Service Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card bg-gradient-to-r from-blue-500 to-blue-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-medium">Total Services</p>
              <p className="text-2xl font-bold">{services.length}</p>
            </div>
            <Scissors className="w-8 h-8 text-blue-200" />
          </div>
        </div>

        <div className="card bg-gradient-to-r from-green-500 to-green-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm font-medium">Total Value</p>
              <p className="text-2xl font-bold">
                {formatCurrency(totalRevenue)}
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-green-200" />
          </div>
        </div>

        <div className="card bg-gradient-to-r from-auraa-gold to-auraa-dark-gold text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-auraa-light-gold text-sm font-medium">Average Price</p>
              <p className="text-2xl font-bold">
                {services.length > 0 ? formatCurrency(totalRevenue / services.length) : '₹0.00'}
              </p>
            </div>
            <Settings className="w-8 h-8 text-auraa-light-gold" />
          </div>
        </div>
      </div>

      {/* Services List */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-800 flex items-center">
            <Settings className="w-5 h-5 mr-2 text-auraa-gold" />
            All Services ({services.length})
          </h2>
        </div>

        {loading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-auraa-gold mx-auto"></div>
            <p className="text-gray-500 mt-2">Loading services...</p>
          </div>
        ) : services.length === 0 ? (
          <div className="text-center py-12">
            <Scissors className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-500 mb-2">No services found</h3>
            <p className="text-gray-400 mb-6">Add your first service to get started</p>
            <button
              onClick={handleCreateService}
              className="btn-primary"
            >
              Add First Service
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Service Name</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-700">Price</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Created</th>
                  <th className="text-center py-3 px-4 font-medium text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {services.map((service) => (
                  <tr key={service.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-4">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-auraa-gold rounded-full flex items-center justify-center mr-3">
                          <Scissors className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">{service.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <p className="font-semibold text-auraa-gold text-lg">
                        {formatCurrency(service.price)}
                      </p>
                    </td>
                    <td className="py-4 px-4">
                      <p className="text-sm text-gray-600">
                        {new Date(service.created_at).toLocaleDateString('en-IN')}
                      </p>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center justify-center space-x-2">
                        <button
                          onClick={() => handleEditService(service)}
                          className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                          title="Edit Service"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteClick(service)}
                          className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                          title="Delete Service"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add/Edit Service Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-800">
                  {editingService ? 'Edit Service' : 'Add New Service'}
                </h3>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Service Name *
                  </label>
                  <input
                    type="text"
                    {...register('name', { required: 'Service name is required' })}
                    className="input-field"
                    placeholder="Enter service name"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Price (₹) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    {...register('price', { 
                      required: 'Price is required',
                      min: { value: 0.01, message: 'Price must be greater than 0' }
                    })}
                    className="input-field"
                    placeholder="Enter service price"
                  />
                  {errors.price && (
                    <p className="text-red-500 text-sm mt-1">{errors.price.message}</p>
                  )}
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-primary flex items-center"
                    disabled={loading}
                  >
                    <Save className="w-4 h-4 mr-2" />
                    {editingService ? 'Update Service' : 'Add Service'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-4">
                  <Trash2 className="w-5 h-5 text-red-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800">Delete Service</h3>
              </div>
              
              <p className="text-gray-600 mb-6">
                Are you sure you want to delete the service <strong>"{serviceToDelete?.name}"</strong>? 
                This action cannot be undone and may affect existing invoices.
              </p>

              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeleteConfirm}
                  className="btn-danger"
                >
                  Delete Service
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ServiceManagement
