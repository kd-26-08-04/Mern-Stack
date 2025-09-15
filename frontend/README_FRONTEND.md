Frontend setup:
1. cd frontend
2. npm install
3. npx tailwindcss -i ./src/index.css -o ./src/tailwind.output.css --watch   (or configure postcss with CRA)
4. npm start

Notes:
- This starter uses plain CRA structure. Adjust build tools per your preference (Vite recommended).
- API proxy: configure package.json "proxy": "http://localhost:5000" to forward API requests during dev.
