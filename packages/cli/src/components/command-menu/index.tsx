import type { RefObject } from "react";
import { TextAttributes, type ScrollBoxRenderable } from "@opentui/core";
import { getFilteredComands } from "./filter-commands";
import { COMMANDS } from "./commands";
import { useTheme } from "../../providers/theme";

const MAX_VISIBLE_ITEMS = 8;
const COMMAND_COL_WIDTH = Math.max(
  ...COMMANDS.map(
    (cmd) => cmd.name.length
  )
) + 4;

interface Props {
  query: string;
  selectedIndex: number;
  scrollRef: RefObject<ScrollBoxRenderable | null>;
  onSelect: (index: number) => void;
  onExecute: (index: number) => void;
}

export const CommandMenu = (props: Props) => {
  const {
    query,
    selectedIndex,
    scrollRef,
    onExecute,
    onSelect
  } = props;

  const filtered = getFilteredComands(query);
  const visibleHeight = Math.min(
    filtered.length,
    MAX_VISIBLE_ITEMS
  );
  const {colors} = useTheme()

  if (filtered.length === 0) {
    return (
      <box paddingX={1}>
        <text attributes={TextAttributes.DIM}>
          No matching commands
        </text>
      </box>
    )
  }

  return (
    <scrollbox ref={scrollRef} height={visibleHeight}>
      {
        filtered.map(
          (cmd, idx) => {
            const isSelected = idx === selectedIndex;

            return (
              <box
                key={cmd.value}
                flexDirection="row"
                paddingX={1}
                height={1}
                overflow="hidden"
                backgroundColor={isSelected ? colors.selection : undefined}
                onMouseMove={() => onSelect(idx)}
                onMouseDown={() => onExecute(idx)}
              >
                <box width={COMMAND_COL_WIDTH} flexShrink={0}>
                  <text
                    selectable={false}
                    fg={
                      isSelected ? "black" : "white"
                    }
                  >
                    /{cmd.name}
                  </text>
                </box>

                <box flexGrow={1} flexShrink={1} overflow="hidden">
                  <text
                    selectable={false}
                    fg={
                      isSelected ? "black" : "gray"
                    }
                  >
                    {cmd.description}
                  </text>
                </box>
              </box>
            )
          }
        )
      }
    </scrollbox>
  )
}
