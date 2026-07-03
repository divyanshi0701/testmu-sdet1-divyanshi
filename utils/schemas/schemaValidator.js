const { expect } = require('@playwright/test');

function expectObjectShape(value, shape, path = 'body') {
  expect(value, `${path} should be an object`).toEqual(expect.any(Object));

  for (const [key, validator] of Object.entries(shape)) {
    const nextPath = `${path}.${key}`;
    expect(value, `${nextPath} should exist`).toHaveProperty(key);

    if (typeof validator === 'function') {
      validator(value[key], nextPath);
    } else if (Array.isArray(validator)) {
      expect(Array.isArray(value[key]), `${nextPath} should be an array`).toBe(true);
      if (validator[0] && value[key].length > 0) {
        value[key].forEach((item, index) => expectObjectShape(item, validator[0], `${nextPath}[${index}]`));
      }
    } else {
      expectObjectShape(value[key], validator, nextPath);
    }
  }
}

const type = {
  string: (value, path) => expect(typeof value, `${path} should be a string`).toBe('string'),
  number: (value, path) => expect(typeof value, `${path} should be a number`).toBe('number'),
  object: (value, path) => expect(value, `${path} should be an object`).toEqual(expect.any(Object)),
  nullableString: (value, path) => expect(value === null || typeof value === 'string', `${path} should be null or string`).toBe(true),
};

module.exports = {
  expectObjectShape,
  type,
};
