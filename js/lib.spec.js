describe('Test suite for testing lib.js', () => {
  describe('Test suite for testing sum function', () => {
    it('should return sum of two numbers', () => {
      assert.equal(sum(1, 2), 3)
      assert.equal(sum(-10, 5), -5)
      assert.equal(sum(-10, 10), 0)
    });

    it('should return NaN if one parameter is skipped', () => {
      assert.isNaN(sum(1))
    });


    it('should convert string to number if input parameters is string', () => {
      assert.equal(sum('5', '1'), 6)
      assert.equal(sum(10, '1'), 11)
      assert.equal(sum('25', 5), 30)
    });
  });

  describe('Test suite for testing pow function', () => {
    it('should raising x to the n power', () => {
      assert.equal(pow(2, 3), 8)
      assert.equal(pow(-3, 3), -27)
      assert.equal(pow(7, 1), 7)
    });

    it('should return 1 if n is 0', () => {
      assert.equal(pow(5, 0), 1)
    });
  });

  describe('Test suite for testing removeByName function', () => {
    it('should remove some element from array', () => {
      assert.deepEqual(removeByName(['Ann', 'Bob', 'Kate'], 'Bob'), ['Ann', 'Kate'])
    });

    it('should not remove element from array', () => {
      assert.deepEqual(removeByName(['Ann', 'Bob'], 'Tom'), ['Ann', 'Bob'])
    });
  });

  describe('Test suite for testing factorial function', () => {
    it('should calculate factorial of number', () => {
      assert.equal(factorial(1), 1)
      assert.equal(factorial(5), 120)
    });

    it('should return 1 for factorial of 0', () => {
      assert.equal(factorial(0), 1)
    });
  });

  describe('Test suite for testing fibonacci function', () => {
    it('should return the n-th Fibonacci number', () => {
      assert.equal(fibonacci(1), 1)
      assert.equal(fibonacci(2), 1)
      assert.equal(fibonacci(7), 13)
    });
  });

  describe('Test suite for testing makeCounter function', () => {
    it('should increase the counter on every call', () => {
      const counter = makeCounter(5);
      assert.equal(counter(), 5)
      assert.equal(counter(), 6)
      assert.equal(counter(), 7)
    });

    it('should create independent counters', () => {
      const first = makeCounter(0);
      const second = makeCounter(10);
      first();
      assert.equal(first(), 1)
      assert.equal(second(), 10)
    });
  });

  describe('Test suite for testing getAsyncTimerId function', () => {
    it('should return undefined because the timer has not fired yet', () => {
      assert.isUndefined(getAsyncTimerId(10))
    });
  });

  describe('Test suite for testing asyncMultiply function', () => {
    it('should multiply number by 2 after 3 seconds', async function () {
      this.timeout(5000);
      assert.equal(await asyncMultiply(21), 42)
    });
  });

  describe('Test suite for testing httpGet function', () => {
    it('should resolve with response text', async () => {
      const response = await httpGet('data:text/plain,hello');
      assert.equal(response, 'hello')
    });

    it('should reject if request failed', async () => {
      try {
        await httpGet('http://localhost:1/');
      } catch (error) {
        assert.equal(error.message, 'Network Error')
        return;
      }
      assert.fail('httpGet should reject')
    });
  });
});
