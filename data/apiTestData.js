const users = {
  validLogin: {
    email: 'eve.holt@reqres.in',
    password: 'cityslicka',
  },
  invalidLogin: {
    email: 'peter@klaven',
  },
  createdUser: {
    name: 'SDET Automation',
    job: 'QA Architect',
  },
  updatedUser: {
    name: 'SDET Automation Updated',
    job: 'Principal QA',
  },
  patchedUser: {
    job: 'Lead SDET',
  },
};

const invalidPayloads = [
  { title: 'empty payload', body: {} },
  { title: 'null values', body: { name: null, job: null } },
  { title: 'invalid data types', body: { name: 12345, job: true } },
  { title: 'oversized values', body: { name: 'A'.repeat(1000), job: 'B'.repeat(1000) } },
];

module.exports = {
  invalidPayloads,
  users,
};
