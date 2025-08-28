# How to Access and Control Permissions in Your POS System

## 🔐 Quick Access Guide

### **1. From POS Dashboard (Primary Method)**
- **Location**: Main POS screen (http://localhost:3002)
- **Who can access**: Admin and Manager users
- **How to find**: 
  - Look for the **blue "Security" card** on the main POS screen
  - Click the **"Manage Permissions"** button
  - OR use the **"Security" button** in the top header

### **2. From User Menu (Secondary Method)**  
- **Location**: Click your user avatar (top right corner)
- **Menu option**: "Security & Permissions"
- **Who can access**: Admin and Manager users

### **3. From Admin Panel (Full Access)**
- **Location**: User menu → "Admin Panel" → Security section
- **Who can access**: Admin users only

## 📊 What You Can Control

### **User Management Dashboard**
- ✅ **View all users** with their roles and status
- ✅ **Statistics overview**: Total users, active users, admins, cashiers
- ✅ **Add new users** with appropriate roles
- ✅ **Change user roles** (Admin, Manager, Cashier)
- ✅ **Enable/disable users** for security
- ✅ **View user permissions** for each role

### **Permission Categories**
1. **POS Operations**
   - Process sales
   - Accept different payment methods (cash, card, mobile, bank)
   - Price checking
   - Barcode scanning

2. **Cart Management**
   - Modify cart (add/remove items)
   - Clear entire cart
   - Apply discounts

3. **Transaction Control**
   - Void transactions
   - Process refunds
   - Manager overrides

4. **System Access**
   - Admin panel access
   - Reports viewing
   - User management

## 🎯 User Roles & Default Permissions

### **Admin Role**
- ✅ Full access to everything
- ✅ User management
- ✅ All POS operations
- ✅ System configuration

### **Manager Role**
- ✅ Advanced POS operations
- ✅ Void transactions
- ✅ User oversight
- ✅ Reports access
- ❌ Limited user management

### **Cashier Role**
- ✅ Basic POS operations
- ✅ Process sales
- ✅ Basic payment methods
- ❌ Cannot void transactions
- ❌ Limited system access

## 🚀 How to Test Permissions

### **Test Different User Levels**
1. **Login as Admin**: Full access to all features
2. **Login as Manager**: Advanced features + void transactions
3. **Login as Cashier**: Basic POS only, restricted features

### **What to Look For**
- 🔒 **Lock icons** on restricted buttons
- 🚫 **Disabled buttons** with explanatory text  
- 📢 **"Access Denied" notifications** when trying restricted actions
- 🎨 **Color coding**: Green (allowed), Gray (locked), Red (denied)

## ⚡ Quick Actions

### **Add a New Cashier**
1. Go to Security → "Add User" button
2. Enter name and email
3. Select "CASHIER" role
4. Save - they'll get basic POS permissions automatically

### **Promote User to Manager**
1. Find user in the list
2. Use the role dropdown
3. Change to "MANAGER"
4. They immediately get advanced permissions

### **Disable a User**
1. Find user in the list
2. Click the toggle switch
3. They'll be locked out of the system

## 🔍 Current System Status

**Active Users**: 5 sample users ready for testing
**Permission System**: Fully functional - not a demo
**Real-time Enforcement**: All POS operations check permissions
**Security Logging**: All permission violations are recorded

---

## 📍 Direct Links

- **Main POS Dashboard**: http://localhost:3002
- **Security Management**: http://localhost:3002/admin/security
- **Admin Panel**: http://localhost:3002/admin

**Note**: Make sure you're logged in as an Admin or Manager to access permission controls!
