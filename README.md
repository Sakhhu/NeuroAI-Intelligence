# NeuroAI Intelligence 🧠

Advanced AI research platform for neural networks and machine learning, built with modern web technologies.

## ✨ Features

- **🎨 Modern UI/UX**: Beautiful gradient-based design with smooth animations
- **🔄 Dynamic Background**: Interactive vector animations and floating elements
- **📱 Responsive Design**: Fully responsive across all devices
- **🚀 Performance**: Optimized with React 19 and Vite
- **🎭 Animations**: Rich micro-interactions using Framer Motion
- **🔐 Authentication**: Secure login and registration system
- **📊 Dashboard**: Advanced analytics and research tools

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS, CSS Variables
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Routing**: React Router DOM

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/your-username/neuroai-intelligence.git
cd neuroai-intelligence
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

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Design System

### Color Palette
- **Primary**: Indigo (#6366F1)
- **Secondary**: Purple (#8B5CF6)
- **Accent**: Amber (#F59E0B)
- **Background**: Dark gradient (#0F0F23 → #1A1B3A)

### Typography
- **Font**: Inter, system-ui
- **Headings**: Bold weight with gradient effects
- **Body**: Regular weight with optimal readability

### Animations
- **Transitions**: Smooth 300ms ease-in-out
- **Hover Effects**: Scale, glow, and slide animations
- **Loading States**: Custom spinners and skeleton screens

## 📁 Project Structure

```
src/
├── Components/          # Reusable UI components
│   ├── Navbar.tsx      # Navigation header
│   ├── Footer.tsx      # Footer section
│   └── DynamicBackground.tsx # Animated background
├── Pages/              # Page components
│   ├── Home.tsx        # Landing page
│   ├── Login.tsx       # Authentication
│   ├── SignIn.tsx      # Registration
│   └── Dashboard.tsx  # Main dashboard
├── styles/             # Global styles
│   ├── theme.css       # Color variables
│   └── animations.css  # Animation utilities
└── assets/             # Static assets
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:3000
VITE_APP_NAME=NeuroAI Intelligence
```

### Tailwind CSS

The project uses Tailwind CSS with custom configuration:

- Extended color palette with CSS variables
- Custom animations and utilities
- Responsive breakpoints optimized for modern devices

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

### Deploy to Vercel

1. Connect your repository to Vercel
2. Set environment variables
3. Deploy automatically on push to main branch

### Deploy to Netlify

1. Connect your repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - The UI library
- [Vite](https://vitejs.dev/) - Build tool and dev server
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- [Lucide](https://lucide.dev/) - Beautiful icons

## 📞 Contact

- **Email**: contact@neuroai.com
- **Website**: https://neuroai.com
- **Twitter**: [@NeuroAI](https://twitter.com/neuroai)

---

<div align="center">
  Made with ❤️ by the NeuroAI Team
</div>
