# My CV

`anjum-kalwar-cv.html` is the source of my CV. To update it:

1. Edit the text in `anjum-kalwar-cv.html` (open it in VS Code).
2. Turn it into a PDF. From the `portfolio` folder, run this in PowerShell:

```powershell
& "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless=new --no-pdf-header-footer --print-to-pdf="$PWD\public\Anjum-Kalwar-CV.pdf" "file:///$PWD/cv/anjum-kalwar-cv.html"
```

3. Open `public/Anjum-Kalwar-CV.pdf` and check it is still **one page**.
4. `git add .`, `git commit -m "Update CV"`, `git push`. The website's **Download CV** button then serves the new version.
