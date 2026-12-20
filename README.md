# Gift Planner

A thoughtful, simple way to organize gift ideas for the people who matter most.

Gift Planner is a full-stack application for organizing gift ideas
and keep track of purchases. Built with React and Vite it provides a clean,
focused experience for planning gifts throughout the year.

## Features

- **People Management**: Create, edit, and organize the people on your list.
- **Gift Management**: Add, update, and remove gift ideas for each person.
- **Purchase Tracking**: Keep track of gifts you've purchased.
- **Data Import & Export**: Back up and restore your planning data.
- **Account Management**: Register, sign in, and manage your account.
- **Theme Customization**: Personalize the interface with light and dark themes.

## Technology

| Layer | Technologies |
| --- | --- |
| Frontend | React, Vite, React Router  |
| Forms | React Hook Form |
| State Management | React Context API |
| Styling | CSS  |
| Backend | Spring Boot |
| Database | MariaDB |
| Authentication | Spring Security |

## Getting Started

### Prerequisites

- Node.js
- npm
- A running instance of the Gift Planner backend

### Installation

Clone the repository and install its dependencies:

``` bash
git clone https://github.com/mcckyle/giftService-React-frontend.git
cd gift-planner
npm install
```

### Development

Start the development server:

``` bash
npm run dev
```

Vite will provide a local URL in the terminal.

### Production Build

Create an optimized production build:

``` bash
npm run build
```

The generated application is available in the `dist/` directory.

## Project Structure
```bash
    src/
      components/
      pages/
      services/
      context/
      styles/
```

## License

This project is licensed under the [MIT License](LICENSE).