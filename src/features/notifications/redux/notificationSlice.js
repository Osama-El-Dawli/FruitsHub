import { createSlice } from '@reduxjs/toolkit';

const INITIAL_NOTIFICATIONS = [
  {
    id: '1',
    type: 'order',
    title: 'تم تأكيد طلبك',
    body: 'طلبك رقم #1024 قيد التجهيز وسيصلك قريباً.',
    time: 'منذ 5 دقائق',
    read: false,
  },
  {
    id: '2',
    type: 'offer',
    title: 'خصم 20% على الفواكه الموسمية',
    body: 'استخدم الكود FRESH20 واستمتع بالخصم على طلبك القادم.',
    time: 'منذ ساعتين',
    read: false,
  },
  {
    id: '3',
    type: 'delivery',
    title: 'طلبك في الطريق',
    body: 'المندوب في طريقه إليك الآن.',
    time: 'أمس',
    read: true,
  },
  {
    id: '4',
    type: 'general',
    title: 'مرحباً بك في FruitsHub',
    body: 'اكتشف أفضل الفواكه الطازجة بأسعار مميزة.',
    time: 'منذ 3 أيام',
    read: true,
  },
];

const notificationSlice = createSlice({
  name: 'notifications',
  initialState: {
    items: INITIAL_NOTIFICATIONS,
  },
  reducers: {
    markAsRead: (state, action) => {
      const item = state.items.find(i => i.id === action.payload);
      if (item) item.read = true;
    },

    markAllAsRead: state => {
      state.items.forEach(i => {
        i.read = true;
      });
    },

    removeNotification: (state, action) => {
      state.items = state.items.filter(i => i.id !== action.payload);
    },

    clearAllNotifications: state => {
      state.items = [];
    },
  },
});

export const {
  markAsRead,
  markAllAsRead,
  removeNotification,
  clearAllNotifications,
} = notificationSlice.actions;

export default notificationSlice.reducer;
