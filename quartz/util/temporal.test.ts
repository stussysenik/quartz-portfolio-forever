import assert from 'node:assert'
import test, { describe } from 'node:test'
import {
  computeTemporalMetrics,
  computeVelocityScore,
  countWords,
  getTemporalGitLogArgs,
  parseTemporalGitLog,
} from './temporal'

describe('temporal utilities', () => {
  test('builds git log arguments for one content file', () => {
    assert.deepStrictEqual(getTemporalGitLogArgs('content/works.md'), [
      'log',
      '--follow',
      '--format=__QUARTZ_TEMPORAL_COMMIT__%n%H%x09%aI%x09%an',
      '--numstat',
      '--',
      'content/works.md',
    ])
  })

  test('parses commit metadata and numstat output', () => {
    const raw = [
      '__QUARTZ_TEMPORAL_COMMIT__',
      'abc123\t2026-04-25T10:00:00Z\tAda',
      '12\t3\tcontent/works.md',
      '',
      '__QUARTZ_TEMPORAL_COMMIT__',
      'def456\t2026-04-20T09:30:00Z\tLinus',
      '-\t-\tcontent/works.md',
      '4\t1\tcontent/works.md',
      '',
    ].join('\n')

    const commits = parseTemporalGitLog(raw)
    assert.strictEqual(commits.length, 2)
    assert.deepStrictEqual(
      commits.map((commit) => ({
        hash: commit.hash,
        author: commit.author,
        additions: commit.additions,
        deletions: commit.deletions,
      })),
      [
        { hash: 'abc123', author: 'Ada', additions: 12, deletions: 3 },
        { hash: 'def456', author: 'Linus', additions: 4, deletions: 1 },
      ],
    )
  })

  test('counts words using whitespace boundaries', () => {
    assert.strictEqual(countWords(''), 0)
    assert.strictEqual(countWords('one two  three'), 3)
    assert.strictEqual(countWords('line one\nline two'), 4)
  })

  test('computes temporal metrics and recent windows', () => {
    const commits = parseTemporalGitLog(
      [
        '__QUARTZ_TEMPORAL_COMMIT__',
        'oldest\t2026-03-15T08:00:00Z\tAda',
        '10\t2\tcontent/process.md',
        '',
        '__QUARTZ_TEMPORAL_COMMIT__',
        'recent\t2026-04-22T08:00:00Z\tAda',
        '7\t1\tcontent/process.md',
        '',
        '__QUARTZ_TEMPORAL_COMMIT__',
        'latest\t2026-04-25T08:00:00Z\tGrace',
        '3\t4\tcontent/process.md',
        '',
      ].join('\n'),
    )

    const metrics = computeTemporalMetrics(
      commits,
      'alpha beta gamma delta',
      4,
      new Date('2026-04-26T00:00:00Z'),
    )

    assert.deepStrictEqual(
      {
        createdAt: metrics.createdAt,
        updatedAt: metrics.updatedAt,
        commitCount: metrics.commitCount,
        authorCount: metrics.authorCount,
        additions: metrics.additions,
        deletions: metrics.deletions,
        netChange: metrics.netChange,
        recentCommitCount7d: metrics.recentCommitCount7d,
        recentCommitCount30d: metrics.recentCommitCount30d,
        recentNetChange7d: metrics.recentNetChange7d,
        recentNetChange30d: metrics.recentNetChange30d,
        wordCount: metrics.wordCount,
      },
      {
        createdAt: '2026-03-15T08:00:00.000Z',
        updatedAt: '2026-04-25T08:00:00.000Z',
        commitCount: 3,
        authorCount: 2,
        additions: 20,
        deletions: 7,
        netChange: 13,
        recentCommitCount7d: 2,
        recentCommitCount30d: 2,
        recentNetChange7d: 5,
        recentNetChange30d: 5,
        wordCount: 4,
      },
    )
    assert(metrics.velocityScore > 0)
  })

  test('velocity score prefers recent churn over stale files', () => {
    const low = computeVelocityScore({
      recentCommitCount7d: 0,
      recentCommitCount30d: 1,
      recentNetChange30d: 2,
      backlinkCount: 0,
    })
    const high = computeVelocityScore({
      recentCommitCount7d: 2,
      recentCommitCount30d: 4,
      recentNetChange30d: 30,
      backlinkCount: 5,
    })

    assert(high > low)
  })
})
