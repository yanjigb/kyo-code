import { useRef, useCallback, useEffect } from "react";
import { TextareaRenderable } from "@opentui/core";
import type { KeyBinding } from "@opentui/core";
import { EmptyBorder } from "./border";
import { StatusBar } from "./status-bar";
import { CommandMenu } from "./command-menu";
import { useRenderer } from "@opentui/react";
import type { Command } from "./command-menu/types";
import { useCommandMenu } from "./command-menu/use-command-menu";

interface Props {
  onSubmit: (text: string) => void;
  disabled?: boolean;
}

export const TEXTAREA_KEY_BINDINGS: KeyBinding[] = [
  { name: "return", action: "submit" },
  { name: "enter", action: "submit" },
  { name: "return", action: "newline", shift: true },
  { name: "enter", action: "newline", shift: true },
];

export const InputBar = ({
  onSubmit,
  disabled = false,
}: Props) => {
  const textareaRef = useRef<TextareaRenderable>(null);
  const renderer = useRenderer();

  const {
    showCommandMenu,
    commandQuery,
    selectedIndex,
    scrollRef,
    handleContentChange,
    resolveCommand,
    setSelectedIndex,
  } = useCommandMenu();

  const handleCommand = useCallback(
    (command: Command | undefined) => {
      const textarea = textareaRef.current;

      if (!textarea || !command) return;

      textarea.setText("");

      if (command.action) {
        command.action({
          exit: () => renderer.destroy(),
        });
      } else {
        textarea.insertText(`${command.value} `);
      }
    },
    [renderer],
  );

  const handleSubmit = useCallback(() => {
    if (disabled) return;

    const textarea = textareaRef.current;
    if (!textarea) return;

    if (showCommandMenu) {
      handleCommand(resolveCommand(selectedIndex));
      return;
    }

    const text = textarea.plainText.trim();

    if (!text) return;

    onSubmit(text);
    textarea.setText("");
  }, [
    disabled,
    showCommandMenu,
    selectedIndex,
    resolveCommand,
    handleCommand,
    onSubmit,
  ]);

  const handleTextAreaContentChange = useCallback(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    handleContentChange(textarea.plainText);
  }, [handleContentChange]);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    textarea.onSubmit = handleSubmit;

    return () => {
      textarea.onSubmit = undefined;
    };
  }, [handleSubmit]);

  const handleCommandExecute = useCallback(() => {
    handleCommand(resolveCommand(selectedIndex));
  }, [handleCommand, resolveCommand, selectedIndex]);

  return (
    <box width="100%" alignItems="center">
      <box
        border={["left"]}
        borderColor="cyan"
        customBorderChars={{
          ...EmptyBorder,
          vertical: "┃",
          bottomLeft: "╹",
        }}
        width="100%"
      >
        <box
          position="relative"
          justifyContent="center"
          paddingX={2}
          paddingY={1}
          backgroundColor="#1A1A24"
          width="100%"
          gap={1}
        >
          {showCommandMenu && (
            <box
              position="absolute"
              bottom="100%"
              left={0}
              width="100%"
              backgroundColor="#1A1A24"
              zIndex={10}
            >
              <CommandMenu
                query={commandQuery}
                selectedIndex={selectedIndex}
                scrollRef={scrollRef}
                onSelect={setSelectedIndex}
                onExecute={handleCommandExecute}
              />
            </box>
          )}

          <textarea
            focused={!disabled}
            placeholder={`Ask anything... "Fix a bug in the database"`}
            keyBindings={TEXTAREA_KEY_BINDINGS}
            onContentChange={handleTextAreaContentChange}
            ref={textareaRef}
          />

          <StatusBar />
        </box>
      </box>
    </box>
  );
};
