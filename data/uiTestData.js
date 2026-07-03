const validUser = {
  username: process.env.ORANGE_USER || 'Admin',
  password: process.env.ORANGE_PASSWORD || 'admin123',
};

const invalidLoginCases = [
  {
    title: 'invalid password',
    username: validUser.username,
    password: 'wrong-password',
    expectedMessage: /invalid credentials/i,
    tags: ['@login', '@negative', '@P0'],
  },
  {
    title: 'invalid username',
    username: 'NotAUser',
    password: validUser.password,
    expectedMessage: /invalid credentials/i,
    tags: ['@login', '@negative', '@P0'],
  },
  {
    title: 'case-sensitive username',
    username: validUser.username.toLowerCase(),
    password: validUser.password,
    expectedMessage: null,
    expectedPath: /\/dashboard\/index/,
    tags: ['@login', '@validation', '@P1'],
    note: 'OrangeHRM demo currently treats username case-insensitively.',
  },
  {
    title: 'leading and trailing spaces',
    username: ` ${validUser.username} `,
    password: ` ${validUser.password} `,
    expectedMessage: /invalid credentials/i,
    tags: ['@login', '@validation', '@P1'],
  },
  {
    title: 'special characters',
    username: '<Admin>',
    password: "' OR '1'='1",
    expectedMessage: /invalid credentials/i,
    tags: ['@login', '@security', '@P1'],
  },
];

const requiredFieldCases = [
  { title: 'username required', username: '', password: validUser.password, missingCount: 1 },
  { title: 'password required', username: validUser.username, password: '', missingCount: 1 },
  { title: 'both fields required', username: '', password: '', missingCount: 2 },
];

const securityPayloads = [
  "' OR '1'='1",
  '<script>alert("xss")</script>',
  '../../etc/passwd',
];

module.exports = {
  invalidLoginCases,
  requiredFieldCases,
  securityPayloads,
  validUser,
};
