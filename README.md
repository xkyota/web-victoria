# Web Victoria

Name: Maksym Durikhin

Group: PX24

Vietne: https://xkyota.github.io/web-victoria/

This is planned site address. Site is not published by this local update.

## Files

- `index.html` - start page with links to my works.
- `style.css` - styles for start page and simple business card.
- `vizitkarte/` - simple business card, N1 page.
- `my-digital-business-card/` - profile with tasks N2-N8. It is `profils/` from task, but I keep old folder name for photo paths.
- `todo/` - interactive task list, N11.
- `melnraksti/` - local drafts, ignored by Git.

Open `index.html` in browser to start. No build command or extra library is needed.

Photos keep old paths: `my-digital-business-card/maksym.jpg` and `my-digital-business-card/split/splitimage.im-1.png` to `splitimage.im-9.png`.

## N9 comments

1. Git version at local check: `git version 2.54.0 (Apple Git-157)`. I use Terminal with zsh on macOS.
2. GitHub username is `xkyota`. Email privacy setting is not checked here.
3. Untracked files are new files which Git does not track yet. `git add` puts them in staging. Local author settings can be set with commands below, use your own GitHub noreply email.
4. `.gitignore` ignores `Thumbs.db`, `desktop.ini`, `melnraksti/` and `.DS_Store`. Draft file is `melnraksti/notes.txt`. Ignoring does not remove files already tracked before.
5. Staging is list of changes for next commit. `add` selects changes, `commit` saves snapshot. Separate steps help choose what to save together.
6. `git diff` shows old lines with minus and new lines with plus. `git restore path` returns unstaged file to version in index, usually last commit. It does not remove old commits. There were 8 local commits before this update.
7. `origin` is `https://github.com/xkyota/web-victoria.git`. No commit or push was made in this update. GitHub commit count must be checked after push; local remote refs can be old.

Author settings, only if needed:

```sh
git config --local user.name "Maksym Durikhin"
git config --local user.email "YOUR_GITHUB_NOREPLY_EMAIL"
```

Use your real noreply address from GitHub Settings -> Emails instead of example text.

## N10 comments

1. Before this work local history had 8 commits. Current GitHub count is not checked by this local update. Use `git log --oneline` and compare with repository after push.
2. Start file is named `index.html` because web server looks for this file when URL ends with folder name. Links are relative, so repository name can be in URL.
3. Planned address is https://xkyota.github.io/web-victoria/. Pages is not enabled here. Waiting time is not measured; write real time after first deploy.
4. Old Task list link pointed to `my-digital-business-card/todo/`, but todo is in root. It now links from start page and profile with correct paths. Back link from todo now has real start page. Check Network tab for 404 after publish.
5. Real phone test is not done here. At 390px CSS should give navigation 2 by 2. Open page on phone, rotate it and compare with DevTools before saying it is checked.
6. Clickable `Vietne` link is above. It is target address, not proof of deployment.
7. Start footer says `Atjaunināts 27.11.2026`. After push GitHub builds and deploys Pages, then browser can show new version. Time for updated date is not measured locally.

## Local checks still to do in browser

- Check profile at 320, 390, 768 and 1280px: no horizontal scroll.
- Check gallery at 1280, 600 and 390px. CSS calculations in comments are expected sizes, not measured results.
- Check viewport with and without meta tag in mobile emulation, then keep meta tag.
- Try bigger browser default font and compare rem with px, then return normal setting.
- Check computed colors and box sizes in DevTools.
- Add, finish and delete tasks. Press Enter and try spaces only.

## After push

Repository Settings -> Pages -> Deploy from a branch -> main -> / (root) -> Save.

Wait for successful Pages deploy in Actions, then open site and check links, CSS and images. Write real waiting time and phone results in N10 comments after this test.
