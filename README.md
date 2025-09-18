# JavaScript Learning Environment 🚀

Welcome to your JavaScript learning environment! This setup provides everything you need to start learning JavaScript from scratch with exercises, tests, and examples.

## 📁 Project Structure

```
js_learning_env/
├── basics/              # Basic JavaScript concepts and examples
├── exercises/           # Practice exercises to complete
├── projects/           # Larger projects as you advance
├── tests/              # Test files for your code
├── package.json        # Project configuration and dependencies
├── jest.config.js      # Testing framework configuration
├── eslint.config.js    # Code quality configuration
├── .prettierrc         # Code formatting configuration
└── index.js            # Main entry point
```

## 🛠️ Available Commands

- `npm start` - Run the main index.js file
- `npm test` - Run all tests with Jest
- `npm run test:watch` - Run tests in watch mode (auto-rerun on changes)
- `npm run dev` - Run with nodemon (auto-restart on file changes)
- `npm run format` - Format all code with Prettier
- `npm run lint` - Check code quality with ESLint
- `npm run lint:fix` - Fix linting issues automatically

## 🎯 Getting Started

1. **Run the welcome script:**
   ```bash
   npm start
   ```

2. **Explore basic concepts:**
   ```bash
   node basics/01_variables_and_types.js
   ```

3. **Complete your first exercise:**
   ```bash
   node exercises/exercise_01_basics.js
   ```

4. **Run tests to verify your solutions:**
   ```bash
   npm test
   ```

## 📚 Learning Path

### Phase 1: Fundamentals
- [ ] Variables and data types
- [ ] Functions and scope
- [ ] Control structures (if/else, loops)
- [ ] Arrays and objects
- [ ] String manipulation

### Phase 2: Intermediate
- [ ] ES6+ features (arrow functions, destructuring, etc.)
- [ ] Asynchronous JavaScript (callbacks, promises, async/await)
- [ ] Error handling
- [ ] Modules and imports
- [ ] DOM manipulation (if doing web development)

### Phase 3: Advanced
- [ ] Object-oriented programming
- [ ] Functional programming concepts
- [ ] Testing with Jest
- [ ] Node.js basics
- [ ] Working with APIs

## 🔧 Development Tools Included

- **Jest**: Testing framework for writing and running tests
- **ESLint**: Code quality and error detection
- **Prettier**: Automatic code formatting
- **Nodemon**: Auto-restart during development

## 💡 Tips for Learning

1. **Start with basics/**: Read and run the example files to understand concepts
2. **Complete exercises/**: Practice what you've learned with hands-on coding
3. **Write tests**: Use the tests/ folder to verify your solutions work correctly
4. **Experiment**: Modify examples and see what happens
5. **Use the tools**: Run `npm run format` and `npm run lint` to keep your code clean

## 📝 Example Usage

```bash
# Run a specific file
node basics/01_variables_and_types.js

# Work on an exercise
node exercises/exercise_01_basics.js

# Test your solutions
npm test

# Format your code
npm run format
```

## 🤝 Getting Help

- Check the examples in the `basics/` folder
- Look at test files to understand expected behavior
- Use `console.log()` to debug your code
- Run `npm run lint` to catch common errors

¡Happy coding! 🎉
