# aPOS - Modern Point of Sale System

<div align="center">
  <img src="https://via.placeholder.com/200x200/0066cc/ffffff?text=aPOS" alt="aPOS Logo" width="200" height="200" style="border-radius: 20px;"/>
  
  [![Next.js](https://img.shields.io/badge/Next.js-15.4.6-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
  [![React](https://img.shields.io/badge/React-18+-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.0+-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
  
  **A comprehensive, modern Point of Sale system built with Next.js 15, TypeScript, and cutting-edge web technologies.**
  
  [🚀 Live Demo](#) • [📖 Documentation](#features) • [🐛 Report Bug](https://github.com/Simba26git/aPOS/issues) • [💡 Request Feature](https://github.com/Simba26git/aPOS/issues)
</div>

---

## 🌟 Overview

aPOS is a full-featured, modern Point of Sale system designed for retail businesses of all sizes. Built with the latest web technologies, it offers a seamless experience for inventory management, sales processing, receipt printing, and comprehensive business analytics.

### ✨ Why aPOS?

- **🚀 Modern Tech Stack**: Built with Next.js 15, TypeScript, and React 18
- **💼 Business Ready**: Complete POS functionality with professional features
- **🔧 Hardware Integration**: Support for barcode scanners and thermal printers
- **📱 Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **🎨 Beautiful UI**: Modern, intuitive interface built with Tailwind CSS
- **🔐 Secure**: Role-based access control and permission management
- **📊 Analytics**: Comprehensive reporting and business insights

---

## 🎯 Features

### 🛍️ **Core POS Functionality**
- **Product Management**: Add, edit, delete, and organize products with categories
- **Inventory Tracking**: Real-time stock management with low stock alerts
- **Barcode Support**: Generate and scan barcodes for products
- **Multi-payment Methods**: Cash, Card, Mobile Money, Bank Transfer
- **Receipt Printing**: Professional receipts with customizable templates
- **Tax Calculation**: Flexible tax configuration and automatic calculation

### 🔧 **Hardware Integration**
- **Barcode Scanners**: Support for USB HID and dedicated barcode scanners
  - Symbol, Honeywell, Datalogic, Metrologic scanners
  - Automatic barcode detection and product lookup
- **Thermal Printers**: Integration with popular receipt printers
  - Epson, Bixolon, Star, Citizen printer support
  - Text-based receipts optimized for thermal printing
- **Web APIs**: Utilizes Web USB, Serial, and Bluetooth APIs for device communication

### 👥 **User Management & Security**
- **Role-Based Access Control**: Admin, Manager, Cashier roles with specific permissions
- **User Profiles**: Individual user accounts with customizable settings
- **Profile Picture Upload**: Professional user profile management
- **Permission System**: Granular control over system features and actions
- **Activity Logging**: Track user actions and system events

### 📊 **Business Intelligence**
- **Sales Analytics**: Daily, weekly, monthly sales reports
- **Product Performance**: Best-selling products and category analysis
- **Staff Performance**: Individual cashier sales tracking
- **Financial Reports**: Revenue, profit, and tax reports
- **Real-time Dashboard**: Live business metrics and KPIs

### ⚙️ **Administration**
- **Business Settings**: Store information, contact details, branding
- **Receipt Customization**: Logo upload, footer messages, layout options
- **Staff Management**: Add, edit, activate/deactivate staff members
- **System Configuration**: Tax rates, discount settings, payment methods
- **Data Management**: Backup, restore, and data export capabilities

### 🎨 **User Experience**
- **Modern UI/UX**: Clean, intuitive interface with smooth animations
- **Responsive Design**: Optimized for all screen sizes and devices
- **Dark/Light Mode**: Theme switching for user preference
- **Search & Filter**: Quick product search and advanced filtering
- **Keyboard Shortcuts**: Efficient operation with keyboard navigation
- **Toast Notifications**: Real-time feedback for user actions

---

## 🛠️ Technology Stack

### **Frontend**
- **Next.js 15.4.6** - React framework with App Router
- **React 18** - Modern React with hooks and concurrent features
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling framework
- **Framer Motion** - Smooth animations and transitions
- **Lucide React** - Beautiful icon library

### **State Management**
- **Zustand** - Lightweight state management
- **Local Storage Persistence** - Client-side data persistence
- **Real-time Updates** - Live data synchronization

### **UI Components**
- **shadcn/ui** - High-quality, accessible components
- **Radix UI** - Unstyled, accessible component primitives
- **React Hook Form** - Performant forms with validation
- **Sonner** - Beautiful toast notifications

### **Development Tools**
- **ESLint** - Code linting and quality checks
- **Prettier** - Code formatting
- **Turbopack** - Fast development builds
- **TypeScript Strict Mode** - Enhanced type checking

---

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18.0.0 or higher)
- **npm** or **yarn** package manager
- **Git** for version control

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Simba26git/aPOS.git
   cd aPOS/modern-pos
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

### Default Login Credentials

- **Admin Account**
  - Email: `admin@pos.com`
  - Password: `admin123`

- **Manager Account**
  - Email: `manager@pos.com`
  - Password: `manager123`

- **Cashier Account**
  - Email: `cashier@pos.com`
  - Password: `cashier123`

---

## 📱 Usage Guide

### **Getting Started with aPOS**

1. **Login**: Use the provided credentials or create a new account
2. **Setup Business**: Configure your store information in Settings
3. **Add Products**: Create your product catalog with categories and pricing
4. **Configure Hardware**: Connect barcode scanners and thermal printers
5. **Start Selling**: Process sales through the intuitive POS interface

### **Key Workflows**

#### 🛒 **Processing a Sale**
1. Select products by clicking or scanning barcodes
2. Review items in the cart sidebar
3. Apply discounts if needed
4. Choose payment method (Cash, Card, etc.)
5. Print receipt automatically

#### 📦 **Managing Inventory**
1. Navigate to Admin → Inventory
2. Add new products with details and images
3. Set stock levels and reorder points
4. Generate barcodes for products
5. Track stock movements and adjustments

#### 👥 **Managing Staff**
1. Go to Admin → Staff
2. Add new staff members with roles
3. Set permissions and access levels
4. Monitor staff performance and sales

---

## 🔧 Hardware Integration

### **Supported Barcode Scanners**
- Symbol LS2208, LS4208
- Honeywell Voyager 1200g, 1400g
- Datalogic QuickScan QD2430
- Metrologic MS7580
- Generic USB HID scanners

### **Supported Thermal Printers**
- Epson TM-T88V, TM-T20
- Bixolon SRP-350, SRP-380
- Star TSP143
- Citizen CT-S310

### **Connection Methods**
- **USB**: Direct USB connection for scanners and printers
- **Bluetooth**: Wireless connectivity for mobile devices
- **Serial**: RS232 serial connection for legacy printers
- **Network**: WiFi-enabled printers and scanners

---

## 📊 Screenshots

### Dashboard
![Dashboard](https://via.placeholder.com/800x450/f8f9fa/6c757d?text=Dashboard+Screenshot)

### POS Interface
![POS Interface](https://via.placeholder.com/800x450/f8f9fa/6c757d?text=POS+Interface+Screenshot)

### Inventory Management
![Inventory](https://via.placeholder.com/800x450/f8f9fa/6c757d?text=Inventory+Management+Screenshot)

### Sales Reports
![Reports](https://via.placeholder.com/800x450/f8f9fa/6c757d?text=Sales+Reports+Screenshot)

---

## 🗺️ Roadmap

### **Version 2.0 (Coming Soon)**
- [ ] **Cloud Synchronization**: Multi-device data sync
- [ ] **Mobile Apps**: iOS and Android companion apps
- [ ] **Advanced Analytics**: AI-powered insights and forecasting
- [ ] **Multi-store Support**: Manage multiple store locations
- [ ] **API Integration**: Third-party service integrations

### **Version 2.1**
- [ ] **E-commerce Integration**: Online store connectivity
- [ ] **Customer Management**: CRM features and loyalty programs
- [ ] **Advanced Reporting**: Custom report builder
- [ ] **Webhook Support**: Real-time integrations

### **Future Features**
- [ ] **Offline Mode**: Work without internet connectivity
- [ ] **Voice Commands**: Voice-activated POS operations
- [ ] **AR/VR Support**: Immersive inventory management
- [ ] **Blockchain**: Secure transaction recording

---

## 🤝 Contributing

We welcome contributions from the community! Here's how you can help:

### **How to Contribute**

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/amazing-feature`)
3. **Commit your changes** (`git commit -m 'Add some amazing feature'`)
4. **Push to the branch** (`git push origin feature/amazing-feature`)
5. **Open a Pull Request**

### **Contribution Guidelines**

- Follow the existing code style and conventions
- Write clear, descriptive commit messages
- Add tests for new features
- Update documentation as needed
- Ensure all tests pass before submitting

### **Types of Contributions**
- 🐛 Bug fixes
- ✨ New features
- 📚 Documentation improvements
- 🎨 UI/UX enhancements
- ⚡ Performance optimizations
- 🧪 Test coverage improvements

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

### **MIT License Summary**
- ✅ Commercial use
- ✅ Modification
- ✅ Distribution
- ✅ Private use
- ❌ Liability
- ❌ Warranty

---

## 👨‍💻 Developer

<div align="center">
  <img src="https://via.placeholder.com/150x150/0066cc/ffffff?text=SG" alt="Developer" width="150" height="150" style="border-radius: 50%;"/>
  
  **Simbarashe (Simba) Gunundu**
  
  *Full-Stack Developer & POS System Architect*
  
  📍 Mabelreign, Harare, Zimbabwe
  
  [![Email](https://img.shields.io/badge/Email-gunundusimbarashe@gmail.com-red?style=for-the-badge&logo=gmail)](mailto:gunundusimbarashe@gmail.com)
  [![Phone](https://img.shields.io/badge/Phone-+263778142466-green?style=for-the-badge&logo=whatsapp)](tel:+263778142466)
  [![GitHub](https://img.shields.io/badge/GitHub-Simba26git-black?style=for-the-badge&logo=github)](https://github.com/Simba26git)
  
</div>

### **About the Developer**

Simbarashe is a passionate full-stack developer with expertise in modern web technologies and business applications. Based in Harare, Zimbabwe, he specializes in creating robust, scalable solutions for small to medium businesses.

**Skills & Expertise:**
- **Frontend**: React, Next.js, TypeScript, Tailwind CSS
- **Backend**: Node.js, Express, Database Design
- **Mobile**: React Native, Cross-platform development
- **Tools**: Git, Docker, CI/CD, Cloud Deployment
- **Business**: POS Systems, E-commerce, CRM Solutions

---

## 📞 Support & Contact

### **Getting Help**

- **📖 Documentation**: Check this README and code comments
- **🐛 Bug Reports**: [Create an issue](https://github.com/Simba26git/aPOS/issues)
- **💡 Feature Requests**: [Request a feature](https://github.com/Simba26git/aPOS/issues)
- **💬 Discussions**: [GitHub Discussions](https://github.com/Simba26git/aPOS/discussions)

### **Direct Contact**

For business inquiries, custom development, or technical support:

- **📧 Email**: [gunundusimbarashe@gmail.com](mailto:gunundusimbarashe@gmail.com)
- **📱 WhatsApp**: [+263778142466](https://wa.me/263778142466)
- **🐙 GitHub**: [@Simba26git](https://github.com/Simba26git)

---

## 🙏 Acknowledgments

Special thanks to:

- **Next.js Team** - For the amazing React framework
- **Vercel** - For hosting and deployment platform
- **Tailwind CSS** - For the utility-first CSS framework
- **shadcn/ui** - For the beautiful component library
- **Open Source Community** - For the tools and libraries that made this possible

---

## 📈 Stats

<div align="center">
  
  ![GitHub repo size](https://img.shields.io/github/repo-size/Simba26git/aPOS?style=for-the-badge)
  ![GitHub last commit](https://img.shields.io/github/last-commit/Simba26git/aPOS?style=for-the-badge)
  ![GitHub stars](https://img.shields.io/github/stars/Simba26git/aPOS?style=for-the-badge)
  ![GitHub forks](https://img.shields.io/github/forks/Simba26git/aPOS?style=for-the-badge)
  
  **Made with ❤️ in Zimbabwe**
  
</div>

---

<div align="center">
  <sub>Built with passion by <a href="https://github.com/Simba26git">Simbarashe Gunundu</a></sub>
</div>
