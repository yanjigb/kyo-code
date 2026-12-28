import { useTheme } from "../../providers/theme";
import { EmptyBorder } from "../border";

interface Props {
  message: string;
}

export const UserMessage = (props: Props) => {
  const { message } = props;
  const { colors } = useTheme()

  return (
    <box
      width="100%"
      alignItems="center"
    >
      <box
        border={["left"]}
        borderColor={colors.primary}
        width="100%"
        customBorderChars={{
          ...EmptyBorder,
          vertical: "┃",
          bottomLeft: "╹",
        }}
      >
        <box
          justifyContent="center"
          paddingX={2}
          paddingY={1}
          backgroundColor={colors.surface}
          width="100%"
        >
          <text
          >
            {message}
          </text>
        </box>
      </box>
    </box>
  )
}