
---
layout: garden-entry
title: "Setting up a Project"
description: "Lessons from setting up a computational project, through the eyes of an experimental biologist."
category: learning
growth: seedling
planted: 2026-12-07
last_tended: 2026-12-07
tags: [Git, GitHub, Python, Reproducibility]
---

Just as a good scientist keeps a detailed account of their experiments, so does a good coder. It’s vital to establish organized and reproducible code for accountability. So here are the steps and things learned during this set up.

## 01/ Setting up a GitHub repository

GitHub is the home for computational projects and where we can document our project/progress and share with others. We mainly write a name and description, choose whether we want it to be public or private, set up the README and gitignore files.

**Learning note: Git versus GitHub**

Git is a version control system that records changes to our project.

GitHub is the online platform that stores the changes and shares content with others.

## 02/ Setting up local development tools

Just as you want to put your pipette and tips ready to go for an experiment in the lab, you also want to make sure that you have the tools you need to work on a project.

Some absolute basics are Git and VS Code which you can think of as the lab bench where everything gets done. An important step here is to configure (associate) our name and email in order to make the commits to our project, kinda like a lab notebook.

## 03/ Clone your repository to your computer

Our computers are where we execute our code. GitHub is where we host our committed work once we push our work to it.

## 04/ Make folders for the project to organize

It’s impossible to guess all the folders needed during a project but there are certain truths. Most likely you will be working with some data so it's better to have your data folder where you save your datasets ready to go. Other suggestions can be notebooks, results, figures, tests.

## 05/ Creating a virtual environment

A virtual environment isolates a project’s dependencies. Let’s imagine that you are working on a project for 2 years and a new Python version is released. If you update Python, you might actually break the code. That’s why we like to make a separate environment to avoid such problems. It also helps with reproducibility for the same reasons.

Creating a virtual environment could involve initializing (forming) a project, pinning (identifying) the version of Python (for example) we want to use, and actually creating the environment.

## 06/ Install libraries

Now that we have an environment, we want to equip the environment with libraries (tools) that can help with the analysis.

Some common libraries that are used in Python include NumPy for numerical computations, pandas for data manipulation, Matplotlib for data visualization, and much more. There are so many libraries out there you would be surprised. Just search cowsay :)

## 07/ Configure interactive workspaces

This is where you will code away and run the code. A popular tool is Jupyter Notebooks. Then you would pick the kernel that uses the Python interpreter in the virtual environment to make sure everything is connected.

## 08/ README.md

This is a document you can use to really outline your experiment clearly to your GitHub page visitors. It’s also a good exercise to see if you really understand what it is that you are studying. My dad always told me that knowing what you are studying and understanding your datasets is the most important part of working on a project.

## 09/ Record and save

It’s important to store your files in GitHub so that they are safely stored. It really is up to you to save the work that you do so keep that as a checklist item when signing off for the day.

Save the file, stage (`git add`), commit (`git commit`), and push (`git push`).
