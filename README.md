# Cognizant Content Orchestration Framework

A modern React TypeScript application built with Vite and Tailwind CSS for content management and project orchestration.

## 🚀 Features

- **Dashboard Overview**: Comprehensive project statistics and management
- **Project Cards**: Detailed project information with progress tracking
- **Search & Filter**: Advanced search functionality with multiple filter options
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Reusable Components**: Modular, flexible component architecture
- **Modern UI**: Clean, professional interface with custom styling

## 🛠️ Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **Class Variance Authority** for component variants

## 📦 Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd cof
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

## 🏗️ Project Structure

```
src/
├── components/
│   ├── ui/           # Reusable UI components
│   ├── HeaderButton.tsx
│   ├── ProjectCard.tsx
│   ├── SearchBar.tsx
│   └── StatCard.tsx
├── pages/
│   └── Dashboard.tsx
├── App.tsx
├── main.tsx
└── styles.css
```

## 🎨 Component Features

### HeaderButton
- Flexible icon support
- Multiple variants and sizes
- Click handlers and disabled states

### SearchBar
- Configurable placeholder text
- Dynamic filter buttons
- Search functionality with Enter key support

### StatCard
- Clickable cards with hover effects
- Configurable value sizes
- Optional subtitles and icons

### ProjectCard
- Detailed project information display
- Progress tracking
- Customizable actions
- Flexible channel support

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📝 License

This project is part of the Cognizant Content Orchestration Framework.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request
