# School Equipment CRUD

A mobile application built with React Native and Expo for managing school equipment. Developed as a project for the Mobile Development course at ETEC.

## Features

- Login screen
- Register new equipment (name, description, assigned room)
- List all registered equipment
- Delete equipment
- Local data persistence with AsyncStorage
- Bottom tab navigation

## Screens

| Screen | Description |
|--------|-------------|
| Login | User authentication |
| Equipment List | Displays all registered equipment |
| Register | Form to add new equipment |

## Tech Stack

- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/) v54
- [TypeScript](https://www.typescriptlang.org/)
- [React Navigation](https://reactnavigation.org/) (Stack + Bottom Tabs)
- [AsyncStorage](https://react-native-async-storage.github.io/async-storage/)
- [Expo Vector Icons](https://icons.expo.fyi/)

## Getting Started

### Prerequisites

- Node.js
- Expo CLI

```bash
npm install -g expo-cli
```

### Installation

```bash
# Clone the repository
git clone https://github.com/ThiagoGwebg/crud-equipments.git

# Navigate to the project folder
cd crud-equipments

# Install dependencies
npm install

# Start the project
npx expo start
```

## Project Structure

```
src/
├── login/       # Login screen
├── lista/       # Equipment list screen
└── cadastro/    # Equipment registration screen
```
