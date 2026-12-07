# meltemsu.com — Digital Garden Maintenance Guide

Personal website and research portfolio exploring biology through
experimentation and computation.

---

# 1. WEBSITE STRUCTURE

## Files I regularly edit

| File or folder | Purpose |
|---|---|
| index.md | Homepage, introduction and currently exploring |
| work.md | Education, research experience, projects and presentations |
| _garden/ | All published projects, paper reviews and learning notes |
| _drafts/example-entry.md | Reusable garden entry template |
| _includes/collections/herbarium.md | Collected knowledge and resources |
| _includes/collections/pressed-moments.md | Memories and defining moments |
| assets/images/ | Photographs, scientific figures and illustrations |
| assets/documents/ | CV and other public documents |

## Infrastructure files

These files should rarely need to be edited.

| File or folder | Purpose |
|---|---|
| _config.yml | Website configuration |
| _layouts/ | Page and article structures |
| _includes/ | Reusable website components |
| assets/css/style.css | Website appearance and responsive design |
| assets/js/theme.js | Seasonal palettes and day/night mode |
| assets/js/garden.js | Garden category filtering |
| assets/js/beyond.js | Beyond collection selection |
| assets/js/links.js | External link behavior |
| .gitignore | Files excluded from Git |

## Automatically generated files

- _site/
- .jekyll-cache/
- .jekyll-metadata

Do not manually edit these files. Jekyll generates them automatically.

---

# 2. CREATING A NEW GARDEN ENTRY

1. Copy _drafts/example-entry.md.
2. Place the copy inside _garden/.
3. Rename it using lowercase words separated by hyphens.
4. Complete the metadata.
5. Write the article below the metadata.
6. Preview locally before publishing.

Example filename:

    _garden/linear-regression.md

The website automatically creates the corresponding URL:

    /garden/linear-regression/

## Entry template

```yaml
---
layout: garden-entry
title: "Linear regression"
description: "Exploring the fundamentals of linear regression."
category: learning
growth: seed
planted: 2026-12-06
last_tended: 2026-12-06
math: true
---
```

Write the article below the closing three dashes.

## Metadata explanation

| Field | Meaning |
|---|---|
| layout | Always garden-entry |
| title | Article title |
| description | Short summary displayed in the archive and article |
| category | Type of entry |
| growth | Stage of development |
| planted | Original creation date |
| last_tended | Most recent meaningful update |
| math | Whether mathematical rendering is enabled |

Use dates in YYYY-MM-DD format.

## Available categories

- projects — personal and computational projects
- papers — scientific paper reviews
- learning — concepts and learning notes

Each entry has one category.

## Growth stages

- seed — An emerging idea
- budding — A developing exploration
- tree — A developed understanding

Growth stages represent my understanding of a topic, not necessarily
whether a project is finished.

---

# 3. UPDATING AN EXISTING ENTRY

1. Open the corresponding Markdown file inside _garden/.
2. Edit the content.
3. Update last_tended to the current date.
4. Change growth if appropriate.
5. Keep planted unchanged.
6. Preview and publish.

Example:

```yaml
planted: 2026-12-06
last_tended: 2026-12-20
growth: budding
```

The three most recently tended entries automatically appear in the
Recently Watered section of the homepage.

The Garden archive is also automatically sorted by last_tended.

Do not manually update these lists.

---

# 4. MANAGING PERSONAL PROJECTS

Each project is a regular garden entry that functions as a living
project hub.

Example:

    _garden/protein-stability.md

Use:

```yaml
category: projects
growth: seed
```

A project may include:

- Research questions
- Background information
- Hypotheses
- Methods
- Results
- Figures
- Reflections
- Future directions
- Links to related learning notes
- Links to relevant scientific papers
- GitHub repository links

There is no mandatory structure. Organize each project according
to its scientific needs.

## Connecting related entries

Create paper reviews and learning notes as independent garden entries.

Then manually link relevant entries within the project hub.

```markdown
## Related learning notes

- [Linear regression]({{ '/garden/linear-regression/' | relative_url }})
- [Protein language models]({{ '/garden/protein-language-models/' | relative_url }})
```

There is no automatic tagging or project association system.

## Updating project status

To change the status shown on Home or Work, edit index.md or work.md.

For example:

    (project in progress)

The growth stage is controlled independently through the metadata
in the project entry.

## GitHub repositories

The website can link to public or private project repositories.

Label private repositories accordingly.

Do not include confidential research data in the public website.

---

# 5. WRITING PAPER REVIEWS

Create a new garden entry with:

```yaml
category: papers
growth: seed
```

Suggested structure:

```markdown
**Paper:** Full paper title

**Authors:** Author names

**Published:** Journal and year

[Original paper](https://doi.org/example)

## Research question

## Background

## Methods

## Main findings

## My interpretation

## Questions and future directions
```

These headings are optional.

Focus on understanding the paper and recording personal scientific
insights rather than simply summarizing every section.

---

# 6. WRITING LEARNING NOTES

Create a garden entry with:

```yaml
category: learning
```

Possible topics include:

- Machine learning
- Statistics
- Computational biology
- Programming
- Biological mechanisms
- Experimental methods

Suggested structure:

```markdown
## What is this concept?

## Why is it useful?

## How does it work?

## Example

## Biological applications

## Questions I still have
```

There is no required template for the article body.

---

# 7. MARKDOWN FORMATTING

## Headings

```markdown
## Main section
### Subsection
#### Smaller subsection
```

Use the article metadata for the main article title.

## Text

```markdown
**Bold text**

*Italic text*

`Inline code`
```

## Lists

```markdown
- First item
- Second item
- Third item

1. First step
2. Second step
3. Third step
```

## Horizontal divider

```markdown
---
```

## Blockquote

```markdown
> An important observation or quotation.
```

---

# 8. MATHEMATICAL EQUATIONS

Enable mathematics in the article metadata:

```yaml
math: true
```

The website uses Kramdown and MathJax to render mathematical notation.

## Inline mathematics

Use double dollar signs within a sentence.

```latex
The variable $$x$$ represents an input feature.

Protein stability is represented by $$\Delta\Delta G$$.
```

## Standalone equations

Place double dollar signs on separate lines.

```latex
$$
\hat{y} = \beta_0 + \beta_1x
$$
```

## Common mathematical notation

| Syntax | Meaning |
|---|---|
| x^2 | Superscript |
| x_i | Subscript |
| \frac{a}{b} | Fraction |
| \sqrt{x} | Square root |
| \sum | Summation |
| \alpha | Alpha |
| \beta | Beta |
| \Delta | Delta |
| \mu | Mu |
| \sigma | Sigma |
| \hat{y} | Y hat |
| \bar{x} | X bar |
| \times | Multiplication |

Example:

```latex
$$
MSE = \frac{1}{n}\sum_{i=1}^{n}(y_i-\hat{y}_i)^2
$$
```

Always preview mathematical equations before publishing.

---

# 9. SCIENTIFIC TABLES

Use standard Markdown table syntax.

```markdown
| Model | RMSE | R² |
|---|---:|---:|
| Linear regression | 1.25 | 0.65 |
| Random forest | 0.94 | 0.78 |
| Protein language model | 0.81 | 0.85 |
```

The numbers above are fictional examples.

Column alignment:

- :--- means left aligned
- ---: means right aligned
- :---: means centered

The website applies table styling automatically.

Wide tables are designed to scroll horizontally when necessary.

---

# 10. ADDING CODE

Use three backticks before and after a code block.

Specify the programming language immediately after the opening
backticks.

Python example:

```python
import pandas as pd

df = pd.read_csv("mutations.csv")
df.head()
```

R example:

```r
library(tidyverse)

data %>%
    group_by(mutation) %>%
    summarize(mean_ddg = mean(ddg))
```

Use inline code for function names, variables and short commands.

Long code blocks are designed to scroll horizontally.

Code displayed on the website does not execute automatically.

---

# 11. ADDING SCIENTIFIC FIGURES

Upload figures into assets/images/.

For larger projects, organize figures in subfolders.

Example:

    assets/images/protein-stability/model-performance.png

## Simple image

```markdown
![Description of figure]({{ '/assets/images/protein-stability/model-performance.png' | relative_url }})
```

## Image with caption

```html
<figure>
    <img src="{{ '/assets/images/protein-stability/model-performance.png' | relative_url }}"
         alt="Comparison of model prediction performance"
         loading="lazy">
    <figcaption>
        Figure 1. Comparison of model prediction performance.
    </figcaption>
</figure>
```

## Controlling figure size

```html
<figure>
    <img src="{{ '/assets/images/protein-stability/model-performance.png' | relative_url }}"
         alt="Model performance comparison"
         style="width: 100%; max-width: 500px;"
         loading="lazy">
    <figcaption>
        Figure 1. Model performance comparison.
    </figcaption>
</figure>
```

Recommended formats:

- PNG for scientific plots and screenshots
- SVG for vector diagrams
- WebP for photographs

Avoid unnecessarily large image files.

Always include meaningful alt text.

Only publish figures that I own or have permission to share.

---

# 12. ADDING MARGINALIA

Marginalia provides a space for personal observations, questions
and reflections alongside scientific writing.

Use:

```liquid
{% include marginalia.html text="Could protein structure explain this observation?" %}
```

Place this before the paragraph it relates to.

On desktop, marginalia appears on the right side of the writing.

On mobile, it is designed to appear within the main reading flow.

Use marginalia selectively so it does not overwhelm the article.

---

# 13. ADDING LINKS

## External links

```markdown
[Protein Data Bank](https://www.rcsb.org/)
```

External HTTP and HTTPS links automatically open in a new tab.

## Internal links

```markdown
[Protein stability prediction]({{ '/garden/protein-stability/' | relative_url }})
```

Internal links open in the same tab.

Use the relative_url filter for internal website links.

This helps keep links functional when connecting a custom domain.

## PDF links

```markdown
[CV]({{ '/assets/documents/meltem-su-cv.pdf' | relative_url }})
```

PDF links automatically open in a new tab.

## Email links

```markdown
[Email](mailto:meltem@meltemsu.com)
```

Email links open the visitor's configured email application.

---

# 14. UPDATING THE HOMEPAGE

Edit index.md.

The homepage contains:

- Location
- Name
- Research tagline
- Personal introduction
- Profile photograph
- Currently Exploring
- Recently Watered

Currently Exploring is updated manually.

Recently Watered is updated automatically using the last_tended
metadata from garden entries.

Do not manually edit the Recently Watered list.

---

# 15. UPDATING THE WORK PAGE

Edit work.md.

The page is organized into:

1. Education
2. Research Experience
3. Computational Projects
4. Publications & Presentations

## Research experience format

```markdown
### Research topic

*Institution · Dates*

<p class="work-methods">Skill 1 · Skill 2 · Skill 3</p>

Research description.
```

Use a horizontal divider between individual research experiences.

## Presentation format

```markdown
### Presentation title

Author names

Conference name, year.

Poster presentation
```

Presentation classifications are not italicized.

Only include information appropriate for public sharing.

---

# 16. UPDATING THE CV

Replace the existing file:

    assets/documents/meltem-su-cv.pdf

Keep the same filename so existing links remain functional.

Before publishing:

- Remove personal information that should remain private.
- Remove confidential research details.
- Verify the PDF opens correctly.
- Confirm the information is up to date.
- Review permissions for unpublished scientific work.

Preview the Work page and test the CV link.

---

# 17. UPDATING THE PROFILE PHOTOGRAPH

The homepage photograph is stored at:

    assets/images/profile.webp

Replace it using the same filename.

Recommended:

- Maximum dimension around 1000 pixels
- WebP format
- Approximately 150–250 KB when feasible

The website displays the photograph in a square using CSS.

There is no need to manually crop it into a square.

Keep original high-resolution photographs outside the website
repository.

---

# 18. UPDATING BEYOND

Beyond contains two collections.

## Herbarium

File:

    _includes/collections/herbarium.md

Purpose:

Papers, books, tools and ideas worth returning to.

Example:

```markdown
### Resources

- [Protein Data Bank](https://www.rcsb.org/)
- [StatQuest](https://statquest.org/)

### Books

- Book title — Author

### Ideas

A concept worth revisiting.
```

## Pressed Moments

File:

    _includes/collections/pressed-moments.md

Purpose:

Small memories, images and moments worth preserving.

Example:

```markdown
### December 2026

A short reflection on a meaningful experience.
```

Both collections support Markdown.

Edit the individual collection files rather than beyond.md when
adding content.

Empty collections do not require placeholder text.

---

# 19. PREVIEWING THE WEBSITE

Open the repository in GitHub Codespaces.

In the terminal:

```bash
cd /workspaces/meltem-su.github.io
```

Start the development server:

```bash
jekyll serve --host 0.0.0.0 --port 4000 --livereload
```

Open forwarded port 4000.

Most saved content changes will update automatically.

Stop the server using Control + C.

## Clean rebuild

If the website behaves unexpectedly:

```bash
jekyll clean
jekyll build
jekyll serve --host 0.0.0.0 --port 4000 --livereload
```

## Mobile preview

In Chrome:

1. Press Command + Option + I.
2. Press Command + Shift + M.
3. Select a mobile or tablet device.

Check that the content fits the screen and remains readable.

---

# 20. SAVING AND PUBLISHING CHANGES

Save all edited files.

From the repository root, check the changes:

```bash
git status --short
```

Review the changed files.

Stage them:

```bash
git add .
```

Review what will be committed:

```bash
git diff --cached --stat
```

Commit:

```bash
git commit -m "Add learning note on linear regression"
```

Push:

```bash
git push origin main
```

Verify:

```bash
git status
```

A clean working tree and an up-to-date main branch indicate that
there are no outstanding local changes.

GitHub Pages automatically builds and deploys the website.

Check the Actions tab to verify that deployment succeeded.

---

# 21. TEMPORARY ARTICLES AND PRIVATE DRAFTS

The following filenames are ignored by Git:

    _garden/test-paper.md
    _garden/test-project.md
    _garden/test-learning.md

They can be used for temporary local formatting tests.

Delete them after testing.

Important:

.gitignore does not remove files that are already tracked by Git.

The website repository is public.

The _drafts/ folder is not a private storage location. Any committed
draft files can be read on GitHub, even if Jekyll does not publish them.

Keep confidential research, unpublished personal notes and original
private documents outside the website repository.

---

# 22. TROUBLESHOOTING

## Website displays outdated formatting

Press Command + Shift + R to force a hard refresh.

Alternatively, open an Incognito window.

The website includes automatic cache busting for its main stylesheet,
JavaScript files and homepage photograph.

## Changes are missing from the live website

Check:

1. Were the files saved?
2. Were the changes committed?
3. Were the changes pushed to main?
4. Did GitHub Pages deploy successfully?
5. Is the browser displaying an older cached page?

Use:

```bash
git status
git log -1
```

## A garden entry does not appear

Check:

- The file is inside _garden/.
- The file has a .md extension.
- The metadata is enclosed by three dashes.
- The category is projects, papers or learning.
- The growth stage is seed, budding or tree.
- The dates use YYYY-MM-DD format.
- The file has been committed if it should be public.
- The correct Garden category is selected.

## Mathematics is not rendering

Check:

- math: true is present in the metadata.
- Inline equations use $$ within the sentence.
- Standalone equations use $$ on separate lines.
- The LaTeX syntax is valid.
- MathJax has loaded successfully.

## An image does not appear

Check:

- The file exists inside assets/images/.
- The filename is spelled correctly.
- Uppercase and lowercase letters match.
- The path is correct.
- The file has been committed and pushed.

## The theme looks incorrect

Check the season selector and day/night setting.

Theme preferences are saved in browser storage.

Auto uses the current month to determine the season.

## Git reports nothing to commit

Check that the edited files have been saved.

Use:

```bash
git status
```

The changes may already be committed or the files may be ignored.

---

# 23. WEBSITE SECURITY AND MAINTENANCE

- Enable two-factor authentication on GitHub.
- Enable two-factor authentication on the domain registrar.
- Keep account recovery codes secure.
- Never commit passwords, credentials or API keys.
- Do not publish confidential research.
- Do not grant repository write access unnecessarily.
- Keep HTTPS enabled.
- Verify the live website after important updates.

A public GitHub repository allows people to view and copy its contents,
but does not give them permission to modify the original repository.

---

# 24. DESIGN PHILOSOPHY

The website is a digital garden rather than a finished publication.

Entries can develop over time.

The visual design should remain:

- Compact
- Clean
- Readable
- Understated
- Scientifically oriented
- Personal

Avoid unnecessary features and infrastructure.

The website exists to document curiosity, scientific understanding
and intellectual growth.

The content is more important than continually redesigning the website.
