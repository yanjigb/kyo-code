import { ThemeDialogContent } from "../dialogs";
import type { Command } from "./types";

export const COMMANDS: Command[] = [
  {
    name: "new",
    description: "Start, a new conversation",
    value: "/new",
    action: (ctx) => {
      ctx.toast.show({
        message: "Starting new conversation..."
      })
    }
  },
  {
    name: "agents",
    description: "Switch agents",
    value: "/agents",
    action: (ctx) => {
      ctx.dialog.open({
        title: "Select mode",
        children: <text>Agent selection comming soon...</text>
      })
    }
  },
  {
    name: "models",
    description: "Select AI model for generation",
    value: "/models",
    action: (ctx) => {
      ctx.dialog.open({
        title: "Select model",
        children: <text>Model selection comming soon...</text>
      })
    }
  },
  {
    name: "sessions",
    description: "Browse past sessions",
    value: "/sessions",
    action: (ctx) => {
      ctx.toast.show({
        message: "Loading sessions..."
      })
    }
  },
  {
    name: "theme",
    description: "Change theme",
    value: "/login",
    action: (ctx) => {
      ctx.dialog.open({
        title: "Select theme",
        children: <ThemeDialogContent />
      })
    }
  },
  {
    name: "login",
    description: "Sign in your account",
    value: "/login",
    action: (ctx) => {
      ctx.toast.show({
        message: "Opening browser to sign in..."
      })
    }
  },
  {
    name: "logout",
    description: "Sign out your account",
    value: "/logout",
    action: (ctx) => {
      ctx.toast.show({
        variant: "success",
        message: "Signed out"
      })
    }
  },
  {
    name: "upgrade",
    description: "Buy more credits",
    value: "/upgrade",
    action: (ctx) => {
      ctx.toast.show({
        message: "Opening credits checkout..."
      })
    }
  },
  {
    name: "usage",
    description: "Open billing portal in your browser",
    value: "/usage",
    action: (ctx) => {
      ctx.toast.show({
        message: "Opening billing portal..."
      })
    }
  },
  {
    name: "exit",
    description: "Quit the application",
    value: "/exit",
    action: (ctx) => {
      ctx.exit()
    }
  },
];