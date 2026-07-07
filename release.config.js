/**
 * semantic-release configuration.
 *
 * Prepared but not wired into CI yet — no workflow triggers this
 * automatically. To activate: add a GitHub Actions workflow that runs
 * `npx semantic-release` on push to `main`, and provide a `GITHUB_TOKEN`
 * with repo write access.
 */

/** @type {import('semantic-release').GlobalConfig} */
module.exports = {
  branches: ['main'],
  plugins: [
    '@semantic-release/commit-analyzer',
    '@semantic-release/release-notes-generator',
    '@semantic-release/changelog',
    [
      '@semantic-release/npm',
      {
        npmPublish: false
      }
    ],
    [
      '@semantic-release/git',
      {
        assets: ['package.json', 'CHANGELOG.md'],
        message:
          'chore(release): ${nextRelease.version} [skip ci]\n\n${nextRelease.notes}'
      }
    ],
    '@semantic-release/github'
  ]
};
