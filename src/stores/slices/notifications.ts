import type { StateCreator } from "zustand";

export interface Notification {
  id: string;
  title: string;
  message: string;
  app: string;
  icon: string;
  timestamp: number;
  read: boolean;
}

export interface NotificationsSlice {
  notifications: Notification[];
  doNotDisturb: boolean;
  pushNotification: (n: Omit<Notification, "id" | "timestamp" | "read">) => void;
  dismissNotification: (id: string) => void;
  clearAllNotifications: () => void;
  toggleDND: () => void;
}

export const createNotificationsSlice: StateCreator<NotificationsSlice> = (set) => ({
  notifications: [],
  doNotDisturb: false,
  pushNotification: (n) =>
    set((state) => ({
      notifications: [
        {
          ...n,
          id: `n-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
          timestamp: Date.now(),
          read: false,
        },
        ...state.notifications,
      ],
    })),
  dismissNotification: (id) =>
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    })),
  clearAllNotifications: () => set(() => ({ notifications: [] })),
  toggleDND: () => set((state) => ({ doNotDisturb: !state.doNotDisturb })),
});
