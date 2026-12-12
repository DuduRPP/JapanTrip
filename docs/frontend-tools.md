# Frontend MCP setup

Configure the connections on the host and in the client that will run the worker. Start a fresh session after setup and verify that the tools are callable. Keep credentials and machine-specific paths in user configuration.

## Inspo

Run `npx -y inspo-mcp install --dry-run` to preview supported clients, then run `npx -y inspo-mcp install` and select the intended clients. For a client the installer does not detect, configure a Streamable HTTP server named `inspo` with URL `https://inspomcp.dev/api/mcp`. Query it with the screen type and user task. Use public web references to fill gaps. [Inspo setup](https://github.com/Nutlope/inspo/blob/main/apps/mcp/README.md#install-one-line-per-client)

## Tailwind CSS

Use a documentation MCP such as Context7 for Tailwind CSS. Query `tailwindcss` for the version in the target package and the specific topic, such as theme variables or responsive utilities. Use the official Tailwind docs when the MCP is unavailable. [Context7 setup](https://context7.com/docs/installation) · [Tailwind CSS installation](https://tailwindcss.com/docs/installation)

## shadcn and Magic UI

Configure the shadcn MCP server using the client-specific instructions. For a supported initializer, use `npx shadcn@latest mcp init --client <client>` with the actual client name. For Codex and Antigravity, register a stdio server with command `npx` and arguments `-y shadcn@latest mcp` using the client's MCP configuration. Run registry work in the verified frontend package so the CLI reads its `components.json`. If the MCP started in the worktree root and cannot see that package config, use the shadcn CLI from the package.

For Magic UI-specific discovery, use the [dedicated Magic UI MCP server](https://github.com/magicuidesign/mcp). Register a stdio server with command `npx` and arguments `-y @magicuidesign/mcp@latest`. It can search components and return details and install instructions. Use shadcn to add the selected component from the frontend package. If the dedicated server is unavailable, look up the component through the shadcn MCP registry.

For an approved Magic UI integration, add `"@magicui": "https://magicui.design/r/{name}.json"` to the existing `registries` in that package's `components.json`. This lets shadcn MCP query Magic UI without a second registry server. [shadcn MCP setup](https://ui.shadcn.com/docs/mcp) · [Magic UI registry](https://magicui.design/docs/mcp)

## Paper

Open Paper Desktop and use its **Connect your agent** panel to add Paper to Codex or Antigravity. The stdio server launches the local Paper executable with the `mcp` argument. Ensure the intended project file is accessible from the worker's host. Verify by reading the file and its artboards before writing. If the worker cannot connect or the file is unavailable, request Paper access before starting product code for a new screen or redesign. [Paper MCP setup](https://paper.design/docs/mcp)
