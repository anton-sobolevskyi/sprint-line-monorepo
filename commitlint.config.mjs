export default {
  extends: ["@commitlint/config-conventional", "@commitlint/config-nx-scopes"],
  parserPreset: {
    name: "conventional-changelog-conventionalcommits",
    presetConfig: {
      types: [
        { type: "feat", section: "Features" },
        { type: "fix", section: "Bug Fixes" },
        { type: "perf", section: "Performance Improvements" },
        { type: "refactor", section: "Code Refactoring", hidden: true },
        { type: "docs", section: "Documentation", hidden: true },
        { type: "test", section: "Tests", hidden: true },
        { type: "build", section: "Build System", hidden: true },
        { type: "ci", section: "Continuous Integration", hidden: true },
        { type: "chore", section: "Chores", hidden: true },
        { type: "style", section: "Styles", hidden: true },
        { type: "revert", section: "Reverts" },
      ],
    },
  },
  rules: {
    // Allow optional global scopes alongside your Nx project names
    "scope-enum": async (ctx) => [
      2,
      "always",
      [
        ...(await import("@commitlint/config-nx-scopes")).utils.getProjects(
          ctx,
        ),
        "repo",
        "deps",
        "release",
      ],
    ],
    // Keep subject formatting clean and consistent
    "subject-case": [2, "never", ["start-case", "pascal-case", "upper-case"]],
    "header-max-length": [2, "always", 100],
  },
};
