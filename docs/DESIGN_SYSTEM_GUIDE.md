# Complete Design System & Page Guide for Jobpilot

## Design System Overview

### Color Palette (HSL Format)
- **Primary Blue**: `225 73% 57%` - Main brand color used for buttons, links, active states
- **Primary Foreground**: `0 0% 100%` - White text on primary backgrounds
- **Background**: `0 0% 98%` - Light gray page background
- **Foreground**: `222 47% 11%` - Dark text color
- **Card**: `0 0% 100%` - White cards and panels
- **Secondary**: `210 17% 95%` - Light gray for secondary elements
- **Muted**: `210 17% 95%` - Muted backgrounds
- **Muted Foreground**: `215 16% 47%` - Gray text for secondary information
- **Border**: `214 32% 91%` - Light borders
- **Success**: `142 76% 36%` - Green for success messages
- **Destructive**: `0 84% 60%` - Red for errors/warnings

### Gradient Colors
- **Gradient Start**: `270 60% 80%` - Light purple
- **Gradient End**: `250 70% 60%` - Darker purple
- **Gradient Class**: `bg-gradient-purple` creates 180deg linear gradient from start to end

### Typography
- **Font Family**: System fonts (default React/Tailwind stack)
- **Heading Sizes**:
  - H1: `text-3xl font-bold` (30px, bold)
  - H2: `text-2xl font-bold` (24px, bold)
  - Logo: `text-2xl font-bold` (24px, bold)
- **Body Text**: `text-sm` (14px) or `text-base` (16px)
- **Small Text**: `text-sm` (14px)
- **Font Weights**:
  - Regular: `font-normal`
  - Medium: `font-medium`
  - Bold: `font-bold`
  - Light: `font-light` (used in placeholder text)

### Spacing System
- Container padding: `px-6 py-4` or `p-8`
- Card padding: `p-6`
- Form spacing: `space-y-4` or `space-y-6`
- Gap between elements: `gap-2`, `gap-4`, `gap-8`

### Border Radius
- Default radius: `0.5rem` (8px)
- Large: `rounded-lg` (8px)
- Medium: `rounded-md` (6px)
- Small: `rounded-sm` (4px)
- Logo/Icon containers: `rounded-lg`

### Form Elements
- **Input Height**: `h-12` (48px)
- **Button Height**: `h-10` (40px default), `h-12` (48px large)
- **Input Style**: White background, light border, rounded-md
- **Focus States**: Ring with primary color

### Icons
- **Logo Size**: `w-10 h-10` (40x40px)
- **Icon Size in Logo**: `w-6 h-6` (24x24px)
- **Regular Icons**: `w-5 h-5` (20x20px)
- **Icon Library**: Lucide React

---

## Page 1: Landing Page (Index)

### Layout Structure
- Full-screen centered layout with vertical centering
- Clean white background

### Content
1. **Logo Section** (Top):
   - Primary blue square container: `w-10 h-10 bg-primary rounded-lg`
   - Briefcase icon inside: `w-6 h-6 text-primary-foreground`
   - "Jobpilot" text next to logo: `text-2xl font-bold text-foreground`
   - Centered with `flex items-center gap-2 justify-center`

2. **Main Content**:
   - Heading: "Welcome to Jobpilot" - `text-3xl font-bold text-center mb-4`
   - Subtext: "Your gateway to amazing career opportunities" - `text-muted-foreground text-center mb-8`

3. **Action Buttons** (Horizontal layout):
   - Container: `flex gap-4 justify-center`
   - Login Button: Primary variant, "Login" text
   - Register Button: Outline variant, "Register" text

---

## Page 2: Company Login

### Layout Structure
- Full-screen split layout: `min-h-screen flex`
- Two-column design on desktop (50/50 split)
- Responsive: single column on mobile

### Left Side (Hidden on mobile, `lg:flex lg:w-1/2`)
- **Background**: `bg-gradient-purple` (purple gradient)
- **Content**: Centered placeholder
  - Text: "IMG Placeholder" - `text-white/80 text-6xl font-light`
  - Centered: `flex items-center justify-center p-12`

### Right Side (`w-full lg:w-1/2`)
- **Background**: `bg-background` (light gray)
- **Padding**: `p-8`
- **Content Container**: `max-w-md` width, centered vertically and horizontally

#### Header Section
1. **Logo** (same as landing page):
   - Blue rounded square with briefcase icon
   - "Jobpilot" text beside it
   - Margin bottom: `mb-8`

2. **Title**:
   - "Login as a Company" - `text-3xl font-bold text-foreground mb-2`

#### Form Section (`space-y-6`)
1. **Email Field**:
   - Label: "Email ID" - `text-sm font-medium`
   - Input: White background, `h-12`, rounded-md
   - Type: email, required

2. **OTP Link** (Right-aligned):
   - "Login with OTP" - `text-sm text-primary hover:underline`
   - Position: `text-right`

3. **Password Field**:
   - Label: "Enter your password" - `text-sm font-medium`
   - Input: White background, `h-12`, rounded-md, type password
   - Required field

4. **Forgot Password Link** (Right-aligned):
   - 🔑 emoji + "Forgot Password ?" text
   - `text-sm text-primary hover:underline inline-flex items-center gap-1`

5. **Submit Button**:
   - Full width: `w-full`
   - Height: `h-12`
   - Text: "Login" - `text-base font-medium`
   - Primary variant (blue background)

6. **Footer Text** (Centered):
   - "Don't have an account ?" in muted color
   - "Sign up" link in primary color with medium weight
   - `text-sm text-center`

---

## Page 3: Company Register

### Layout Structure
- Same split layout as Login page
- Left side: Purple gradient with placeholder
- Right side: Registration form

### Right Side Content

#### Header
- Logo with "Jobpilot" branding (same as login)
- Title: "Create your account as a Company" - `text-3xl font-bold mb-2`

#### Form (`space-y-4`)
1. **Full Name Field**:
   - Label: "Full name"
   - Input: `h-12`, white background
   - Placeholder: "Enter your full name"

2. **Email Field**:
   - Label: "Email ID"
   - Input: `h-12`, type email
   - Placeholder: "Enter email address"

3. **Password Field**:
   - Label: "Enter your password"
   - Input: `h-12`, type password
   - Placeholder: "Enter password"

4. **Confirm Password Field**:
   - Label: "Confirm Password"
   - Input: `h-12`, type password
   - Placeholder: "Confirm password"

5. **Terms Checkbox**:
   - Checkbox with label text
   - Text: "I've read and agree with your Terms of Services"
   - Link "Terms of Services" in primary color

6. **Submit Button**:
   - Full width: `w-full`
   - Height: `h-12`
   - Text: "Create Account"
   - Primary variant (blue)

7. **Footer Text**:
   - "Already have an account ?"
   - "Login" link in primary color
   - Centered, small text

---

## Page 4: Account Setup (Multi-Step Form)

### Overall Layout
- Full-screen with header, navigation, content, and footer
- Background: `bg-background`

### Header Section
- **Container**: `border-b border-border bg-card`
- **Padding**: `px-6 py-4`

#### Top Row (Flex with space-between)
1. **Logo** (Left side):
   - Same blue square + briefcase + "Jobpilot" text
   
2. **Progress Info** (Right side):
   - "Setup Progress" label - `text-sm text-muted-foreground`
   - Percentage display - `text-sm font-medium text-primary`
   - Example: "25% Completed"
   - Flex layout: `flex items-center gap-4`

#### Progress Bar (Bottom of header)
- Container: `mt-4 h-1 bg-secondary rounded-full overflow-hidden`
- Active bar: `h-full bg-primary transition-all duration-300`
- Width calculated: (currentStep / totalSteps) * 100%

### Navigation Tabs
- **Container**: `border-b border-border bg-card`
- **Tab Layout**: `flex gap-8` (horizontal)

#### Individual Tabs
- Each tab: `flex items-center gap-2 py-4 px-2 border-b-2`
- **Active State**:
  - Border: `border-primary`
  - Text: `text-primary`
- **Completed State**:
  - Border: `border-transparent`
  - Text: `text-foreground hover:text-primary`
- **Inactive State**:
  - Border: `border-transparent`
  - Text: `text-muted-foreground`

#### Tab Items (4 total)
1. **Company Info**: User icon
2. **Founding Info**: Briefcase icon
3. **Social Media Profile**: Globe icon
4. **Contact**: Mail icon

Each tab:
- Icon: `w-5 h-5`
- Text: `font-medium text-sm`

### Content Area
- Container: `px-6 py-8`
- Max width: `max-w-4xl mx-auto`
- Content changes based on active step

### Footer
- Border top: `border-t border-border`
- Padding: `py-4`
- Text: "© 2021 Jobpilot - Job Board. All rights Reserved"
- Style: `text-sm text-muted-foreground text-center`

---

## Step 1: Company Info

### Layout
- White card: `bg-card border border-border rounded-lg p-6`

### Content Structure
1. **Section Title**:
   - "Company Info" - `text-xl font-semibold mb-6`

2. **Logo Upload Section**:
   - Label: "Logo" with required asterisk (red)
   - Upload area with dashed border
   - "Browse" button - secondary variant
   - Helper text: "Browse photo or drop here" - muted color
   - Max size text: "A photo larger than 400 pixels work best. Max photo size 5 MB." - `text-xs text-muted-foreground`

3. **Banner Upload Section**:
   - Label: "Banner Image"
   - Same layout as logo upload
   - Different helper text about banner dimensions

4. **Form Fields** (`space-y-4`):
   - **Company Name**: Text input, full width, `h-12`
   - **About Company**: Textarea, `min-h-32`
   - **Location Dropdown**: Select input with country flag emoji + text
   - **Phone Number**: Text input with country code

5. **Action Button**:
   - "Save & Next" button
   - Full width on mobile, auto on desktop
   - Primary variant
   - Right-aligned: `ml-auto`

---

## Step 2: Founding Info

### Layout
- Same white card container as Step 1

### Content
1. **Section Title**: "Founding Info" - `text-xl font-semibold mb-6`

2. **Form Fields** (`space-y-4`):
   - **Organization Type**: Dropdown/Select
     - Options: Government, Private, Public
   - **Industry Type**: Dropdown/Select
     - Options: Technology, Healthcare, Finance, etc.
   - **Team Size**: Dropdown/Select
     - Options: 1-10, 11-50, 51-200, etc.
   - **Year of Establishment**: Date picker or text input
   - **Company Website**: URL input
     - Placeholder: "Website url..."
   - **Company Vision**: Textarea, `min-h-32`
     - Placeholder for long text description

3. **Action Buttons** (Flex layout, space-between):
   - **Previous Button** (Left):
     - Outline variant
     - Text: "Previous"
   - **Save & Next Button** (Right):
     - Primary variant
     - Text: "Save & Next"

---

## Step 3: Social Media Profile

### Layout
- Same white card container

### Content
1. **Section Title**: "Social Media Profile" - `text-xl font-semibold mb-6`

2. **Form Fields** (`space-y-4`):
   - **Facebook**: URL input
     - Placeholder: "Profile link/url..."
   - **Twitter**: URL input
     - Placeholder: "Profile link/url..."
   - **LinkedIn**: URL input
     - Placeholder: "Profile link/url..."
   - **Instagram**: URL input
     - Placeholder: "Profile link/url..."
   - **YouTube**: URL input
     - Placeholder: "Profile link/url..."

All fields:
- Same height: `h-12`
- White background
- Border with light gray
- Rounded medium corners

3. **Action Buttons**:
   - Same layout as Step 2 (Previous + Save & Next)

---

## Step 4: Contact

### Layout
- Same white card container

### Content
1. **Section Title**: "Contact" - `text-xl font-semibold mb-6`

2. **Form Fields** (`space-y-4`):
   - **Contact Person Name**: Text input
     - Placeholder: "Enter name..."
   - **Email**: Email input
     - Placeholder: "Enter email..."
   - **Phone Number**: Tel input
     - Placeholder: "Enter phone number..."
   - **Address**: Textarea, `min-h-24`
     - Placeholder: "Enter full address..."

3. **Action Buttons**:
   - **Previous Button** (Left): Outline variant
   - **Save & Finish Button** (Right): Primary variant with success color
     - Different text: "Save & Finish" (not "Save & Next")

---

## Page 5: Completion Page

### Layout
- Centered full-screen layout
- Background: `bg-background`

### Content
1. **Success Icon/Animation** (Top):
   - Large success checkmark or icon
   - Color: `text-success` (green)
   - Size: Large (e.g., `w-16 h-16` or bigger)
   - Centered with margin bottom

2. **Title**:
   - "Account Setup Complete!" or similar
   - `text-3xl font-bold text-center mb-4`
   - Color: `text-foreground`

3. **Description Text**:
   - Confirmation message
   - `text-muted-foreground text-center mb-8`
   - Max width: `max-w-md`

4. **Action Button**:
   - "Go to Dashboard" or "Get Started"
   - Primary variant
   - Centered
   - Standard button height

### Visual Style
- Minimal, clean design
- Ample white space
- Centered vertically and horizontally
- Success theme (green accents)

---

## Component Styling Details

### Button Component Variants
1. **Default (Primary)**:
   - Background: `bg-primary`
   - Text: `text-primary-foreground`
   - Hover: `hover:bg-primary/90`
   - Default height: `h-10`, Large: `h-12`

2. **Outline**:
   - Border: `border border-input`
   - Background: `bg-background`
   - Hover: `hover:bg-accent hover:text-accent-foreground`

3. **Secondary**:
   - Background: `bg-secondary`
   - Text: `text-secondary-foreground`
   - Hover: `hover:bg-secondary/80`

4. **Ghost**:
   - No background
   - Hover: `hover:bg-accent hover:text-accent-foreground`

5. **Link**:
   - Text: `text-primary`
   - Underline on hover: `hover:underline`

### Input Component
- Base classes: `flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm`
- Ring focus: `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`
- Disabled: `disabled:cursor-not-allowed disabled:opacity-50`
- File input: Hidden default styles

### Label Component
- Base: `text-sm font-medium leading-none`
- Disabled: `peer-disabled:cursor-not-allowed peer-disabled:opacity-70`

### Card Component
- Base: `rounded-lg border bg-card text-card-foreground shadow-sm`
- Header: `p-6 pb-4`
- Content: `p-6 pt-0`

### Select/Dropdown
- Trigger: Same height as inputs (`h-12` or `h-10`)
- Background: White
- Border: Light gray
- Focus ring: Primary color

### Textarea
- Base: Same as input but multi-line
- Minimum height varies by use case:
  - Short: `min-h-20`
  - Medium: `min-h-24`
  - Long: `min-h-32`

---

## Responsive Behavior

### Breakpoints
- Mobile: Default (< 768px)
- Tablet: `md:` (768px+)
- Desktop: `lg:` (1024px+)
- Large Desktop: `xl:` (1280px+)

### Responsive Patterns
1. **Login/Register Split Layout**:
   - Mobile: Stack vertically, hide gradient side
   - Desktop: Side-by-side 50/50 split

2. **Account Setup Navigation**:
   - Mobile: Scrollable horizontal tabs
   - Desktop: Full horizontal layout

3. **Form Layouts**:
   - Mobile: Single column, full width
   - Desktop: May use grid for some fields

4. **Buttons**:
   - Mobile: Full width (`w-full`)
   - Desktop: Auto width with appropriate padding

5. **Container Widths**:
   - Form containers: `max-w-md` (448px)
   - Content areas: `max-w-4xl` (896px)
   - Full width: `w-full`

---

## Interactive States

### Hover States
- Links: Underline appears
- Buttons: Slight background color change (90% opacity)
- Tab buttons: Text color changes to primary

### Focus States
- Inputs: 2px primary color ring
- Buttons: 2px primary color ring with offset
- All interactive elements: `focus-visible:outline-none focus-visible:ring-2`

### Active States
- Navigation tabs: Primary color border bottom (2px)
- Buttons: Slight scale or opacity change

### Disabled States
- Opacity: 50%
- Cursor: `not-allowed`
- Pointer events: None

### Transition Classes
- Default: `transition-colors`
- Progress bar: `transition-all duration-300`
- Smooth animations for all state changes

---

## Spacing & Layout Principles

### Vertical Spacing
- Between sections: `mb-6` or `mb-8`
- Between form fields: `space-y-4` or `space-y-6`
- Section padding: `p-6` or `p-8`

### Horizontal Spacing
- Between inline elements: `gap-2` or `gap-4`
- Icon + text: `gap-2`
- Buttons: `gap-4`
- Large sections: `gap-8`

### Padding Scale
- Tight: `p-2` (8px)
- Normal: `p-4` (16px)
- Comfortable: `p-6` (24px)
- Spacious: `p-8` (32px)

### Container Patterns
- Page containers: `container mx-auto px-6`
- Card containers: `max-w-4xl mx-auto`
- Form containers: `max-w-md mx-auto`

---

## Accessibility Notes

### Required Fields
- Red asterisk: `text-destructive`
- Placed after label text
- All required fields should have `required` attribute

### Focus Management
- Visible focus rings on all interactive elements
- Skip navigation for keyboard users
- Logical tab order

### Color Contrast
- All text meets WCAG AA standards
- Primary blue on white: Good contrast
- Muted text: Sufficient contrast for body text

### Form Validation
- Clear error messages
- Error states with red color
- Success states with green color

---

## Animation & Transitions

### Progress Bar
- Smooth width transition: `transition-all duration-300`
- Easing: Default (ease)

### Tab Navigation
- Color transitions: `transition-colors`
- Border transitions included

### Button Interactions
- Hover: Subtle background change
- Active: Slight press effect (optional)

### Page Transitions
- None specified (can add route transitions if needed)

---

## Icon Usage

### Logo Icon
- **Component**: `Briefcase` from lucide-react
- **Size**: `w-6 h-6`
- **Color**: `text-primary-foreground` (white)
- **Container**: Blue square, `w-10 h-10 bg-primary rounded-lg`

### Navigation Icons
- **Size**: `w-5 h-5`
- **Icons Used**:
  - User: Company Info
  - Briefcase: Founding Info
  - Globe: Social Media
  - Mail: Contact

### Form Icons (if needed)
- Input prefixes/suffixes
- Standard size: `w-4 h-4` or `w-5 h-5`

---

## Error Handling UI

### Form Errors
- Error text: `text-destructive text-sm`
- Display below input field
- Margin: `mt-1`

### Invalid Input State
- Border: `border-destructive`
- Focus ring: `ring-destructive`

### Success Messages
- Color: `text-success`
- Background: `bg-success/10`
- Border: `border-success`

---

## Loading States

### Buttons
- Disabled state while loading
- Optional spinner icon
- Text: "Loading..." or keep original text

### Form Submission
- Disable all inputs
- Show loading indicator
- Prevent multiple submissions

---

## Typography Hierarchy

1. **Page Titles**: `text-3xl font-bold`
2. **Section Titles**: `text-xl font-semibold`
3. **Subsection Titles**: `text-lg font-medium`
4. **Body Text**: `text-sm` or `text-base`
5. **Helper Text**: `text-xs text-muted-foreground`
6. **Labels**: `text-sm font-medium`
7. **Links**: `text-sm text-primary hover:underline`

---

## Z-Index Layers (if needed)

1. Base content: z-0
2. Sticky headers: z-10
3. Dropdowns: z-20
4. Modals: z-30
5. Tooltips: z-40
6. Toasts: z-50

---

## File Upload Components

### Visual Design
- Dashed border: `border-2 border-dashed border-border`
- Background: `bg-secondary/50` or similar light background
- Padding: `p-8`
- Border radius: `rounded-lg`
- Center aligned content

### Content
- Icon at top (upload icon)
- Primary text: "Browse photo or drop here"
- Secondary text: Size and format requirements
- Browse button: Secondary variant

### States
- Default: Dashed border
- Hover: Highlight border or background
- Drag over: Enhanced highlight
- Error: Red border
- Success: Green border or checkmark

---

## Design Principles Summary

1. **Consistency**: Same spacing, colors, and patterns throughout
2. **Clarity**: Clear labels, helpful text, obvious actions
3. **Hierarchy**: Visual weight guides user attention
4. **Feedback**: Clear states for all interactions
5. **Accessibility**: Keyboard navigation, sufficient contrast, screen reader support
6. **Responsiveness**: Works on all screen sizes
7. **Performance**: Smooth transitions, optimized loading
8. **Simplicity**: Clean, uncluttered interface
9. **Professional**: Business-appropriate color scheme and typography
10. **User-Focused**: Easy to understand and complete tasks

---

## Additional Notes

### Form Validation
- Real-time validation preferred
- Show errors after field blur
- Clear error messages
- Success indicators for completed fields

### Navigation Flow
- Login → Register → Account Setup (4 steps) → Completion
- Can navigate back in setup process
- Cannot skip required steps
- Progress saved between steps

### Data Persistence
- Form data should persist on navigation
- Draft saving recommended
- Clear "unsaved changes" warnings if applicable

### Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Graceful degradation for older browsers

---

This comprehensive guide covers all styling, layout, and interaction patterns used in the Jobpilot company registration and setup flow.