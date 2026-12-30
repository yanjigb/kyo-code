import contractJson from "../prisma/contract.json" with { type: "json" };

type EnumDef = {
  codecId: string;
  members: { name: string; value: string }[];
};

const contract = contractJson as {
  domain?: {
    namespaces?: {
      public?: {
        enum?: Record<string, EnumDef>;
      };
    };
  };
};

const enumDefs = contract.domain?.namespaces?.public?.enum ?? {};

const makeEnum = (name: string) => {
  const def = enumDefs[name];
  if (!def) return {};
  return Object.fromEntries(def.members.map((m) => [m.name, m.value]));
};

export const Role = makeEnum("Role") as { BUILD: "BUILD"; PLAN: "PLAN" };
export const Mode = makeEnum("Mode") as { BUILD: "BUILD"; PLAN: "PLAN" };
export const MessageStatus = makeEnum("MessageStatus") as { COMPLETE: "COMPLETE"; INTERRUPTED: "INTERRUPTED" };
