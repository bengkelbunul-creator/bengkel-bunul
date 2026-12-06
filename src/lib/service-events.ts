const SELECT_SERVICE_CATEGORY_EVENT = "select-service-category";

interface SelectServiceCategoryDetail {
  category: string;
}

/**
 * Dispatches a typed cross-section event when a user picks a service category
 * from the catalog to pre-fill the reservation form.
 */
export function dispatchServiceCategorySelect(category: string): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<SelectServiceCategoryDetail>(
      SELECT_SERVICE_CATEGORY_EVENT,
      {
        detail: { category },
      }
    )
  );
}

/**
 * Subscribes to service category selection events and returns an unsubscribe callback.
 */
export function subscribeServiceCategorySelect(
  handler: (category: string) => void
): () => void {
  const listener = (event: Event) => {
    const customEvent = event as CustomEvent<SelectServiceCategoryDetail>;
    if (customEvent.detail?.category) {
      handler(customEvent.detail.category);
    }
  };

  window.addEventListener(SELECT_SERVICE_CATEGORY_EVENT, listener);
  return () =>
    window.removeEventListener(SELECT_SERVICE_CATEGORY_EVENT, listener);
}
