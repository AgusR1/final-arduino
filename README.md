
### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).
To learn React, check out the [React documentation](https://reactjs.org/).

## Using shadcn/ui

This repository includes a manual configuration so you can use the shadcn CLI even though Create React App is not auto-detected by `npx shadcn@latest init`.

Steps:

1. Install dependencies

   - If you haven't already installed packages, run:
     - `npm install`

2. Add components using the CLI

   - Example:
     - `npx shadcn@latest add button`

   The CLI is configured to place components in `src/components` and use the utility helper at `src/lib/utils.ts`.

Tailwind is already set up. You can start the development server with `npm start` and use Tailwind classes in your components.
