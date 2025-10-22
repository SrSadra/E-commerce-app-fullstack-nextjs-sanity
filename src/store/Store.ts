import { create } from 'zustand';
import {persist} from 'zustand/middleware'
import { CartState, useCartSlice } from './CartSlice';
import { AlertState, useAlertSlice } from './AlertSlice';

const usePersistedCart = persist<CartState>(
    (...a) => ({
        ...useCartSlice(...a),
    }),
    { name: "cart-store" }
);

type StoreState = CartState & AlertState;

export const useBoundStore = create<StoreState>()((...a) => ({
    ...usePersistedCart(...a), // persisted cart
    ...useAlertSlice(...a), // non-persisted alert
}));