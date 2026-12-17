#!/bin/sh
# Builds the app and Storybook and publishes them to the gh-pages branch, which GitHub Pages serves.
set -e
BASE_PATH=/teamconnect/ pnpm build
pnpm build-storybook --output-dir dist/storybook --quiet
# GitHub Pages has no SPA fallback: serving index.html as 404.html lets deep links like /teams/t1 load the app
cp dist/index.html dist/404.html
touch dist/.nojekyll
cd dist
git init -q -b gh-pages
git add -A
git commit -q -m "deploy: $(git -C .. rev-parse --short HEAD)"
git push -q -f "$(git -C .. remote get-url origin)" gh-pages
rm -rf .git
echo "Deployed to https://mdubova13.github.io/teamconnect/"
