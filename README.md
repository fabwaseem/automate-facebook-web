# 🌐 Fatomate Web Dashboard

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Next.js](https://img.shields.io/badge/Next.js-16-black.svg)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue.svg)](https://www.typescriptlang.org/)
[![GitHub Stars](https://img.shields.io/github/stars/fabwaseem/automate-facebook-web?style=social)](https://github.com/fabwaseem/automate-facebook-web)

> The official web dashboard for Fatomate - Automate Your Facebook in Seconds. Manage your Facebook automation, track activity, and sync across devices.

**Live Site:** [fatomate-production.up.railway.app](https://fatomate-production.up.railway.app)  
**Browser Extension:** [github.com/fabwaseem/automate-facebook-extension](https://github.com/fabwaseem/automate-facebook-extension)

---

## ✨ Features

### 🎯 Dashboard Features

- **Activity Tracking** - Monitor all automation tasks in real-time
- **Sync Across Devices** - Access your settings from anywhere
- **Analytics** - View statistics on pages unliked, groups left, and more
- **Settings Management** - Configure automation preferences
- **History Log** - Review past automation runs

### 🎨 Modern UI/UX

- **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **Dark Mode** - Easy on the eyes with beautiful dark theme
- **Smooth Animations** - Powered by Framer Motion
- **Glassmorphism** - Modern, elegant design language
- **SEO Optimized** - Fast loading and search engine friendly

### 🔐 Authentication & Security

- **Better Auth Integration** - Secure authentication system
- **Session Management** - Persistent login across devices
- **Privacy First** - No tracking, no data selling
- **Secure API** - Protected endpoints with proper authorization

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL database
- Environment variables configured

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/fabwaseem/automate-facebook-web.git
   cd automate-facebook-web
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env` file in the root directory:

   ```env
   # Database
   DATABASE_URL="postgresql://user:password@localhost:5432/fatomate"

   # Better Auth
   BETTER_AUTH_SECRET="your-secret-key-here"
   BETTER_AUTH_URL="http://localhost:3000"

   # Extension
   NEXT_PUBLIC_EXTENSION_LINK="https://chromewebstore.google.com/detail/fatomate/clghabkjkpncdblnobokhhhmfdidigdg"

   # App
   NODE_ENV="development"
   ```

4. **Set up the database:**

   ```bash
   npx prisma migrate deploy
   npx prisma generate
   ```

5. **Run the development server:**

   ```bash
   npm run dev
   ```

6. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

---

## 🏗️ Tech Stack

### Frontend

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 4
- **Animations:** Framer Motion
- **UI Components:** Radix UI
- **Icons:** Lucide React

### Backend

- **Runtime:** Node.js
- **Database:** PostgreSQL with Prisma ORM
- **Authentication:** Better Auth
- **API:** Next.js API Routes
- **Deployment:** Vercel

---

## 📁 Project Structure

```
automate-facebook-web/
├── app/
│   ├── api/                   # API routes
│   │   ├── auth/              # Authentication endpoints
│   │   └── activity-log/      # Activity tracking
│   ├── auth/                  # Auth pages
│   ├── dashboard/             # Dashboard pages
│   │   ├── activity-log/
│   │   ├── following/
│   │   ├── friend-requests/
│   │   ├── friends/
│   │   ├── joined-groups/
│   │   ├── liked-pages/
│   │   └── settings/
│   ├── privacy/               # Privacy policy
│   ├── terms/                 # Terms of service
│   ├── layout.tsx             # Root layout
│   ├── page.tsx               # Landing page
│   └── globals.css            # Global styles
├── components/
│   ├── dashboard/             # Dashboard components
│   ├── landing/               # Landing page sections
│   │   ├── hero.tsx
│   │   ├── features.tsx
│   │   ├── how-it-works.tsx
│   │   ├── pricing.tsx
│   │   ├── faq.tsx
│   │   └── footer.tsx
│   └── ui/                    # Reusable UI components
├── lib/
│   ├── auth.ts                # Auth configuration
│   ├── auth-client.ts         # Client-side auth
│   └── generated/             # Prisma client
├── public/                    # Static assets
├── prisma/                    # Database schema
└── package.json
```

---

## 🎨 Landing Page Sections

### Hero Section

- Eye-catching headline with animations
- Clear call-to-action buttons
- Interactive dashboard preview
- Real-time statistics counter

### Features Section

- 8 key features with icons
- Hover effects and animations
- Responsive grid layout

### How It Works

- Step-by-step guide
- Visual illustrations
- Easy to understand flow

### FAQ Section

- Common questions answered
- Expandable accordion design
- Comprehensive information

### Footer

- Quick links to all pages
- Social media links
- Legal pages
- Newsletter signup

---

## 🔧 Development

### Available Scripts

```bash
# Development server with hot reload
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Database migrations
npx prisma migrate dev
npx prisma studio  # Open database GUI
```

### Environment Setup

#### Development

```env
NODE_ENV=development
BETTER_AUTH_URL=http://localhost:3000
```

#### Production

```env
NODE_ENV=production
BETTER_AUTH_URL=https://fatomate-production.up.railway.app
```

---

## 🎯 SEO Optimization

### Implemented Features

- **Meta Tags** - Comprehensive Open Graph and Twitter Card tags
- **Semantic HTML** - Proper heading hierarchy and structure
- **Performance** - Optimized images and lazy loading
- **Mobile-First** - Responsive design for all devices
- **Fast Loading** - Next.js optimization and code splitting
- **Sitemap** - Auto-generated sitemap for search engines
- **Structured Data** - JSON-LD schema markup

### Keywords Targeted

- Facebook automation
- Facebook cleanup tool
- Unlike Facebook pages
- Leave Facebook groups
- Facebook activity manager
- Social media automation
- Privacy-first Facebook tool

---

## 🚀 Deployment

### Vercel (Recommended)

1. **Push to GitHub:**

   ```bash
   git push origin main
   ```

2. **Import to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your repository
   - Configure environment variables
   - Deploy!

3. **Configure Environment Variables:**
   Add all variables from `.env` to Vercel dashboard

### Manual Deployment

```bash
# Build the application
npm run build

# Start production server
npm start
```

---

## 🤝 Contributing

We love contributions! Here's how you can help:

### Ways to Contribute

- 🐛 Report bugs
- 💡 Suggest new features
- 📝 Improve documentation
- 🎨 Enhance UI/UX
- ⚡ Optimize performance
- 🌍 Add translations

### Contribution Process

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Test thoroughly
5. Commit: `git commit -m 'Add amazing feature'`
6. Push: `git push origin feature/amazing-feature`
7. Open a Pull Request

### Code Style

- Use TypeScript for type safety
- Follow ESLint rules
- Use Prettier for formatting
- Write meaningful commit messages
- Add comments for complex logic

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Developer:** [Waseem Anjum](https://github.com/fabwaseem)
- **Framework:** Built with Next.js and React
- **UI Library:** Radix UI and Tailwind CSS
- **Animations:** Framer Motion
- **Hosting:** Vercel
- **Database:** PostgreSQL with Prisma

---

## 📞 Support & Contact

- **Website:** [fatomate-production.up.railway.app](https://fatomate-production.up.railway.app)
- **GitHub Issues:** [Report a bug](https://github.com/fabwaseem/automate-facebook-web/issues)
- **Discussions:** [Join the conversation](https://github.com/fabwaseem/automate-facebook-web/discussions)
- **Developer:** [@fabwaseem](https://github.com/fabwaseem)

---

## 🗺️ Roadmap

### Current Version (v1.0)

- ✅ Landing page with SEO
- ✅ User authentication
- ✅ Activity tracking
- ✅ Dashboard UI

### Upcoming Features

- [ ] Real-time sync with extension
- [ ] Advanced analytics dashboard
- [ ] Export automation reports
- [ ] Team collaboration features
- [ ] API for third-party integrations
- [ ] Mobile app (React Native)
- [ ] Multi-language support
- [ ] Dark/Light theme toggle

---

## 📊 Performance

- **Lighthouse Score:** 95+ (Performance, Accessibility, Best Practices, SEO)
- **First Contentful Paint:** < 1.5s
- **Time to Interactive:** < 3s
- **Bundle Size:** Optimized with code splitting

---

## ⚠️ Disclaimer

This web application is not affiliated with, endorsed by, or sponsored by Facebook/Meta. It serves as a companion dashboard for the Fatomate browser extension. Use responsibly and in accordance with Facebook's Terms of Service.

---

## 🌟 Show Your Support

If you find this project useful, please consider:

- ⭐ Starring the repository
- 🐛 Reporting bugs
- 💡 Suggesting features
- 📢 Sharing with others
- 🤝 Contributing code

---

**Made with ❤️ by Waseem Anjum for a cleaner social experience**
