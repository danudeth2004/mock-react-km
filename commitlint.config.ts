const config = {
  extends: ['@commitlint/config-conventional'],

  plugins: [
    {
      rules: {
        'oat-ticket-format': ({ raw }: { raw: string }) => {
          const regex =
            /^\[OAT-\d+\] (feat|fix|chore|docs|refactor|test|style): .+/;

          if (regex.test(raw)) {
            return [true];
          }

          return [false, 'commit message must follow: [OAT-123] feat: message'];
        },
      },
    },
  ],

  rules: {
    'oat-ticket-format': [2, 'always'],
  },
};

export default config;
