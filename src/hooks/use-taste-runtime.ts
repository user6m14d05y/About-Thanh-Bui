import { useEffect, useRef } from "react";
import type { Theme } from "./use-theme";
import type { Locale } from "@/i18n/types";

type FxModule = {
  config?: { maxLive?: number; maxDpr?: number; adaptive?: boolean };
  mountAll: (root?: ParentNode) => Promise<unknown>;
};

type UiController = {
  destroy?: () => void;
} | null;

type UiElement = HTMLElement & {
  __ui?: UiController;
};

type UiModule = {
  grounds: (root: ParentNode, fx: FxModule) => Promise<void>;
  startAll: (root?: ParentNode) => Promise<UiController[]>;
};

const importPublicModule = <T>(url: string): Promise<T> =>
  new Function("u", "return import(u)")(url) as Promise<T>;

function hasUnmountedTasteNode(node: Node): boolean {
  if (!(node instanceof HTMLElement)) return false;
  if (node.matches("[data-fx]:not([data-fx-mounted])")) return true;
  if (node.matches("[data-ui]") && !(node as UiElement).__ui) return true;
  if (node.querySelector("[data-fx]:not([data-fx-mounted])")) return true;
  const uiNodes = node.querySelectorAll<UiElement>("[data-ui]");
  for (const el of uiNodes) {
    if (!el.__ui) return true;
  }
  return false;
}

/**
 * Connects React's lifecycle (theme, locale, and dynamic filter mounts) to tasteskill's
 * WebGL shader baker (fx.js) and interactive product UI fragment runtime (ui.js).
 */
export function useTasteRuntime(theme: Theme, locale: Locale) {
  const modsRef = useRef<{ fx: FxModule; ui: UiModule } | null>(null);
  const controllersRef = useRef<Set<NonNullable<UiController>>>(new Set());

  useEffect(() => {
    let cancelled = false;
    let rafId = 0;

    async function sync(regroundAll: boolean) {
      try {
        if (!modsRef.current) {
          const [fxMod, uiMod] = await Promise.all([
            importPublicModule<{ default: FxModule }>("/taste/effects/fx.js"),
            importPublicModule<{ default: UiModule }>("/taste/ui/ui.js"),
          ]);
          modsRef.current = { fx: fxMod.default, ui: uiMod.default };
        }
        if (cancelled) return;
        const { fx, ui } = modsRef.current;
        if (regroundAll) {
          await ui.grounds(document, fx);
        } else if (document.querySelector("[data-fx]:not([data-fx-mounted])")) {
          await ui.grounds(document, fx);
        }
        if (cancelled) return;
        const started = await ui.startAll(document);
        for (const ctl of started) {
          if (ctl) controllersRef.current.add(ctl);
        }
      } catch (err) {
        console.warn("taste-runtime:", err);
      }
    }

    void sync(true);

    const observer = new MutationObserver((records) => {
      let needsSync = false;
      for (const rec of records) {
        for (const added of rec.addedNodes) {
          if (hasUnmountedTasteNode(added)) {
            needsSync = true;
            break;
          }
        }
        if (needsSync) break;
      }
      if (needsSync && !rafId) {
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          if (!cancelled) void sync(false);
        });
      }
    });

    observer.observe(document.body, { childList: true, subtree: true });

    const controllers = controllersRef.current;

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      for (const ctl of controllers) {
        try {
          ctl.destroy?.();
        } catch {
          // ignore cleanup errors
        }
      }
      controllers.clear();
      document.querySelectorAll<UiElement>("[data-ui]").forEach((el) => {
        el.__ui = null;
      });
    };
  }, [theme, locale]);
}
