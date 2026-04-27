import assert from 'node:assert/strict'
import test from 'node:test'
import {
  buildPageContent,
  parseCliArgs,
  slugifyTitle,
  stripFrontmatter,
} from '../../scripts/new-page.mjs'

test('slugifyTitle creates clean slugs from titles', () => {
  assert.equal(slugifyTitle('Hello, World!'), 'hello-world')
  assert.equal(slugifyTitle('  CV Résumé 2026  '), 'cv-resume-2026')
})

test('parseCliArgs supports template and slug flags', () => {
  const parsed = parseCliArgs(['New', 'Case', 'Study', '--template=rich', '--slug=case-study'])

  assert.equal(parsed.title, 'New Case Study')
  assert.equal(parsed.template, 'rich')
  assert.equal(parsed.slug, 'case-study')
  assert.equal(parsed.help, false)
})

test('stripFrontmatter removes template metadata before page generation', () => {
  const template = `---
title: "Template"
draft: false
---

# Hello
`

  assert.equal(stripFrontmatter(template), '# Hello\n')
})

test('buildPageContent injects fresh frontmatter with draft defaults', () => {
  const page = buildPageContent({
    title: 'New Page',
    body: '# Body\n',
    date: '2026-04-26',
  })

  assert.match(
    page,
    /^---\ntitle: "New Page"\ndescription: ""\ndate: 2026-04-26\ndraft: true\ntags: \[\]\n---\n\n# Body\n$/,
  )
})
