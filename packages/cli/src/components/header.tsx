import { TextAttributes } from "@opentui/core"

export const Header = () => {
  return (
    <box justifyContent="center" alignItems="center" gap={1}>
      <box flexDirection="row" rowGap={1} justifyContent="center" gap={3} alignItems="center">
        <ascii-font font="tiny" text="Kyo" color="yellow" />
        <ascii-font font="tiny" text="Code" />
      </box>

      <box flexDirection="row" gap={1}>
        <text attributes={TextAttributes.DIM}>
          Powered by
        </text>

        <text>
          <a href="https://ngtrgiabao.com">ngtrgiabao.com</a>
        </text>
      </box>
    </box>
  )
}
