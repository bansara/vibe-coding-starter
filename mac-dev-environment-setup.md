# Mac Dev Environment Setup Guide
### Vibe Coding Cohort — Getting Your Machine Ready

Welcome! This guide will walk you through setting up everything you need to write and run JavaScript code on your new MacBook Pro. Take it slow, follow each step in order, and don't skip anything — each step builds on the last.

---

## Before You Start

A few things to know:

- **The Terminal** is an app on your Mac that lets you type commands directly to your computer. We'll be using it a lot. You can find it by pressing `Cmd + Space` and typing "Terminal", then hitting Enter.
- When this guide shows a line starting with `$`, that means you should type what follows into Terminal and press **Enter**. Don't type the `$` itself — it just means "this is a command."
- If Terminal asks for your **password**, type it in (you won't see the letters appear — that's normal) and press Enter.

---

## Step 1 — Install Xcode Command Line Tools

Xcode Command Line Tools give your Mac the basic building blocks that almost all developer tools depend on, including Git.

1. Open **Terminal**
2. Type the following and press Enter:

```
$ xcode-select --install
```

3. A pop-up window will appear. Click **Install** (not "Get Xcode").
4. Wait for the download and installation to finish — this can take 5–15 minutes.
5. When it's done, verify it worked by typing:

```
$ xcode-select -p
```

You should see a file path like `/Library/Developer/CommandLineTools`. That means it's installed correctly.

---

## Step 2 — Install Homebrew

Homebrew is a "package manager" — think of it as an App Store for developer tools that you install from the Terminal. We'll use it to install Node.js.

1. In Terminal, paste this entire line and press Enter:

```
$ /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

2. It will ask for your Mac password — type it and press Enter.
3. Follow any prompts on screen. It may take a few minutes.
4. **Important — Apple Silicon Macs only (M1/M2/M3/M4 chips):** After Homebrew finishes, it will print a message that says something like "Next steps." It will tell you to run two commands starting with `echo` and `eval`. **Copy and run both of those commands** — they make Homebrew accessible from your Terminal.

5. Verify Homebrew is working:

```
$ brew --version
```

You should see something like `Homebrew 4.x.x`.

---

## Step 3 — Install Node.js

Node.js lets your Mac run JavaScript code. We'll install it using a tool called **nvm** (Node Version Manager), which makes it easy to manage different versions of Node.

**3a. Install nvm:**

```
$ curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
```

After it finishes, **close your Terminal window completely and reopen it.** This is important — it reloads the settings that nvm just installed.

**3b. Verify nvm installed:**

```
$ nvm --version
```

You should see a version number like `0.39.7`.

**3c. Install Node.js:**

```
$ nvm install --lts
```

This installs the latest stable (LTS) version of Node. Wait for it to finish.

**3d. Verify Node and npm are installed:**

```
$ node --version
```
```
$ npm --version
```

Both should print version numbers (e.g., `v20.x.x` and `10.x.x`). If you see them, you're good to go!

---

## Step 4 — Verify Git is Installed

Git was installed as part of Xcode Command Line Tools in Step 1. Let's confirm it's working.

```
$ git --version
```

You should see something like `git version 2.x.x`. 

---

## Step 5 — Set Up Git With Your Name and Email

Git needs to know who you are so it can label your work correctly. Run these two commands, replacing the example text with your own name and email:

```
$ git config --global user.name "Your Name"
```

```
$ git config --global user.email "your@email.com"
```

Use the same email you'll use for your GitHub account (next step).

---

## Step 6 — Create a GitHub Account

GitHub is where we store and share code. If you don't have an account yet:

1. Go to [github.com](https://github.com)
2. Click **Sign up**
3. Follow the steps to create your account
4. Use the same email address you used in Step 5

---

## Step 7 — Connect Your Mac to GitHub (SSH Key)

An SSH key is like a secret handshake between your Mac and GitHub — it lets you push and pull code without typing your password every time.

**7a. Generate an SSH key:**

Run this command, replacing the email with your GitHub email:

```
$ ssh-keygen -t ed25519 -C "your@email.com"
```

- When it asks **"Enter a file in which to save the key"** — just press Enter to accept the default.
- When it asks for a **passphrase** — you can press Enter twice to skip it (or set one if you prefer).

**7b. Copy your SSH key:**

```
$ pbcopy < ~/.ssh/id_ed25519.pub
```

This copies your key to your clipboard. Nothing will appear — that's fine.

**7c. Add the key to GitHub:**

1. Go to [github.com/settings/keys](https://github.com/settings/keys)
2. Click **New SSH key**
3. Give it a title like "My MacBook"
4. In the **Key** field, paste what you copied (Cmd + V)
5. Click **Add SSH key**

**7d. Test the connection:**

```
$ ssh -T git@github.com
```

Type `yes` if it asks you to confirm. You should see:

```
Hi [your-username]! You've successfully authenticated...
```

---

## Step 8 — Fork a Repository on GitHub

"Forking" creates your own copy of someone else's code repository on GitHub, so you can make changes without affecting the original.

1. Go to the GitHub repository your instructor shared with you
2. In the top-right corner of the page, click the **Fork** button
3. On the next screen, click **Create fork**

You now have your own copy of the repo under your GitHub account!

---

## Step 9 — Clone the Repository to Your Mac

"Cloning" downloads the code from GitHub to your computer so you can work on it.

1. Go to **your forked copy** of the repository (it will say `your-username/repo-name` at the top)
2. Click the green **Code** button
3. Click the **SSH** tab (not HTTPS)
4. Click the copy icon to copy the link — it will look like `git@github.com:your-username/repo-name.git`

5. In Terminal, navigate to where you want to store your projects. Your Desktop is a good place to start:

```
$ cd ~/Desktop
```

6. Clone the repo by typing `git clone` followed by the link you copied:

```
$ git clone git@github.com:your-username/repo-name.git
```

7. Move into the project folder that was just created:

```
$ cd repo-name
```

---

## Step 10 — Install Project Dependencies

Most JavaScript projects use external packages listed in a file called `package.json`. Install them with:

```
$ npm install
```

Wait for it to finish. You'll see a `node_modules` folder appear in the project.

---

## Step 11 — Run the Code

How you run the project depends on what's in the `package.json` file. Your instructor will tell you the exact command, but the most common ones are:

```
$ npm start
```

or

```
$ npm run dev
```

If it works, you'll usually see a message in the Terminal, and possibly a website open in your browser. 

---

## Keeping Your Code Up to Date

If your instructor pushes updates to the original repo and you want to pull them into your fork, here's how to do it. First, add the original repo as a source (you only do this once):

```
$ git remote add upstream git@github.com:instructor-username/repo-name.git
```

Then, whenever you want to pull the latest changes:

```
$ git fetch upstream
$ git merge upstream/main
```

---

## Quick Reference — Commands You'll Use Every Day

| What you want to do | Command |
|---|---|
| See what files changed | `git status` |
| Save your changes | `git add .` then `git commit -m "your message"` |
| Push changes to GitHub | `git push` |
| Pull latest changes | `git pull` |
| Install packages | `npm install` |
| Run the project | `npm start` or `npm run dev` |

---

## Troubleshooting

**"command not found" after installing something**  
Close Terminal completely and reopen it, then try the command again.

**nvm not found after restarting Terminal**  
Run `source ~/.zshrc` and try again.

**Permission denied when connecting to GitHub**  
Make sure you added your SSH key to GitHub (Step 7) and used the SSH clone link, not HTTPS.

**npm install fails with errors**  
Make sure you're inside the project folder (`cd repo-name`) before running `npm install`.

---

*If you get stuck, take a screenshot of your Terminal and share it in the cohort chat — we're all here to help!*
