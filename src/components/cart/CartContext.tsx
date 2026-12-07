"use client";

import {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useState,
	type Dispatch,
	type ReactNode,
	type SetStateAction,
} from "react";

export interface CartItem {
	id: string;
	name: string;
	price: number;
	image: string;
	variant?: string;
	quantity: number;
}

export interface CartContextValue {
	cart: CartItem[];
	addToCart: (item: Omit<CartItem, "quantity">) => void;
	removeFromCart: (id: string, variant?: string) => void;
	updateQuantity: (id: string, variant: string | undefined, quantity: number) => void;
	clearCart: () => void;
	totalItems: number;
	totalPrice: number;
	isOpen: boolean;
	setIsOpen: Dispatch<SetStateAction<boolean>>;
}

const STORAGE_KEY = "csk_cart_v1";
const MAX_QUANTITY_PER_ITEM = 99;

const isValidCartItem = (value: unknown): value is CartItem => {
	if (typeof value !== "object" || value === null) return false;
	const candidate = value as Record<string, unknown>;
	return (
		typeof candidate.id === "string" &&
		candidate.id.length > 0 &&
		typeof candidate.name === "string" &&
		candidate.name.length > 0 &&
		typeof candidate.price === "number" &&
		Number.isFinite(candidate.price) &&
		candidate.price >= 0 &&
		typeof candidate.image === "string" &&
		candidate.image.length > 0 &&
		(candidate.variant === undefined || typeof candidate.variant === "string") &&
		typeof candidate.quantity === "number" &&
		Number.isInteger(candidate.quantity) &&
		candidate.quantity >= 1 &&
		candidate.quantity <= MAX_QUANTITY_PER_ITEM
	);
};

const readStoredCart = (): CartItem[] => {
	if (typeof window === "undefined") return [];
	const raw = localStorage.getItem(STORAGE_KEY);
	if (!raw) return [];
	try {
		const parsed: unknown = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed.filter(isValidCartItem) : [];
	} catch {
		localStorage.removeItem(STORAGE_KEY);
		return [];
	}
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

export const useCart = (): CartContextValue => {
	const context = useContext(CartContext);
	if (!context) {
		throw new Error("useCart must be used within CartProvider");
	}
	return context;
};

export const CartProvider = ({ children }: { children: ReactNode }) => {
	const [cart, setCart] = useState<CartItem[]>(readStoredCart);
	const [isOpen, setIsOpen] = useState(false);

	useEffect(() => {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
	}, [cart]);

	const addToCart = useCallback((item: Omit<CartItem, "quantity">) => {
		setCart((prev) => {
			const existing = prev.find((i) => i.id === item.id && i.variant === item.variant);
			if (existing) {
				return prev.map((i) =>
					i.id === item.id && i.variant === item.variant
						? { ...i, quantity: Math.min(i.quantity + 1, MAX_QUANTITY_PER_ITEM) }
						: i
				);
			}
			return [...prev, { ...item, quantity: 1 }];
		});
	}, []);

	const removeFromCart = useCallback((id: string, variant?: string) => {
		setCart((prev) => prev.filter((i) => !(i.id === id && i.variant === variant)));
	}, []);

	const updateQuantity = useCallback(
		(id: string, variant: string | undefined, quantity: number) => {
			if (quantity <= 0) {
				removeFromCart(id, variant);
				return;
			}
			const clamped = Math.min(Math.round(quantity), MAX_QUANTITY_PER_ITEM);
			setCart((prev) =>
				prev.map((i) =>
					i.id === id && i.variant === variant ? { ...i, quantity: clamped } : i
				)
			);
		},
		[removeFromCart]
	);

	const clearCart = useCallback(() => {
		setCart([]);
	}, []);

	const totalItems = useMemo(
		() => cart.reduce((sum, item) => sum + item.quantity, 0),
		[cart]
	);

	const totalPrice = useMemo(
		() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
		[cart]
	);

	const value = useMemo(
		() => ({
			cart,
			addToCart,
			removeFromCart,
			updateQuantity,
			clearCart,
			totalItems,
			totalPrice,
			isOpen,
			setIsOpen,
		}),
		[cart, addToCart, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice, isOpen]
	);

	return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
