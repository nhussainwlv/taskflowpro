# Debugging Guide - Nothing Showing in Browser

## Step 1: Check Browser Console

**Most Important**: Open your browser's Developer Tools to see errors:

1. **Chrome/Edge**: Press `F12` or `Cmd+Option+I` (Mac) / `Ctrl+Shift+I` (Windows)
2. **Firefox**: Press `F12` or `Cmd+Option+I` (Mac) / `Ctrl+Shift+I` (Windows)
3. **Safari**: Enable Developer menu first, then `Cmd+Option+I`

Look for **red error messages** in the Console tab. Common issues:

### Common Errors:

#### "Cannot find module" or "Failed to resolve"
- **Fix**: Run `npm install` again
- Make sure you're in the project directory

#### "Uncaught ReferenceError" or "is not defined"
- Usually a missing import or typo
- Check the error message for the file name and line number

#### Blank white page
- Check if there are any errors in console
- Check Network tab to see if files are loading

#### "Failed to fetch" or network errors
- Make sure dev server is running
- Check the URL is exactly `http://localhost:3000/`

## Step 2: Verify Dev Server is Running

In your terminal, you should see:
```
VITE v5.4.21  ready in 256 ms
➜  Local:   http://localhost:3000/
```

If you don't see this:
1. Stop the server (`Ctrl+C`)
2. Run `npm run dev` again
3. Wait for "ready" message

## Step 3: Check Network Tab

1. Open Developer Tools (`F12`)
2. Go to **Network** tab
3. Refresh the page (`F5`)
4. Look for files with **red status codes** (404, 500, etc.)

## Step 4: Quick Fixes

### Clear Browser Cache
- Hard refresh: `Cmd+Shift+R` (Mac) or `Ctrl+Shift+R` (Windows)
- Or clear cache in browser settings

### Try Different Browser
- Sometimes browser extensions cause issues
- Try Chrome, Firefox, or Edge

### Check Port
- Make sure nothing else is using port 3000
- The terminal will show if port is in use

## Step 5: Check Terminal for Errors

Look at your terminal where `npm run dev` is running:
- Are there any **red error messages**?
- Does it say "ready" or "error"?

## Step 6: Verify Files Exist

Make sure these files exist:
- `index.html` in root directory
- `src/main.tsx`
- `src/App.tsx`
- `src/index.css`

## Still Not Working?

**Please share**:
1. What you see in the browser (blank page? error message?)
2. Any errors from the browser console (F12 → Console tab)
3. Any errors from the terminal where `npm run dev` is running
4. Screenshot if possible

This will help identify the exact issue!

