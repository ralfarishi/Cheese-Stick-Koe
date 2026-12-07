import { useSyncExternalStore } from "react";

const subscribeNoop = () => () => undefined;

export const useHydrated = (): boolean => {
	return useSyncExternalStore(
		subscribeNoop,
		() => true,
		() => false
	);
};
