# Autocal Systems Website

A comprehensive website for Autocal Systems, a precision calibration and validation services company specializing in healthcare and industrial equipment. The website features a modern, responsive design with full content management capabilities.

## Features

### 🏠 **Main Website**
- **Homepage**: Hero section, features showcase, company timeline, and contact information
- **Blog**: Dynamic blog system with categories and individual post pages
- **Careers**: Job postings and application system
- **Documentation**: Technical resources and service guides
- **Privacy Policy & Terms of Service**: Legal compliance pages

### 🔧 **Admin Panel**
- **Content Management**: Edit all website content including hero section, features, solutions, and company information
- **Blog Management**: Create, edit, and delete blog posts with categories
- **Career Management**: Post and manage job openings
- **User Authentication**: Secure admin login system
- **Real-time Updates**: All changes are immediately reflected on the website

### 📱 **Responsive Design**
- Mobile-first approach
- Optimized for all device sizes
- Modern UI with smooth animations
- Accessible navigation

## Typography & Design

### Fonts
The website uses a modern font stack inspired by Cast.ai's Söhne fonts:
- **Primary**: Space Grotesk (similar to Söhne)
- **Fallback**: Inter, system fonts
- **Monospace**: JetBrains Mono (similar to Söhne Mono)

### Font Features
- Optimized text rendering with antialiasing
- Font feature settings for better readability
- Responsive typography scaling
- Consistent letter spacing and line heights

## Public Access with ngrok

### Quick Setup
1. **Start the development server**:
   ```bash
   npm run dev
   ```

2. **Start ngrok tunnel**:
   ```bash
   ./start-ngrok.sh
   ```
   Or manually:
   ```bash
   ngrok http 3000
   ```

3. **Share the ngrok URL** with others to access your website from anywhere

### ngrok Benefits
- **Public Access**: Share your local development with anyone
- **HTTPS**: Secure connection with SSL certificate
- **Real-time**: Changes reflect immediately
- **Mobile Testing**: Test on real devices
- **Client Demos**: Show progress to clients instantly

### Current ngrok URL
Your website is accessible at: `https://ecc058d4a7c0.ngrok-free.app`

**Note**: The ngrok URL changes each time you restart ngrok (free tier). For a permanent URL, consider upgrading to ngrok Pro.

## Technology Stack

- **Frontend**: React 18 with Vite
- **Routing**: React Router v6
- **Styling**: Tailwind CSS
- **Icons**: Lucide React & Heroicons
- **Database**: Firebase Firestore
- **Authentication**: Firebase Auth
- **Deployment**: Vite build system

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Firebase project setup

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd autocal-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Firebase**
   - Create a Firebase project
   - Enable Firestore Database
   - Enable Authentication
   - Create a `.env` file with your Firebase config:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Access the admin panel**
   - Navigate to `/admin`
   - Create an admin account using Firebase Authentication
   - Username: `admin` (will be converted to `admin@autocal.com`)
   - Set your password

## Project Structure

```
src/
├── components/
│   ├── AdminPanel.jsx      # Main admin dashboard
│   ├── Blog.jsx           # Blog listing page
│   ├── BlogPost.jsx       # Individual blog post
│   ├── Careers.jsx        # Careers page
│   ├── Documentation.jsx  # Documentation page
│   ├── PrivacyPolicy.jsx  # Privacy policy
│   ├── TermsOfService.jsx # Terms of service
│   ├── Navbar.jsx         # Navigation component
│   ├── Footer.jsx         # Footer component
│   └── ...               # Other existing components
├── firebase.js            # Firebase configuration
├── App.jsx               # Main app component with routing
└── main.jsx              # App entry point
```

## Admin Panel Features

### Content Management
- **Hero Section**: Edit title, subtitle, and call-to-action buttons
- **Features**: Manage feature cards with icons, titles, and descriptions
- **Solutions**: Update service offerings and descriptions
- **Company Info**: Edit contact information and company details
- **Timeline**: Manage company milestones and history

### Blog Management
- **Create Posts**: Add new blog posts with title, excerpt, content, and category
- **Edit Posts**: Modify existing blog posts
- **Delete Posts**: Remove unwanted content
- **Categories**: Organize posts by service type (Calibration, Medical Equipment, etc.)

### Career Management
- **Job Postings**: Create and manage job openings
- **Job Details**: Include title, department, location, description, and requirements
- **Application Process**: Direct email integration for applications

## Firebase Collections

### `posts`
```javascript
{
  title: string,
  excerpt: string,
  content: string,
  category: string,
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### `careers`
```javascript
{
  title: string,
  department: string,
  location: string,
  description: string,
  requirements: string,
  type: string, // Full-time, Part-time, Contract, Internship
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### `siteContent`
```javascript
{
  hero: {
    title: string,
    subtitle: string,
    cta1: string,
    cta2: string
  },
  features: Array<{
    icon: string,
    title: string,
    description: string
  }>,
  solutions: Array<{
    icon: string,
    title: string,
    description: string
  }>,
  whyUs: {
    title: string,
    description: string,
    milestones: Array<{
      year: string,
      event: string
    }>
  },
  contact: {
    email: string,
    phone: string
  },
  updatedAt: timestamp
}
```

## Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

## Customization

### Adding New Pages
1. Create a new component in `src/components/`
2. Add the route to `src/App.jsx`
3. Update navigation in `src/components/Navbar.jsx`
4. Add footer links in `src/components/Footer.jsx`

### Modifying Content
- Use the admin panel for easy content updates
- All content is stored in Firebase and can be edited without code changes
- Changes are immediately reflected on the website

### Styling
- Uses Tailwind CSS for styling
- Custom CSS can be added to individual components
- Responsive design patterns are built-in

## Security

- Admin authentication required for content management
- Firebase security rules protect data
- Input validation on all forms
- Secure password requirements

## Support

For technical support or questions about the website:
- Email: autocalsystemsmed@gmail.com
- Phone: 9822136161

## License

© 2024 Autocal Systems. All rights reserved.

---

**Note**: This website is designed for Autocal Systems, an ISO/IEC 17025:2017, NABL, and AERB accredited company specializing in precision calibration services for healthcare and industrial equipment.