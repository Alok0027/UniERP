// Additional Service Worker type declarations
// This file ensures all service worker APIs are properly typed

/// <reference lib="webworker" />

// Re-export to ensure types are available
export {};

// Global augmentation for service worker types
declare global {
  // Ensure all service worker events are properly typed
  interface ServiceWorkerGlobalScopeEventMap {
    'install': ExtendableEvent;
    'activate': ExtendableEvent;
    'fetch': FetchEvent;
    'sync': SyncEvent;
    'push': PushEvent;
    'notificationclick': NotificationEvent;
    'message': ExtendableMessageEvent;
  }
  
  interface ServiceWorkerGlobalScope extends WorkerGlobalScope {
    addEventListener<K extends keyof ServiceWorkerGlobalScopeEventMap>(
      type: K,
      listener: (this: ServiceWorkerGlobalScope, ev: ServiceWorkerGlobalScopeEventMap[K]) => any,
      options?: boolean | AddEventListenerOptions
    ): void;
    addEventListener(
      type: string,
      listener: EventListenerOrEventListenerObject,
      options?: boolean | AddEventListenerOptions
    ): void;
  }
}
