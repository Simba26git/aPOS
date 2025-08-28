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
- **Real-time Product Display**: Visual product grid with images and pricing (✅ *Live in screenshots*)
- **Category-based Navigation**: Intuitive product filtering by Beverages, Food, Electronics, Clothing, etc.
- **Barcode Support**: Generate and scan barcodes for products with search integration
- **Shopping Cart**: Real-time cart updates with "Add products to get started" guidance
- **Multi-payment Methods**: Cash, Card, Mobile Money, Bank Transfer
- **Receipt Printing**: Professional receipts with customizable templates
- **Tax Calculation**: Flexible tax configuration and automatic calculation

### 🔧 **Hardware Integration** 
- **Live Hardware Status**: Real-time display showing "2 Connected" devices (✅ *Visible in POS interface*)
- **Barcode Scanners**: Support for USB HID and dedicated barcode scanners
  - Symbol, Honeywell, Datalogic, Metrologic scanners (✅ *1 Scanner detected*)
  - Automatic barcode detection and product lookup
- **Thermal Printers**: Integration with popular receipt printers
  - Epson, Bixolon, Star, Citizen printer support (✅ *1 Printer detected*)
  - Text-based receipts optimized for thermal printing
- **Web APIs**: Utilizes Web USB, Serial, and Bluetooth APIs for device communication
- **Hardware Management**: Dedicated admin section for device configuration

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

## 🎯 **Live System Demonstration**

Based on the actual running system screenshots:

### ✅ **Admin Dashboard Features (Live)**
- **Real-time Analytics**: Today's Revenue: US$0.00, Total Revenue: US$0.00
- **Inventory Tracking**: 0 products, 0 inventory alerts (ready for product setup)
- **Quick Access Cards**: Security Center, Inventory, Reports, Settings
- **User Authentication**: Successfully logged in as "Admin User" with email admin@pos.com
- **Professional UI**: Dark theme with blue accents and clean typography
- **Navigation**: Complete sidebar with Dashboard, Inventory, Sales, Staff, Transactions, Reports, Hardware, Activity, Profile, Settings

### ✅ **POS/Cashier Interface Features (Live)**
- **Hardware Status**: Displaying "2 Connected" devices (1 Scanner, 1 Printer)
- **Product Categories**: Colorful category tabs - All Products, Beverages, Food, Electronics, Clothing, Snacks, Office Supplies
- **Product Grid**: Live products displayed with images and prices:
  - Coca Cola 500ml - US$2.50
  - Sprite 500ml - US$2.50  
  - Bottled Water 1L - US$1.00
  - Chicken Burger - US$8.50
  - Pizza Margherita - US$12.00
  - USB Cable Type-C - US$15.00
- **Shopping Cart**: Empty cart with "Add products to get started" guidance
- **Search Integration**: "Search products or scan barcode..." functionality
- **Online Status**: System showing "Online" connectivity
- **User Interface**: Clean, modern design optimized for cashier workflow

### ✅ **Hardware Integration (Live)**
- **Scanner Status**: 1 barcode scanner successfully detected and connected
- **Printer Status**: 1 thermal printer successfully detected and connected  
- **Real-time Monitoring**: Hardware status prominently displayed in POS interface
- **Device Management**: Hardware section available in admin navigation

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

1. **Login**: Use the provided credentials (admin@pos.com / admin123)
2. **Admin Dashboard**: View real-time business metrics and quick access cards
3. **Switch to POS**: Navigate to the cashier interface for sales processing
4. **Hardware Check**: Verify connected devices (scanners: 1, printers: 1)
5. **Start Selling**: Select products from categories and process transactions

### **Key Workflows**

#### 🛒 **Processing a Sale (Live Interface)**
1. **Select Category**: Choose from Beverages, Food, Electronics, Clothing, Snacks, Office Supplies
2. **Add Products**: Click on products like "Coca Cola 500ml (US$2.50)" to add to cart
3. **Scan Barcodes**: Use the search bar or connected barcode scanner
4. **Review Cart**: Check items in the right sidebar cart
5. **Process Payment**: Choose payment method and complete transaction
6. **Print Receipt**: Automatic receipt printing with connected thermal printer

#### 📦 **Managing Inventory (Admin Interface)**
1. **Navigate to Inventory**: Click Inventory in the admin sidebar
2. **Add Products**: Create new products with images, prices, and categories
3. **Set Categories**: Organize products into the visible categories (Food, Beverages, etc.)
4. **Monitor Stock**: Track inventory levels and set reorder points
5. **Generate Barcodes**: Create scannable barcodes for products

#### 👥 **Managing Staff (Admin Interface)**
1. **Go to Staff Section**: Access Staff from the admin navigation
2. **Add Team Members**: Create accounts with different roles (Admin, Manager, Cashier)
3. **Set Permissions**: Configure access levels for each role
4. **Monitor Activity**: Track staff login and sales performance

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

### Admin Dashboard
![Admin Dashboard](https://via.placeholder.com/800x450/1a1a1a/ffffff?text=Admin+Dashboard+-+Revenue+Analytics,+Inventory+Management,+User+Controls)

*Complete admin control panel with real-time analytics, inventory management, user controls, and system configuration*

### POS/Cashier Interface  
![POS Interface](https://via.placeholder.com/800x450/f8f9fa/1a1a1a?text=Modern+POS+-+Hardware+Status:+2+Connected,+Product+Categories,+Shopping+Cart)

*Modern cashier interface showing hardware status (2 devices connected), product categories, barcode scanning, and shopping cart functionality*

### Hardware Integration
![Hardware Status](https://via.placeholder.com/800x450/e8f5e8/2d5a2d?text=Hardware+Management+-+Scanners:+1,+Printers:+1,+Real-time+Detection)

*Real-time hardware detection and management showing connected barcode scanners and thermal printers*

### Key Interface Features
- **🖥️ Admin Dashboard**: Dark theme with comprehensive business metrics
- **🛒 POS Interface**: Clean, intuitive cashier interface with hardware status
- **📱 Responsive Design**: Optimized for tablets, desktops, and mobile devices
- **🔧 Hardware Integration**: Live connection status for scanners and printers
- **🎨 Modern UI**: Professional design with smooth animations and transitions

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
