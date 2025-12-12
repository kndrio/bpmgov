# BPM Gov App

A modern Business Process Management (BPM) application designed for government and public sector organizations. This application enables teams to map, visualize, and collaborate on business processes through an intuitive interface powered by AI assistance.

## Features

- 🤖 **AI Assistant (Elo)**: Interactive chat-based process mapping assistance
- 📊 **Visual Process Editor**: Create and edit business process flowcharts with an intuitive canvas
- 🌐 **Ágora Community**: Explore and compare processes from public and private organizations
- 🌓 **Dark/Light Mode**: Toggle between themes for comfortable viewing
- 📝 **Version Control**: Track process versions with timeline visualization
- 👥 **Collaboration**: Built-in features for team collaboration

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Lucide React** - Icon library

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd <project-directory>
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Building for Production

To create a production build:

```bash
npm run build
```

The build output will be in the `dist` directory.

To preview the production build locally:

```bash
npm run preview
```

## Deployment

### Deploying to Vercel

1. **Via Vercel CLI**:
   ```bash
   npm i -g vercel
   vercel
   ```

2. **Via GitHub Integration**:
   - Push your code to GitHub
   - Import your repository in [Vercel](https://vercel.com)
   - Vercel will automatically detect it's a Vite project
   - Click "Deploy"

3. **Manual Deployment**:
   - Build the project: `npm run build`
   - Deploy the `dist` folder to Vercel

### Vercel Configuration

Vercel will automatically detect Vite projects and configure:
- Build Command: `npm run build`
- Output Directory: `dist`
- Development Command: `npm run dev`

No additional configuration is needed, but you can create a `vercel.json` file if you need custom settings:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "devCommand": "npm run dev",
  "installCommand": "npm install"
}
```

## Project Structure

```
.
├── index.jsx          # Main React component
├── package.json       # Dependencies and scripts
├── vite.config.js     # Vite configuration (to be created)
├── tailwind.config.js # Tailwind CSS configuration (to be created)
├── postcss.config.js  # PostCSS configuration (to be created)
└── README.md          # This file
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For issues, questions, or contributions, please open an issue on GitHub.

