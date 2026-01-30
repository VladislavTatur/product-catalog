import { useEffect, useState } from 'react';

import * as Toast from '@radix-ui/react-toast';
import { X } from 'lucide-react';

type ToastPayload = {
  title?: string;
  description?: string;
  duration?: number;
};

const TOAST_EVENT = 'app:toast';

export const toast = (payload: ToastPayload) => {
  window.dispatchEvent(new CustomEvent<ToastPayload>(TOAST_EVENT, { detail: payload }));
};

export const Toaster = () => {
  const [open, setOpen] = useState(false);
  const [payload, setPayload] = useState<ToastPayload>({});

  useEffect(() => {
    const handler = (event: Event) => {
      const ce = event as CustomEvent<ToastPayload>;
      setPayload(ce.detail ?? {});
      setOpen(false);
      requestAnimationFrame(() => setOpen(true));
    };

    window.addEventListener(TOAST_EVENT, handler);
    return () => window.removeEventListener(TOAST_EVENT, handler);
  }, []);

  return (
    <Toast.Provider swipeDirection="right" duration={payload.duration ?? 3000}>
      <Toast.Root
        open={open}
        onOpenChange={setOpen}
        className="sm:w-[360px] rounded-lg border border-zinc-200 bg-white p-4 shadow-lg dark:border-zinc-700 dark:bg-zinc-900"
      >
        {payload.title ? (
          <Toast.Title className="mb-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            {payload.title}
          </Toast.Title>
        ) : null}
        {payload.description ? (
          <Toast.Description className="text-sm text-zinc-600 dark:text-zinc-300">
            {payload.description}
          </Toast.Description>
        ) : null}

        <Toast.Close
          className="absolute right-2 top-2 inline-flex h-8 w-8 items-center justify-center rounded-md text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
          aria-label="Close"
        >
          <X size={16} />
        </Toast.Close>
      </Toast.Root>
      <Toast.Viewport className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 outline-none" />
    </Toast.Provider>
  );
};
