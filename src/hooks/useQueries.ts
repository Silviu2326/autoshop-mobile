import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../api/client';
import { useAuthStore } from '../store/authStore';
import { DashboardStats, WorkOrder, Customer, Vehicle, Appointment, InventoryItem, Invoice, LoginCredentials, RegisterData, User } from '../types';

// Auth hooks
export function useLogin() {
  const setToken = useAuthStore((s) => s.setToken);
  const setUser = useAuthStore((s) => s.setUser);
  return useMutation({
    mutationFn: async (data: LoginCredentials) => {
      const res = await api.post('/auth/login', data);
      return res.data;
    },
    onSuccess: async (data) => {
      await setToken(data.token);
      setUser(data.user);
    },
  });
}

export function useRegister() {
  return useMutation({
    mutationFn: async (data: RegisterData) => {
      const res = await api.post('/auth/register', data);
      return res.data;
    },
  });
}

export function useMe() {
  return useQuery({
    queryKey: ['me'],
    queryFn: async () => {
      const res = await api.get('/auth/me');
      return res.data.user as User;
    },
    enabled: false,
  });
}

// Dashboard
export function useDashboard() {
  return useQuery({
    queryKey: ['dashboard'],
    queryFn: async () => {
      const res = await api.get('/reports/dashboard');
      return res.data as DashboardStats;
    },
  });
}

// Work Orders
export function useWorkOrders() {
  return useQuery({
    queryKey: ['work-orders'],
    queryFn: async () => {
      const res = await api.get('/work-orders');
      return res.data as WorkOrder[];
    },
  });
}

export function useWorkOrder(id: string) {
  return useQuery({
    queryKey: ['work-orders', id],
    queryFn: async () => {
      const res = await api.get(`/work-orders/${id}`);
      return res.data as WorkOrder;
    },
    enabled: !!id,
  });
}

export function useCreateWorkOrder() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: Partial<WorkOrder>) => {
      const res = await api.post('/work-orders', data);
      return res.data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['work-orders'] }),
  });
}

// Customers
export function useCustomers() {
  return useQuery({
    queryKey: ['customers'],
    queryFn: async () => {
      const res = await api.get('/customers');
      return res.data as Customer[];
    },
  });
}

export function useCustomer(id: string) {
  return useQuery({
    queryKey: ['customers', id],
    queryFn: async () => {
      const res = await api.get(`/customers/${id}`);
      return res.data as Customer;
    },
    enabled: !!id,
  });
}

export function useCreateCustomer() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: Partial<Customer>) => {
      const res = await api.post('/customers', data);
      return res.data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['customers'] }),
  });
}

// Vehicles
export function useVehicles(customerId?: string) {
  return useQuery({
    queryKey: ['vehicles', customerId],
    queryFn: async () => {
      const url = customerId ? `/vehicles?customerId=${customerId}` : '/vehicles';
      const res = await api.get(url);
      return res.data as Vehicle[];
    },
  });
}

export function useVehicle(id: string) {
  return useQuery({
    queryKey: ['vehicles', id],
    queryFn: async () => {
      const res = await api.get(`/vehicles/${id}`);
      return res.data as Vehicle;
    },
    enabled: !!id,
  });
}

// Appointments
export function useAppointments() {
  return useQuery({
    queryKey: ['appointments'],
    queryFn: async () => {
      const res = await api.get('/appointments');
      return res.data as Appointment[];
    },
  });
}

export function useAppointment(id: string) {
  return useQuery({
    queryKey: ['appointments', id],
    queryFn: async () => {
      const res = await api.get(`/appointments/${id}`);
      return res.data as Appointment;
    },
    enabled: !!id,
  });
}

export function useCreateAppointment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: Partial<Appointment>) => {
      const res = await api.post('/appointments', data);
      return res.data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['appointments'] }),
  });
}

// Inventory
export function useInventory() {
  return useQuery({
    queryKey: ['inventory'],
    queryFn: async () => {
      const res = await api.get('/inventory');
      return res.data as InventoryItem[];
    },
  });
}

// Invoices
export function useInvoices() {
  return useQuery({
    queryKey: ['invoices'],
    queryFn: async () => {
      const res = await api.get('/invoices');
      return res.data as Invoice[];
    },
  });
}

// Analytics
export function useRevenueForecast() {
  return useQuery({
    queryKey: ['revenue-forecast'],
    queryFn: async () => {
      const res = await api.get('/analytics/revenue-forecast');
      return res.data;
    },
  });
}

export function useShopHealth() {
  return useQuery({
    queryKey: ['shop-health'],
    queryFn: async () => {
      const res = await api.get('/analytics/shop-health');
      return res.data;
    },
  });
}
