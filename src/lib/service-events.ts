const SELECT_SERVICE_CATEGORY_EVENT = "select-service-category";
const SELECT_SERVICE_ITEM_EVENT = "select-service-item";

interface SelectServiceCategoryDetail {
  category: string;
}

interface SelectServiceItemDetail {
  serviceId: string;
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

/**
 * Dispatches a typed cross-section event when a user selects a specific service
 * item (e.g. from footer links) to activate/open it in the catalog without
 * jumping to the reservation form.
 */
export function dispatchServiceItemSelect(serviceId: string): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<SelectServiceItemDetail>(SELECT_SERVICE_ITEM_EVENT, {
      detail: { serviceId },
    })
  );
}

/**
 * Subscribes to service item selection events and returns an unsubscribe callback.
 */
export function subscribeServiceItemSelect(
  handler: (serviceId: string) => void
): () => void {
  const listener = (event: Event) => {
    const customEvent = event as CustomEvent<SelectServiceItemDetail>;
    if (customEvent.detail?.serviceId) {
      handler(customEvent.detail.serviceId);
    }
  };

  window.addEventListener(SELECT_SERVICE_ITEM_EVENT, listener);
  return () => window.removeEventListener(SELECT_SERVICE_ITEM_EVENT, listener);
}
