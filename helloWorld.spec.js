const helloWorld = require('./helloWorld'); //require() Imports something from another file

describe('Hello World', function() {
  test('says "Hello, World!"', function() {
    expect(helloWorld()).toEqual('Hello, World!');
  });
});
