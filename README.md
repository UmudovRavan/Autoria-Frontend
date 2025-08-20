# Copart Clone - Vehicle Auction Platform

A modern, responsive vehicle auction platform built with React, TypeScript, and Tailwind CSS. This project replicates the design and functionality of a professional vehicle auction website with pixel-perfect accuracy.

## 🚀 Features

### Core Functionality
- **Vehicle Browsing**: Comprehensive vehicle listings with advanced filtering and search
- **Auction System**: Real-time bidding with countdown timers and bid history
- **User Authentication**: Secure login/registration with form validation
- **Dashboard**: User dashboard with bidding history, saved vehicles, and statistics
- **Responsive Design**: Mobile-first design supporting all major breakpoints

### Technical Features
- **React 18** with TypeScript for type safety
- **Tailwind CSS** for utility-first styling
- **React Router v6** for client-side routing
- **React Query** for server state management
- **React Hook Form** with Yup validation
- **Code Splitting** with React.lazy and Suspense
- **Performance Optimized** with lazy loading and virtualization

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **State Management**: React Query (TanStack Query)
- **Forms**: React Hook Form + Yup
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Testing**: Vitest + React Testing Library
- **Linting**: ESLint + TypeScript ESLint

## 📱 Responsive Breakpoints

- **Mobile**: 320px, 375px
- **Tablet**: 768px
- **Desktop**: 1024px, 1280px, 1536px

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd copart-clone
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run tests
- `npm run test:ui` - Run tests with UI
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
src/
├── app/           # Router and app configuration
├── assets/        # Images, icons, fonts
├── components/    # Reusable UI components
│   ├── ui/       # Basic UI components
│   └── ...       # Feature-specific components
├── features/      # Domain-specific modules
├── pages/         # Route pages
├── styles/        # Global styles and Tailwind config
├── lib/           # Utility functions and helpers
├── test/          # Test setup and utilities
└── types/         # TypeScript type definitions
```

## 🎨 Design System

### Colors
- **Primary**: Blue scale (600, 700, 800)
- **Secondary**: Gray scale (50-900)
- **Success**: Green scale
- **Warning**: Yellow scale
- **Error**: Red scale

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700

### Components
- **Buttons**: Primary, Secondary, Outline variants
- **Cards**: Consistent spacing and shadows
- **Forms**: Accessible inputs with validation states
- **Navigation**: Sticky header with mobile menu

## 🔧 Configuration

### Tailwind CSS
Custom configuration in `tailwind.config.js` with:
- Extended color palette
- Custom breakpoints
- Component classes
- Animation utilities

### Vite
Optimized build configuration with:
- React plugin
- Path aliases
- Source maps
- Development server settings

## 📊 API Integration

The application is designed to integrate with a .NET backend API. Current endpoints include:

- `GET /api/items` - Vehicle listings with pagination
- `GET /api/items/{id}` - Vehicle details
- `POST /api/auth/login` - User authentication
- `POST /api/auth/register` - User registration
- `GET /api/filters` - Filter options

## 🧪 Testing

### Running Tests
```bash
# Run all tests
npm run test

# Run tests with UI
npm run test:ui

# Run tests in watch mode
npm run test -- --watch
```

### Test Coverage
- Component testing with React Testing Library
- Unit tests for utilities and helpers
- Integration tests for user flows
- Accessibility testing

## ♿ Accessibility

- **Semantic HTML5** structure
- **ARIA attributes** for screen readers
- **Keyboard navigation** support
- **Focus management** and indicators
- **Color contrast** compliance
- **Screen reader** optimization

## 📈 Performance

- **Code splitting** with React.lazy
- **Image lazy loading** and optimization
- **Bundle optimization** with Vite
- **Tree shaking** for unused code
- **Performance monitoring** ready

## 🌐 SEO

- **Meta tags** and Open Graph
- **Structured data** markup
- **Sitemap** generation ready
- **Robots.txt** configuration
- **Social media** optimization

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel --prod
```

### Deploy to Netlify
```bash
npm run build
# Upload dist/ folder to Netlify
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Design inspiration from professional vehicle auction platforms
- Icons from [Lucide React](https://lucide.dev/)
- UI components built with [Tailwind CSS](https://tailwindcss.com/)
- Form handling with [React Hook Form](https://react-hook-form.com/)

## 📞 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

---

**Built with ❤️ using modern web technologies**
