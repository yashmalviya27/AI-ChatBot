# React Chat App

This project is a responsive chat application built with React and styled using Tailwind CSS. It features a user-friendly interface that adapts to both mobile and desktop devices.

## Features

- **Header Bar**: Displays the contact's name and profile picture, along with a back button.
- **Scrollable Chat Area**: Shows chat messages in a scrollable area, automatically scrolling to the latest message.
- **Message Bubbles**: Distinguishes between sent and received messages with different styles.
- **Message Input Footer**: Contains a text area for typing messages and buttons for sending messages and attachments.

## Project Structure

```
react-chat-app
├── public
│   └── index.html          # Main HTML file
├── src
│   ├── components
│   │   ├── ChatArea.jsx    # Displays chat messages
│   │   ├── Header.jsx      # Header component
│   │   ├── MessageBubble.jsx# Individual message bubbles
│   │   └── MessageInput.jsx # Input area for new messages
│   ├── App.jsx             # Main application component
│   ├── App.css             # Custom CSS styles
│   ├── index.js            # Entry point of the application
│   └── tailwind.css        # Tailwind CSS styles
├── package.json            # Project dependencies and scripts
├── tailwind.config.js      # Tailwind CSS configuration
├── postcss.config.js       # PostCSS configuration
└── README.md               # Project documentation
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd react-chat-app
   ```
3. Install the dependencies:
   ```
   npm install
   ```

## Usage

To start the development server, run:
```
npm run dev
```

Open your browser and go to `http://localhost:3000` to view the application.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or features you'd like to add.

## License

This project is licensed under the MIT License.