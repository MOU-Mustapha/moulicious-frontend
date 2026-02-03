# MOULICIOUS E-Commerce Platform

🛍️ A modern, feature-rich e-commerce application built with Angular 19, Material Design, and real-time capabilities.

## ✨ Features

### 🎨 Modern UI/UX

- **Material Design**: Beautiful Material Angular components
- **Responsive Design**: Mobile-first approach with Bootstrap 5
- **Animations**: Smooth scroll animations with AOS
- **Interactive Elements**: Emoji picker, carousel, notifications

### 🚀 Advanced Features

- **Real-time Updates**: Live notifications with SignalR
- **Product Gallery**: Owl carousel for product showcases
- **Shopping Cart**: Full cart functionality with toast notifications
- **User Experience**: Confetti celebrations, smooth transitions

### 🛠️ Technical Stack

- **Frontend**: Angular 19, TypeScript, SCSS
- **UI Framework**: Angular Material, Bootstrap 5
- **Real-time**: SignalR integration
- **Animations**: AOS (Animate On Scroll)
- **Build Tool**: Angular CLI with modern standalone components

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- Angular CLI 19+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/MOU-Mustapha/moulicious-frontend.git
cd moulicious-frontend

# Install dependencies
npm install

# Start development server
npm start
```

The application will be available at `http://localhost:4200/`

### Available Scripts

```bash
npm start          # Start development server
npm run build      # Build for production
npm run watch      # Build in watch mode
npm test           # Run unit tests
```

## 📁 Project Structure

```
src/
├── app/
│   ├── core/           # Core functionality and services
│   ├── layout/         # Layout components
│   ├── pages/          # Feature pages (products, cart, etc.)
│   ├── shared/         # Shared components and utilities
│   ├── http-configuration/  # HTTP interceptors and configuration
│   └── ...
├── environments/       # Environment configurations
├── types/             # TypeScript type definitions
├── scss/              # Global styles
└── ...
```

## 🎯 Key Features

### Shopping Experience

- Product browsing with advanced filtering
- Shopping cart management
- Wishlist functionality
- User authentication and profiles
- Order tracking

### Real-time Features

- Live stock updates
- Real-time notifications
- Chat support (if implemented)
- Order status updates

### UI/UX Highlights

- Material Design components
- Smooth animations and transitions
- Interactive product galleries
- Responsive mobile experience
- Accessibility features

## 🐳 Docker Support

The project includes Docker configuration for easy deployment:

```bash
# Build Docker image
docker build -t moulicious-ecommerce .

# Run container
docker run -p 80:80 moulicious-ecommerce
```

## 🌐 Browser Support

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)

## 📱 Mobile Compatibility

Fully responsive design optimized for:

- iOS Safari
- Chrome Mobile
- Samsung Internet
- Other modern mobile browsers

## 🔧 Development

### Code Quality

- TypeScript for type safety
- ESLint configuration
- Prettier for code formatting
- Unit tests with Jasmine/Karma

### Performance

- Lazy loading modules
- Optimized bundle sizes
- Image optimization
- Caching strategies

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

**Built with ❤️ using Angular 19 and modern web technologies**
