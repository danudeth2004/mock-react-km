import type { UserConfig } from '@commitlint/types';

const Configuration: UserConfig = {
  extends: ['@commitlint/config-conventional'],
  parserPreset: {
    parserOpts: {
      headerPattern: /^\[(ONEREV-\d+)\]\s(\w+):\s(.*)$/,
      headerCorrespondence: ['ticket', 'type', 'subject'],
    },
  },
  rules: {
    'type-empty': [2, 'never'],
    'subject-empty': [2, 'never'],
    'prefix-ticket-pattern': [2, 'always'],
  },
  plugins: [
    {
      rules: {
        'prefix-ticket-pattern': (parsed) => {
          const { ticket, type, subject } = parsed;
          if (!ticket || !type || !subject) {
            return [
              false,
              'commit message must follow pattern "[ONEREV-123] type: description"',
            ];
          }
          return [true, ''];
        },
      },
    },
  ],
};

export default Configuration;
