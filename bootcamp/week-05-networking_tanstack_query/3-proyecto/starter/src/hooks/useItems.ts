import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../services/api';
import type { CreateItemPayload, Item } from '../types';

const SERVICE_TYPES = [
  'Mudanza Local',
  'Mudanza Nacional',
  'Embalaje Premium',
  'Montaje de Muebles',
  'Almacenamiento',
  'Mudanza Express',
];

const DURATIONS = [
  '4 horas',
  '8 horas',
  '1 día',
  '2 días',
  '3 días',
  '6 horas',
];

function mapPostToItem(post: { id: number; title: string; body: string }): Item {
  const index = post.id % SERVICE_TYPES.length;
  return {
    id: post.id,
    name: post.title,
    description: post.body,
    serviceType: SERVICE_TYPES[index],
    price: 50000 + post.id * 15000,
    estimatedDuration: DURATIONS[index],
  };
}

export const ITEMS_QUERY_KEY = ['services'] as const;

export function useItems() {
  return useQuery<Item[]>({
    queryKey: ITEMS_QUERY_KEY,
    queryFn: async () => {
      const { data } = await apiClient.get<
        { id: number; title: string; body: string }[]
      >('/posts?_limit=15');
      return data.map(mapPostToItem);
    },
  });
}

export function useItemById(id: string | number) {
  return useQuery<Item>({
    queryKey: [...ITEMS_QUERY_KEY, id],
    queryFn: async () => {
      const { data } = await apiClient.get<{
        id: number;
        title: string;
        body: string;
      }>(`/posts/${id}`);
      return mapPostToItem(data);
    },
    enabled: !!id,
  });
}

export function useCreateItem() {
  const queryClient = useQueryClient();

  return useMutation<Item, Error, CreateItemPayload>({
    mutationFn: async (payload) => {
      const { data } = await apiClient.post<{
        id: number;
        title: string;
        body: string;
      }>('/posts', {
        title: payload.name,
        body: payload.description,
        userId: 1,
      });
      return mapPostToItem(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ITEMS_QUERY_KEY });
    },
    onError: (error) => {
      console.error('Failed to create item:', error.message);
    },
  });
}

export function useDeleteItem() {
  const queryClient = useQueryClient();

  return useMutation<void, Error, string | number>({
    mutationFn: async (id) => {
      await apiClient.delete(`/posts/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ITEMS_QUERY_KEY });
    },
  });
}
