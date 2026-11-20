import { ReactRenderer } from "@tiptap/react";
import type { SuggestionKeyDownProps, SuggestionProps } from "@tiptap/suggestion";
import { computePosition, flip, offset, shift } from "@floating-ui/dom";
import type { ComponentType, Ref } from "react";

export type SuggestionListHandle = { onKeyDown: (props: SuggestionKeyDownProps) => boolean };

/**
 * A @tiptap/suggestion `render()` that mounts a React list next to the caret,
 * positioned with floating-ui (flips above the caret near the bottom of the
 * screen, stays inside the viewport). Shared by the slash menu and @mentions.
 */
export function suggestionPopup<I>(
  List: ComponentType<{ items: I[]; command: (item: I) => void; ref?: Ref<SuggestionListHandle> }>
) {
  return () => {
    let component: ReactRenderer<SuggestionListHandle> | null = null;

    const place = (props: SuggestionProps<I>) => {
      const el = component?.element as HTMLElement | undefined;
      if (!el) return;
      // Size the wrapper to its content (a block div is full-width, which
      // made shift() pin the menu to the screen edge), and measure after
      // React has painted the list.
      Object.assign(el.style, { position: "fixed", top: "0px", left: "0px", width: "max-content", zIndex: "60" });
      requestAnimationFrame(() => {
        const rect = props.clientRect?.();
        if (!rect || !component) return;
        const virtual = { getBoundingClientRect: () => rect };
        void computePosition(virtual, el, {
          placement: document.dir === "rtl" ? "bottom-end" : "bottom-start",
          strategy: "fixed",
          middleware: [offset(6), flip(), shift({ padding: 8 })],
        }).then(({ x, y }) => {
          Object.assign(el.style, { left: `${x}px`, top: `${y}px` });
        });
      });
    };

    const teardown = () => {
      component?.element.remove();
      component?.destroy();
      component = null;
    };

    return {
      onStart: (props: SuggestionProps<I>) => {
        component = new ReactRenderer(List as never, {
          props: { items: props.items, command: (item: I) => props.command(item as never) },
          editor: props.editor,
        });
        document.body.appendChild(component.element);
        place(props);
      },
      onUpdate: (props: SuggestionProps<I>) => {
        component?.updateProps({ items: props.items, command: (item: I) => props.command(item as never) });
        place(props);
      },
      onKeyDown: (props: SuggestionKeyDownProps) => {
        if (props.event.key === "Escape") {
          teardown();
          return true;
        }
        return component?.ref?.onKeyDown(props) ?? false;
      },
      onExit: teardown,
    };
  };
}
