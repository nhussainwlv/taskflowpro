# Quick Start Guide - VS Code

## Opening the Project in VS Code

1. **Open VS Code**
2. **File → Open Folder** (or `Cmd+O` on Mac, `Ctrl+O` on Windows/Linux)
3. **Navigate to** the project folder:
   ```
   /Users/adrian/Documents/Project & Professionalism/PWA TaskFlow Pro
   ```
4. **Click "Open"**

## Installing Dependencies

First time setup - open the integrated terminal in VS Code:

1. **Terminal → New Terminal** (or `` Ctrl+` `` / `` Cmd+` ``)
2. Run:
   ```bash
   npm install
   ```

This will install all required packages (React, Material-UI, TypeScript, etc.)

## Running the Development Server

### Option 1: Using VS Code Terminal
1. Open terminal (`Ctrl+` ` or `Cmd+` `)
2. Run:
   ```bash
   npm run dev
   ```
3. The app will start at `http://localhost:3000`
4. Open that URL in your browser

### Option 2: Using VS Code Tasks
1. **Terminal → Run Task** (or `Cmd+Shift+P` → "Run Task")
2. Select **"npm: dev"**
3. The dev server will start automatically

### Option 3: Using Debug Panel
1. Go to **Run and Debug** panel (or press `F5`)
2. Select **"Launch Dev Server"** from dropdown
3. Click the green play button

## Viewing the App

Once the dev server is running:
- Open your browser to: **http://localhost:3000**
- The app will automatically reload when you make changes

## Available Commands

In the VS Code terminal, you can run:

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Check for code issues

## VS Code Features

### Debugging
- Press `F5` to start debugging
- Set breakpoints by clicking left of line numbers
- Use **Run and Debug** panel for debugging options

### IntelliSense
- Auto-completion for TypeScript/React
- Hover over code to see types
- `Cmd+Click` (Mac) or `Ctrl+Click` (Windows) to go to definition

### Terminal
- Multiple terminals: **Terminal → New Terminal**
- Split terminal: Click the `+` icon next to terminal tabs

## Troubleshooting

### Port Already in Use
If port 3000 is busy:
- Kill the process using port 3000
- Or change port in `vite.config.ts` (server.port)

### Module Not Found Errors
Run `npm install` again to ensure all dependencies are installed

### TypeScript Errors
- Check that TypeScript is installed: `npm list typescript`
- Restart VS Code if IntelliSense isn't working

### Browser Not Opening
- Manually navigate to `http://localhost:3000`
- Check terminal for the correct URL (Vite shows it when starting)

## Next Steps

1. **Add PWA Icons** - See `ICONS_README.md`
2. **Start Coding** - Edit files in `src/` folder
3. **Test Features** - Try creating tasks, toggling theme, etc.

Happy coding! 🚀

