# Anita Kumari

Personal website of **Anita Kumari** (अनिता कुमारी), Head Teacher (Pradhan Shikshak) of a government primary school in Muzaffarpur, Bihar.

Live at **https://anita042.github.io**

Built with Next.js, Tailwind CSS, shadcn/ui and Magic UI, adapted from
[saurabh4269.github.io](https://github.com/saurabh4269/saurabh4269.github.io)
(itself based on [dillionverma/portfolio](https://github.com/dillionverma/portfolio)).

## Editing the content

Everything on the page comes from one file: [`src/data/resume.ts`](src/data/resume.ts).
Change the text there, commit, and push to `main`. GitHub Actions rebuilds and
deploys the site in about two minutes.

The profile photo is `public/me.jpg` (square, about 640×640).

## Running locally

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # static export to ./out
```

## Deployment

`.github/workflows/nextjs.yml` builds a static export and publishes it to GitHub
Pages on every push to `main`. In the repository settings, **Pages → Build and
deployment → Source** must be set to **GitHub Actions**.

## Privacy

The original certificate scans live in `knowledge_dump/`, which is git-ignored
and must never be committed. Only the facts needed for the site are copied
into `resume.ts`; ID numbers, roll numbers, date of birth and family details are
deliberately left out.
