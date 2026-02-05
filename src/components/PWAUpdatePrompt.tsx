import { useEffect, useState } from "react";
import { RefreshCw, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PWAUpdatePrompt() {
  const [showUpdatePrompt, setShowUpdatePrompt] = useState(false);
  const [registration, setRegistration] = useState<ServiceWorkerRegistration | null>(null);

  useEffect(() => {
    if (!("serviceWorker" in navigator)) {
      return;
    }

    const handleServiceWorkerUpdate = (reg: ServiceWorkerRegistration) => {
      const newWorker = reg.installing;

      if (newWorker) {
        newWorker.addEventListener("statechange", () => {
          if (newWorker.state === "installed" && navigator.serviceWorker.controller) {
            setRegistration(reg);
            setShowUpdatePrompt(true);
          }
        });
      }
    };

    const handleServiceWorkerMessage = (event: MessageEvent) => {
      if (event.data?.type === "SKIP_WAITING") {
        setShowUpdatePrompt(true);
      }
    };

    navigator.serviceWorker.addEventListener("controllerchange", () => {
      window.location.reload();
    });

    navigator.serviceWorker.addEventListener("message", handleServiceWorkerMessage);

    const checkForUpdates = async () => {
      try {
        const reg = await navigator.serviceWorker.getRegistration();
        if (reg) {
          reg.addEventListener("updatefound", () => {
            handleServiceWorkerUpdate(reg);
          });
        }
      } catch (error) {
        console.error("Error checking for service worker updates:", error);
      }
    };

    checkForUpdates();

    // Check for updates every 30 seconds in production
    const updateInterval = setInterval(checkForUpdates, 30000);

    return () => {
      clearInterval(updateInterval);
      navigator.serviceWorker.removeEventListener("message", handleServiceWorkerMessage);
    };
  }, []);

  const handleUpdateClick = () => {
    if (registration?.waiting) {
      registration.waiting.postMessage({ type: "SKIP_WAITING" });
      setShowUpdatePrompt(false);
    }
  };

  const handleDismiss = () => {
    setShowUpdatePrompt(false);
  };

  if (!showUpdatePrompt) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-blue-900 via-blue-800 to-transparent border-t border-blue-400/30 p-4 shadow-elevated z-50 animate-fade-in-up">
      <div className="max-w-md mx-auto">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-400/10 flex items-center justify-center">
              <RefreshCw className="w-5 h-5 text-blue-400 animate-spin" />
            </div>
            <div>
              <h3 className="font-heading font-semibold text-white">Update Available</h3>
              <p className="text-xs text-blue-200">New version ready</p>
            </div>
          </div>
          <button
            onClick={handleDismiss}
            className="text-blue-300 hover:text-white transition-colors mt-1"
            aria-label="Dismiss"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <p className="text-sm text-blue-100 mb-4">
          A new version of Nirman Setu is available. Reload to get the latest features and improvements.
        </p>
        <div className="flex gap-2">
          <Button
            onClick={handleUpdateClick}
            className="flex-1 bg-blue-500 text-white hover:bg-blue-600 font-semibold"
          >
            Update Now
          </Button>
          <Button
            onClick={handleDismiss}
            variant="outline"
            className="flex-1 border-blue-600 text-blue-200 hover:bg-blue-900"
          >
            Later
          </Button>
        </div>
      </div>
    </div>
  );
}
