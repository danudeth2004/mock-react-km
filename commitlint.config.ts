// const config = {
//   extends: ['@commitlint/config-conventional'],

//   plugins: [
//     {
//       rules: {
//         'oat-ticket-format': ({ raw }: { raw: string }) => {
//           const regex =
//             /^\[ONEREV-\d+\] (feat|fix|chore|docs|refactor|test|style): .+/;

//           if (regex.test(raw)) {
//             return [true];
//           }

//           return [
//             false,
//             'commit message must follow: [ONEREV-123] feat: message',
//           ];
//         },
//       },
//     },
//   ],

//   rules: {
//     'type-empty': [2, 'always'],
//     'subject-empty': [0, 'never'],

//     // บังคับ type ที่อนุญาตs2
//     'type-enum': [
//       2,
//       'always',
//       ['feat', 'fix', 'chore', 'docs', 'refactor', 'test', 'style'],
//     ],
//     'oat-ticket-format': [2, 'always'],
//   },
// };

// export default config;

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
