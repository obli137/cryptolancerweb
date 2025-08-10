# Cryptolancer - Decentralized Talent Marketplace

A modern, professional website for Cryptolancer, a Web3 startup building a decentralized marketplace that connects freelance talent with companies through blockchain-powered smart contracts.

## 🚀 Features

- **Modern Design**: Clean, minimalist design with the Cryptolancer brand identity
- **Responsive**: Mobile-first responsive design
- **Animations**: Smooth animations using Framer Motion
- **Performance**: Optimized for speed and performance
- **Accessibility**: Built with accessibility in mind

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: TailwindCSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Language**: TypeScript
- **Fonts**: Inter (Google Fonts)

## 📁 Project Structure

```
├── app/
│   ├── globals.css          # Global styles and TailwindCSS
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Main page component
├── components/
│   ├── Header.tsx           # Navigation header
│   ├── Hero.tsx             # Landing section
│   ├── About.tsx            # About section
│   ├── HowItWorks.tsx       # How it works section
│   ├── Roadmap.tsx          # Development roadmap
│   ├── Contact.tsx          # Contact form
│   └── Footer.tsx           # Footer component
├── public/
│   └── logos/               # Logo assets
├── logos/                   # Original logo files
└── package.json             # Dependencies and scripts
```

## 🎨 Design System

### Colors
- **Primary**: #FF1E1E (Cryptolancer red)
- **Background**: White
- **Text**: Black/Gray scale
- **Accents**: Various grays for UI elements

### Typography
- **Primary Font**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700

### Components
- **Buttons**: Rounded with hover effects
- **Cards**: Soft shadows with hover animations
- **Sections**: Generous padding and spacing

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Copy the logo**:
   ```bash
   cp logos/logo_01-positivo.png public/logos/
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📱 Sections

### 1. Hero Section
- Main headline: "Decentralized Talent. Transparent Work."
- Subheadline explaining the value proposition
- CTA buttons for waitlist and learn more
- Feature highlights with icons

### 2. About Section
- Explains what Cryptolancer is
- Key differences from traditional platforms
- Benefits of blockchain technology
- Visual cards with icons

### 3. How It Works
- 5-step process explanation
- Visual timeline with icons
- Step-by-step breakdown
- CTA for getting started

### 4. Roadmap
- Animated timeline
- Development milestones
- Current and upcoming features
- Community engagement

### 5. Contact/Join
- Email capture form
- Social media links
- Success state handling
- Community links

### 6. Footer
- Logo and description
- Quick navigation links
- Social media links
- Copyright information

## 🎯 Key Features

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Flexible grid layouts
- Touch-friendly interactions

### Animations
- Framer Motion for smooth animations
- Scroll-triggered animations
- Hover effects on interactive elements
- Loading states and transitions

### Performance
- Next.js App Router for optimal performance
- Image optimization with Next.js Image component
- CSS-in-JS with TailwindCSS
- Lazy loading for components

### Accessibility
- Semantic HTML structure
- ARIA labels where needed
- Keyboard navigation support
- High contrast ratios

## 🔧 Customization

### Brand Colors
Update the primary color in `tailwind.config.js`:
```javascript
colors: {
  primary: '#FF1E1E', // Your brand color
}
```

### Content
All content is easily editable in the component files. Update text, links, and images as needed.

### Styling
Use TailwindCSS classes for consistent styling. Custom components are defined in `globals.css`.

## 📄 License

This project is proprietary to Cryptolancer. All rights reserved.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For questions or support, contact the Cryptolancer team at hello@cryptolancer.com

---

Built with ❤️ for the future of decentralized work. 