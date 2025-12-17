const config = {
  extends: ['@commitlint/config-conventional'],

  plugins: [
    {
      rules: {
        'oat-ticket-format': ({ raw }: { raw: string }) => {
          const regex =
            /^\[ONEREV-\d+\] (feat|fix|chore|docs|refactor|test|style): .+/;

          if (regex.test(raw)) {
            return [true];
          }

          return [
            false,
            'commit message must follow: [ONEREV-123] feat: message',
          ];
        },
      },
    },
  ],

  rules: {
    'type-empty': [2, 'always'],
    'subject-empty': [0, 'never'],

    // บังคับ type ที่อนุญาตs
    'type-enum': [
      2,
      'always',
      ['feat', 'fix', 'chore', 'docs', 'refactor', 'test', 'style'],
    ],
    'oat-ticket-format': [2, 'always'],
  },
};

export default config;
