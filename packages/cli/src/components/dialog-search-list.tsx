import { InputRenderable, ScrollBoxRenderable, TextAttributes } from "@opentui/core";
import { useCallback, useRef, useState, type ReactNode } from "react";
import { useKeyboardLayer } from "../providers/keyboard-layer";
import { useKeyboard } from "@opentui/react";
import { useTheme } from "../providers/theme";


const MAX_VISIBLE_ITEMS = 6;

interface Props<T> {
  items: T[];
  onSelect: (item: T) => void;
  onHightlight?: (item: T) => void;
  filterFn: (item: T, query: string) => boolean;
  renderItem: (item: T, isSelected: boolean) => ReactNode;
  getKey: (item: T) => string;
  placholder?: string;
  emptyText?: string;
}

export const DialogSearchList = <T,>(props: Props<T>) => {
  const {
    items,
    onSelect,
    onHightlight,
    filterFn,
    renderItem,
    getKey,
    placholder = "Search",
    emptyText = "No results"
  } = props;

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [searchValue, setSearchValue] = useState("");
  const inputRef = useRef<InputRenderable>(null);
  const scrollRef = useRef<ScrollBoxRenderable>(null);
  const {
    isTopLayer
  } = useKeyboardLayer();
  const { colors } = useTheme()

  const handleContentChange = useCallback(
    () => {
      const text = inputRef.current?.value ?? "";
      setSearchValue(text);
      setSelectedIndex(0);

      const scrollbox = scrollRef.current;

      if (scrollbox) {
        scrollbox.scrollTo(0)
      }
    }, []
  );

  const filtered = searchValue ? items.filter(
    (item) => filterFn(item, searchValue)
  ) : items;

  const visibleHeight = Math.min(filtered.length, MAX_VISIBLE_ITEMS)

  const move = (direction: number) => {
    setSelectedIndex((i) => {
      const next = Math.max(
        0,
        Math.min(filtered.length - 1, i + direction)
      );

      const sb = scrollRef.current;

      if (sb) {
        if (next < sb.scrollTop) {
          sb.scrollTo(next);
        } else if (next >= sb.scrollTop + sb.viewport.height) {
          sb.scrollTo(next - sb.viewport.height + 1);
        }
      }

      const item = filtered[next];
      if (item) onHightlight?.(item);

      return next;
    });
  };

  useKeyboard(
    (key) => {
      if (!isTopLayer("dialog")) return;

      switch (key.name) {
        case "enter":
        case "return":
          if (filtered[selectedIndex]) {
            onSelect(filtered[selectedIndex]);
          }
          break;

        case "up":
          move(-1);
          break;

        case "down":
          move(1);
          break;
      }
    }
  );

  return (
    <box
      flexDirection="column"
      gap={1}
    >
      <input
        ref={inputRef}
        placeholder={placholder}
        focused
        onContentChange={handleContentChange}
      />

      {
        filtered.length === 0 ? (
          <text attributes={TextAttributes.DIM}>
            {emptyText}
          </text>
        ) : (
            <scrollbox
              ref={scrollRef}
              height={visibleHeight}
            >
              {
                filtered.map(
                  (item, idx) => {
                    const isSelected = idx === selectedIndex;

                    return (
                      <box
                        key={getKey(item)}
                        flexDirection="row"
                        height={1}
                        overflow="hidden"
                        backgroundColor={isSelected ? colors.selection : undefined}
                        onMouseMove={
                          () => {
                            setSelectedIndex(idx);
                            if(onHightlight) onHightlight(item)
                          }
                        }
                      >
                        {renderItem(item, isSelected)}
                      </box>
                    )
                  }
                )
              }
            </scrollbox>
        )
      }
    </box>
  )
}
