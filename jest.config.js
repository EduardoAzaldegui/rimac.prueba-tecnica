export default {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
  moduleFileExtensions: ["js", "jsx"],
  transform: {
    "^.+\\.(js|jsx)$": ["babel-jest", { presets: ["@babel/preset-env", "@babel/preset-react"] }]
  },
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
    "\\.(css|scss)$": "identity-obj-proxy",
  },
  testMatch: ["**/__tests__/**/*.test.jsx", "**/?(*.)+(spec|test).jsx"],
  collectCoverageFrom: ["src/**/*.{js,jsx}", '!**/node_modules/**',"!src/main.jsx", "!src/**/*.test.jsx"],
}

