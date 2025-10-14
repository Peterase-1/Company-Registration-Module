# 🎨 UI Design Specifications - Company Registration Module

## 📋 **Design System Overview**

### **Color Palette**
- **Primary Color**: #1967D2 (Blue)
- **Accent Color**: Light gray backgrounds
- **Typography**: Clean sans-serif (Poppins/Inter)
- **Button Radius**: 8-12px rounded corners
- **Form Spacing**: 24px vertical rhythm

---

## 🖼️ **Screen 1: Company Login**

### **File**: `Company Login.png`
### **Purpose**: Login form for company users

### **Layout Structure**
```
┌─────────────────────────────────────────────────────────┐
│  Left Column (50%)    │  Right Column (50%)            │
│  ┌─────────────────┐  │  ┌─────────────────────────────┐ │
│  │  IMG Placeholder │  │  │  Login Card                │ │
│  │  / Gradient      │  │  │  ┌─────────────────────────┐ │ │
│  │                 │  │  │  │  Email ID ✉️            │ │ │
│  │                 │  │  │  │  [________________]     │ │ │
│  │                 │  │  │  │                         │ │ │
│  │                 │  │  │  │  Login Method Toggle    │ │ │
│  │                 │  │  │  │  [Login with OTP]        │ │ │
│  │                 │  │  │  │                         │ │ │
│  │                 │  │  │  │  Password 🔒             │ │ │
│  │                 │  │  │  │  [________________]     │ │ │
│  │                 │  │  │  │                         │ │ │
│  │                 │  │  │  │  Forgot Password?       │ │ │
│  │                 │  │  │  │                         │ │ │
│  │                 │  │  │  │  [    Login    ]        │ │ │
│  │                 │  │  │  └─────────────────────────┘ │ │
│  │                 │  │  │                             │ │
│  │                 │  │  │  Don't have account? Sign up │ │
│  └─────────────────┘  │  └─────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

### **Form Fields**
| Field | Type | Icon | Placeholder |
|-------|------|------|-------------|
| Email ID | Text Input | ✉️ | "Enter your email" |
| Login Method | Toggle | - | "Login with OTP" |
| Password | Password Input | 🔒 | "Enter your password" |
| Forgot Password | Link | - | "Forgot Password?" |

### **Actions**
- **Primary**: "Login" (Blue filled button)
- **Secondary**: "Don't have an account? Sign up" (Link)

---

## 🖼️ **Screen 2: Company Registration**

### **File**: `Company Register.png`
### **Purpose**: Create a new company account

### **Layout Structure**
```
┌─────────────────────────────────────────────────────────┐
│  Left Column (50%)    │  Right Column (50%)            │
│  ┌─────────────────┐  │  ┌─────────────────────────────┐ │
│  │  IMG Placeholder │  │  │  Registration Form          │ │
│  │  / Gradient      │  │  │  ┌─────────────────────────┐ │ │
│  │                 │  │  │  │  Full Name               │ │ │
│  │                 │  │  │  │  [________________]     │ │ │
│  │                 │  │  │  │                         │ │ │
│  │                 │  │  │  │  Mobile Number +91       │ │ │
│  │                 │  │  │  │  [________________]     │ │ │
│  │                 │  │  │  │                         │ │ │
│  │                 │  │  │  │  Organization Email     │ │ │
│  │                 │  │  │  │  [________________]     │ │ │
│  │                 │  │  │  │                         │ │ │
│  │                 │  │  │  │  Gender: [M] [F] [Other] │ │ │
│  │                 │  │  │  │                         │ │ │
│  │                 │  │  │  │  Password               │ │ │
│  │                 │  │  │  │  [________________]     │ │ │
│  │                 │  │  │  │                         │ │ │
│  │                 │  │  │  │  Confirm Password       │ │ │
│  │                 │  │  │  │  [________________]     │ │ │
│  │                 │  │  │  │                         │ │ │
│  │                 │  │  │  │  ☐ I agree to privacy   │ │ │
│  │                 │  │  │  │                         │ │ │
│  │                 │  │  │  │  [    Register    ]     │ │ │
│  │                 │  │  │  └─────────────────────────┘ │ │
│  │                 │  │  │                             │ │
│  │                 │  │  │  Already have account? Login│ │
│  └─────────────────┘  │  └─────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

### **Form Fields**
| Field | Type | Placeholder | Notes |
|-------|------|-------------|-------|
| Full Name | Text Input | "Enter your full name" | - |
| Mobile Number | Input + Country Code | "+91" | Country selector |
| Organization Email | Text Input | "Enter company email" | Must be valid domain |
| Gender | Toggle Buttons | - | Male/Female/Other (pill style) |
| Password | Password Input | "Enter password" | - |
| Confirm Password | Password Input | "Confirm password" | - |
| Terms & Policy | Checkbox | "I agree to privacy policy" | - |

### **Actions**
- **Primary**: "Register" (Blue filled button)
- **Secondary**: "Already have an account? Login" (Link)

---

## 🖼️ **Screen 3: Verification Popup**

### **File**: `Company Register-1.png`
### **Purpose**: Final verification for new company accounts

### **Layout Structure**
```
┌─────────────────────────────────────────────────────────┐
│                    Modal Box (Centered)                  │
│  ┌─────────────────────────────────────────────────────┐ │
│  │  Title: "Great! Almost done. Please verify your     │ │
│  │         mobile number."                             │ │
│  │                                                     │ │
│  │  ┌─────────────────────────────────────────────────┐ │ │
│  │  │  ✅ Verification link sent to your email.        │ │ │
│  │  └─────────────────────────────────────────────────┘ │ │
│  │                                                     │ │
│  │  ┌─────────────────────────────────────────────────┐ │ │
│  │  │  📱 Enter OTP sent to (+91 92222*****442)      │ │ │
│  │  └─────────────────────────────────────────────────┘ │ │
│  │                                                     │ │
│  │  [Enter your OTP here]                            │ │
│  │                                                     │ │
│  │  Didn't receive OTP? Resend OTP                    │ │
│  │  Having trouble? Report issue                      │ │
│  │                                                     │ │
│  │  [Close]                    [Verify Mobile]        │ │
│  └─────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

### **Components**
| Component | Type | Content |
|-----------|------|---------|
| Title | Heading | "Great! Almost done. Please verify your mobile number." |
| Email Alert | Green Alert Box | "Verification link sent to your email." |
| Mobile Alert | Pink Alert Box | "Enter OTP sent to (+91 92222*****442)" |
| OTP Input | Text Input | "Enter your OTP here" |
| Helper Links | Links | "Didn't receive OTP? Resend OTP" / "Having trouble? Report issue" |

### **Actions**
- **Secondary**: "Close" (Outline button)
- **Primary**: "Verify Mobile" (Blue filled button)

---

## 🖼️ **Screen 4: Account Setup - Company Info (Step 1)**

### **File**: `24_Account Setup (Personal).png`
### **Purpose**: Step 1 of 5 in company onboarding

### **Layout Structure**
```
┌─────────────────────────────────────────────────────────┐
│  Header: Setup Progress (10% Completed)                │
│  Tabs: [Company Info] → Founding Info → Social → Contact│
│  ┌─────────────────────────────────────────────────────┐ │
│  │  Section 1: Logo & Banner Upload                    │ │
│  │  ┌─────────────┐  ┌─────────────────────────────────┐ │ │
│  │  │ Company Logo│  │ Banner Image (wider)            │ │ │
│  │  │ [Upload]    │  │ [Upload]                        │ │ │
│  │  │ Browse or   │  │ Browse or drop here.            │ │ │
│  │  │ drop here   │  │ Banner 1520×400. Max 5MB       │ │ │
│  │  └─────────────┘  └─────────────────────────────────┘ │ │
│  │                                                     │ │
│  │  Section 2: Company Details                        │ │
│  │  Company Name: [________________]                  │ │
│  │                                                     │ │
│  │  About Us: [Rich Text Editor]                      │ │
│  │  [B] [I] [U] [Link] [List] [Undo]                   │ │
│  │  ┌─────────────────────────────────────────────────┐ │ │
│  │  │ Write about your company here...                │ │ │
│  │  │                                                 │ │ │
│  │  └─────────────────────────────────────────────────┘ │ │
│  │                                                     │ │
│  │  [Save & Next →]                                   │ │
│  └─────────────────────────────────────────────────────┘ │
│  Footer: © 2021 Jobpilot - Job Board. All rights reserved. │
└─────────────────────────────────────────────────────────┘
```

### **Form Fields**
| Field | Type | Details |
|-------|------|---------|
| Company Logo | Image Upload | Dashed border, "Browse photo or drop here. A photo larger than 400px works best. Max 5MB." |
| Banner Image | Image Upload | Wider container, "Browse photo or drop here. Banner dimension 1520×400. Supported: JPG, PNG, Max 5MB." |
| Company Name | Text Input | "Enter your company name" |
| About Us | Rich Text Editor | Toolbar: Bold, Italic, Underline, Link, List, Undo |

### **Progress Indicator**
- **Current Step**: Company Info
- **Progress**: 10% Completed
- **Steps**: Company Info → Founding Info → Social Media Profile → Contact → Message

---

## 🖼️ **Screen 5: Account Setup - Founding Info (Step 2)**

### **File**: `25_Account Setup (Profile Info).png`
### **Purpose**: Step 2 - organization structure and background

### **Layout Structure**
```
┌─────────────────────────────────────────────────────────┐
│  Header: Setup Progress (25% Completed)                │
│  Tabs: Company Info → [Founding Info] → Social → Contact│
│  ┌─────────────────────────────────────────────────────┐ │
│  │  Organization Type: [Dropdown ▼]                   │ │
│  │  Industry Type: [Dropdown ▼]                       │ │
│  │  Team Size: [Dropdown ▼]                          │ │
│  │  Year of Establishment: [Date Picker 📅]           │ │
│  │  Company Website: 🌐 [________________]            │ │
│  │                                                     │ │
│  │  Company Vision: [Rich Text Editor]                │ │
│  │  [B] [I] [U] [Link] [List] [Undo]                  │ │
│  │  ┌─────────────────────────────────────────────────┐ │ │
│  │  │ Write your company vision here...                │ │ │
│  │  │                                                 │ │ │
│  │  └─────────────────────────────────────────────────┘ │ │
│  │                                                     │ │
│  │  [← Previous]              [Save & Next →]         │ │
│  └─────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

### **Form Fields**
| Field | Type | Options/Placeholder |
|-------|------|---------------------|
| Organization Type | Dropdown | Private Ltd, Partnership, Startup |
| Industry Type | Dropdown | IT, Marketing, Construction |
| Team Size | Dropdown | 1–10, 11–50, 51–200 |
| Year of Establishment | Date Picker | Calendar selector |
| Company Website | URL Input | 🌐 "Enter website URL" |
| Company Vision | Rich Text Editor | Same toolbar as previous step |

### **Navigation**
- **Left**: "← Previous" (Gray outline)
- **Right**: "Save & Next →" (Blue filled)

---

## 🖼️ **Screen 6: Account Setup - Social Links (Step 3)**

### **File**: `26_Account Setup (Social Links).png`
### **Purpose**: Step 3 - link company's social platforms

### **Layout Structure**
```
┌─────────────────────────────────────────────────────────┐
│  Header: Setup Progress (50% Completed)                │
│  Tabs: Company → Founding → [Social Media] → Contact   │
│  ┌─────────────────────────────────────────────────────┐ │
│  │  Social Link 1: [Facebook ▼] [________________]   │ │
│  │  Social Link 2: [Twitter ▼]  [________________]   │ │
│  │  Social Link 3: [Instagram ▼][________________]   │ │
│  │  Social Link 4: [YouTube ▼]  [________________]   │ │
│  │                                                     │ │
│  │  [+ Add New Social Link]                           │ │
│  │                                                     │ │
│  │  [← Previous]              [Save & Next →]         │ │
│  └─────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

### **Form Fields**
| Field | Type | Options |
|-------|------|---------|
| Social Link 1 | Dropdown + URL | Facebook, Twitter, Instagram, YouTube, LinkedIn |
| Social Link 2 | Dropdown + URL | Same options |
| Social Link 3 | Dropdown + URL | Same options |
| Social Link 4 | Dropdown + URL | Same options |
| Add New | Button | "+ Add New Social Link" |

### **Navigation**
- **Left**: "← Previous"
- **Right**: "Save & Next →"

---

## 🖼️ **Screen 7: Account Setup - Contact (Step 4)**

### **File**: `27_Account Setup (Contact).png`
### **Purpose**: Step 4 - contact and location details

### **Layout Structure**
```
┌─────────────────────────────────────────────────────────┐
│  Header: Setup Progress (75% Completed)                │
│  Tabs: Company → Founding → Social → [Contact]         │
│  ┌─────────────────────────────────────────────────────┐ │
│  │  Map Location: [________________]                  │ │
│  │  Phone: +91 [________________]                     │ │
│  │  Email: ✉️ [________________]                      │ │
│  │                                                     │ │
│  │  [← Previous]              [Finish Editing]        │ │
│  └─────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

### **Form Fields**
| Field | Type | Placeholder |
|-------|------|-------------|
| Map Location | Text Input | "Enter your office address or map link" |
| Phone | Input + Country Code | "+91" with country selector |
| Email | Text Input | ✉️ "info@company.com" |

### **Navigation**
- **Left**: "← Previous"
- **Right**: "Finish Editing" (Blue filled)

---

## 🖼️ **Screen 8: Account Setup - Completion (Step 5)**

### **File**: `28_Account Setup (Message).png`
### **Purpose**: Confirmation screen after setup completion

### **Layout Structure**
```
┌─────────────────────────────────────────────────────────┐
│                    Centered Card                        │
│  ┌─────────────────────────────────────────────────────┐ │
│  │  ✅ 🎉 Congratulations, your profile is 100%        │ │
│  │     complete!                                        │ │
│  │                                                     │ │
│  │  [Lorem ipsum description text...]                  │ │
│  │                                                     │ │
│  │  Progress: ████████████████████ 100% Completed     │ │
│  │                                                     │ │
│  │  [View Dashboard]    [View Profile]                │ │
│  └─────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

### **Components**
| Component | Type | Content |
|-----------|------|---------|
| Success Icon | Icon | ✅ Checkmark |
| Title | Heading | "🎉 Congratulations, your profile is 100% complete!" |
| Description | Text | Lorem ipsum placeholder text |
| Progress Bar | Progress | "100% Completed" |
| Action Buttons | Buttons | "View Dashboard" (Outline) / "View Profile" (Blue filled) |

---

## 🎨 **Component Specifications**

### **Buttons**
- **Primary**: Blue filled (#1967D2), rounded corners (8-12px)
- **Secondary**: Gray outline, same border radius
- **Text**: Clean sans-serif, proper contrast

### **Form Elements**
- **Input Fields**: Clean borders, proper spacing (24px vertical rhythm)
- **Dropdowns**: Consistent styling with chevron icons
- **Checkboxes**: Standard styling with proper labels
- **File Upload**: Dashed borders, drag-and-drop areas

### **Progress Indicators**
- **Progress Bar**: Horizontal blue bar with percentage
- **Step Indicators**: Clear visual hierarchy
- **Completion**: 100% with success messaging

### **Layout Principles**
- **Grid System**: Consistent spacing and alignment
- **Typography**: Clear hierarchy with proper font weights
- **Color Usage**: Primary blue for actions, gray for secondary elements
- **Responsive**: Mobile-friendly design patterns

---

## 🚀 **Implementation Notes**

### **Frontend Framework**
- **React 18** with Material-UI components
- **Redux Toolkit** for state management
- **React Hook Form** for form handling
- **React Router** for navigation

### **Styling Approach**
- **Material-UI Theme** with custom color palette
- **Responsive Design** using MUI Grid system
- **Component Library** for consistent UI elements
- **Custom Components** for specialized features

### **Key Features**
- **Multi-step Forms** with progress tracking
- **File Upload** with drag-and-drop functionality
- **Rich Text Editor** for company descriptions
- **Social Media Integration** for platform links
- **Responsive Design** for all screen sizes

This documentation provides a complete reference for implementing the Company Registration Module UI according to the provided design specifications.



