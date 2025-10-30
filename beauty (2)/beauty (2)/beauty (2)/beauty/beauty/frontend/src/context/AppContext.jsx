import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { serviceAPI, invoiceAPI } from '../services/api'
import toast from 'react-hot-toast'

const AppContext = createContext()

const initialState = {
  services: [],
  invoices: [],
  dailyInvoices: [],
  monthlyInvoices: [],
  stats: {
    total_invoices: 0,
    total_revenue: 0,
    total_gst: 0,
    total_subtotal: 0
  },
  loading: false,
  error: null
}

const appReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false }
    
    case 'SET_SERVICES':
      return { ...state, services: action.payload, loading: false }
    
    case 'SET_INVOICES':
      return { ...state, invoices: action.payload, loading: false }
    
    case 'SET_DAILY_INVOICES':
      return { ...state, dailyInvoices: action.payload.invoices, stats: action.payload.stats, loading: false }
    
    case 'SET_MONTHLY_INVOICES':
      return { ...state, monthlyInvoices: action.payload.invoices, stats: action.payload.stats, loading: false }
    
    case 'ADD_SERVICE':
      return { ...state, services: [...state.services, action.payload] }
    
    case 'UPDATE_SERVICE':
      return {
        ...state,
        services: state.services.map(service =>
          service.id === action.payload.id ? action.payload : service
        )
      }
    
    case 'DELETE_SERVICE':
      return {
        ...state,
        services: state.services.filter(service => service.id !== action.payload)
      }
    
    case 'ADD_INVOICE':
      return { ...state, invoices: [action.payload, ...state.invoices] }
    
    case 'DELETE_INVOICE':
      return {
        ...state,
        invoices: state.invoices.filter(invoice => invoice.id !== action.payload),
        dailyInvoices: state.dailyInvoices.filter(invoice => invoice.id !== action.payload),
        monthlyInvoices: state.monthlyInvoices.filter(invoice => invoice.id !== action.payload)
      }
    
    default:
      return state
  }
}

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Load services on app start
  useEffect(() => {
    loadServices()
  }, [])

  const loadServices = async (retryCount = 0) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true })
      const response = await serviceAPI.getAll()
      // Handle paginated response - get results array
      const services = response.data.results || response.data || []
      console.log('Loaded services count:', services.length)
      dispatch({ type: 'SET_SERVICES', payload: services })
      if (services.length > 0) {
        toast.success(`Loaded ${services.length} services`)
      }
    } catch (error) {
      console.error('Error loading services:', error)
      dispatch({ type: 'SET_ERROR', payload: error.message })
      // Retry up to 3 times if backend might be starting
      if (retryCount < 3) {
        setTimeout(() => {
          console.log(`Retrying services load... (attempt ${retryCount + 1})`)
          loadServices(retryCount + 1)
        }, 2000)
        toast.error('Failed to load services. Retrying...')
      } else {
        const apiUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'
        toast.error(`Failed to load services. Please ensure backend is running on ${apiUrl}`)
      }
    }
  }

  const loadInvoices = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true })
      const response = await invoiceAPI.getAll()
      dispatch({ type: 'SET_INVOICES', payload: response.data })
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message })
      toast.error('Failed to load invoices')
    }
  }

  const loadDailyInvoices = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true })
      const response = await invoiceAPI.getDaily()
      dispatch({ type: 'SET_DAILY_INVOICES', payload: response.data })
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message })
      toast.error('Failed to load daily invoices')
    }
  }

  const loadMonthlyInvoices = async (month, year) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true })
      const response = await invoiceAPI.getMonthly(month, year)
      dispatch({ type: 'SET_MONTHLY_INVOICES', payload: response.data })
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message })
      toast.error('Failed to load monthly invoices')
    }
  }

  const createService = async (serviceData) => {
    try {
      const response = await serviceAPI.create(serviceData)
      dispatch({ type: 'ADD_SERVICE', payload: response.data })
      toast.success('Service created successfully')
      return response.data
    } catch (error) {
      toast.error('Failed to create service')
      throw error
    }
  }

  const updateService = async (id, serviceData) => {
    try {
      const response = await serviceAPI.update(id, serviceData)
      dispatch({ type: 'UPDATE_SERVICE', payload: response.data })
      toast.success('Service updated successfully')
      return response.data
    } catch (error) {
      toast.error('Failed to update service')
      throw error
    }
  }

  const deleteService = async (id) => {
    try {
      await serviceAPI.delete(id)
      dispatch({ type: 'DELETE_SERVICE', payload: id })
      toast.success('Service deleted successfully')
    } catch (error) {
      toast.error('Failed to delete service')
      throw error
    }
  }

  const createInvoice = async (invoiceData) => {
    try {
      const response = await invoiceAPI.create(invoiceData)
      dispatch({ type: 'ADD_INVOICE', payload: response.data })
      toast.success('Invoice created successfully')
      return response.data
    } catch (error) {
      toast.error('Failed to create invoice')
      throw error
    }
  }

  const deleteInvoice = async (id) => {
    try {
      await invoiceAPI.delete(id)
      dispatch({ type: 'DELETE_INVOICE', payload: id })
      toast.success('Invoice deleted successfully')
    } catch (error) {
      toast.error('Failed to delete invoice')
      throw error
    }
  }

  const value = {
    ...state,
    loadServices,
    loadInvoices,
    loadDailyInvoices,
    loadMonthlyInvoices,
    createService,
    updateService,
    deleteService,
    createInvoice,
    deleteInvoice
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}
