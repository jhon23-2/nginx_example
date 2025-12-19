#!/bin/bash 

echo "⌛️ Adding all files to stage area"

git add .

echo "📄 All files added, now give them a commit name: "
read name 

git commit -m "$name"

echo "✅ Commits done"