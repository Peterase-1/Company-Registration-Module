# Complete Design System & Page Guide for Jobpilot
## Ultra-Detailed Component & Page Specifications

---

## DESIGN SYSTEM FOUNDATION

### Color Palette (HSL Format - All values must use HSL)

#### Primary Colors
- **Primary Blue**: `hsl(225, 73%, 57%)` - #4169E1 equivalent
  - Used for: Primary buttons, active tab borders, links, progress bars, icons in active state
  - Hover state: `hsl(225, 73%, 52%)` - 90% opacity
  - Active state: `hsl(225, 73%, 47%)`
  
- **Primary Foreground**: `hsl(0, 0%, 100%)` - Pure white
  - Used for: Text on primary buttons, text on primary backgrounds, icons on primary backgrounds

#### Background Colors
- **Page Background**: `hsl(0, 0%, 98%)` - #FAFAFA
  - Used for: Main page backgrounds, outer containers
  
- **Card Background**: `hsl(0, 0%, 100%)` - Pure white
  - Used for: Form cards, content containers, modals, dropdown menus
  
- **Input Background**: `hsl(0, 0%, 100%)` - Pure white
  - Used for: All input fields, textareas, select boxes

#### Text Colors
- **Primary Text (Foreground)**: `hsl(222, 47%, 11%)` - #0F1419 equivalent
  - Used for: Headings, labels, primary body text
  - Font weight: 400-700 depending on hierarchy
  
- **Secondary Text (Muted Foreground)**: `hsl(215, 16%, 47%)` - #697586 equivalent
  - Used for: Helper text, placeholder text, secondary information, timestamps
  - Font weight: 400
  
- **Tertiary Text**: `hsl(215, 16%, 65%)` - Lighter gray
  - Used for: Disabled text, very subtle hints

#### Border Colors
- **Default Border**: `hsl(214, 32%, 91%)` - #E8ECF2 equivalent
  - Width: 1px
  - Used for: Input borders, card borders, dividers, tab bottom borders
  
- **Hover Border**: `hsl(214, 32%, 85%)`
  - Used for: Input hover states
  
- **Focus Border**: Same as Primary Blue
  - Width: 2px for focus rings

#### Semantic Colors
- **Success Green**: `hsl(142, 76%, 36%)` - #159947
  - Background (light): `hsl(142, 76%, 95%)` - #E6F9EC
  - Border: `hsl(142, 76%, 36%)`
  - Text: `hsl(142, 76%, 30%)`
  - Used for: Success messages, completed states, checkmarks
  
- **Error Red**: `hsl(0, 84%, 60%)` - #F04438
  - Background (light): `hsl(0, 84%, 97%)` - #FEE9E7
  - Border: `hsl(0, 84%, 60%)`
  - Text: `hsl(0, 84%, 45%)`
  - Used for: Error messages, validation errors, destructive actions
  
- **Warning Yellow**: `hsl(38, 92%, 50%)` - #F79009
  - Background (light): `hsl(38, 92%, 95%)`
  - Used for: Warning messages, pending states

#### Gradient Colors
- **Gradient Purple (Left Side Panels)**:
  - Start: `hsl(270, 60%, 80%)` - Light purple/pink #D4C5F9
  - End: `hsl(250, 70%, 60%)` - Deeper purple #7C5CFC
  - Direction: 180deg (top to bottom)
  - CSS: `background: linear-gradient(180deg, hsl(270, 60%, 80%) 0%, hsl(250, 70%, 60%) 100%)`
  - Opacity: 100%
  - Used for: Login/Register left panel background

#### State Colors
- **Secondary/Muted Background**: `hsl(210, 17%, 95%)` - #F3F4F6
  - Used for: Secondary buttons, inactive tabs, disabled fields, upload area backgrounds
  
- **Hover Background**: `hsl(210, 17%, 98%)`
  - Used for: Button hover states, row hover states
  
- **Focus Ring**: Primary Blue at 20% opacity
  - Box shadow: `0 0 0 2px hsl(225, 73%, 57%, 0.2)`

---

### Typography System

#### Font Stack
```css
font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
```

#### Font Sizes (with line-height and use cases)
- **3xl**: 30px / 36px (1.2) - Page titles ("Login as a Company", "Register as a Company")
- **2xl**: 24px / 32px (1.33) - Section headings, logo text ("Jobpilot")
- **xl**: 20px / 28px (1.4) - Section titles in forms ("Company Info", "Founding Info")
- **lg**: 18px / 28px (1.55) - Subsection headers
- **base**: 16px / 24px (1.5) - Button text, regular body text, input text
- **sm**: 14px / 20px (1.43) - Labels, helper text, links, secondary text
- **xs**: 12px / 16px (1.33) - Helper text, file size limits, footnotes

#### Font Weights
- **300 (Light)**: Placeholder text in gradient panels ("IMG Placeholder")
- **400 (Regular)**: Body text, input values, helper text
- **500 (Medium)**: Labels, tab text, button text, navigation items
- **600 (Semibold)**: Section headings, form section titles
- **700 (Bold)**: Page titles, logo text, important headings

#### Text Hierarchy
1. **Page Title**: text-3xl (30px), font-bold (700), text-foreground, mb-2
2. **Section Title**: text-xl (20px), font-semibold (600), text-foreground, mb-6
3. **Label**: text-sm (14px), font-medium (500), text-foreground, mb-2
4. **Body Text**: text-base (16px), font-normal (400), text-foreground
5. **Helper Text**: text-xs (12px), font-normal (400), text-muted-foreground
6. **Links**: text-sm (14px), font-medium (500), text-primary, hover:underline

---

### Spacing Scale (Tailwind values in pixels)

#### Padding Scale
- **p-2**: 8px - Tight spacing (icon padding, small buttons)
- **p-3**: 12px - Calendar internal padding
- **p-4**: 16px - Normal spacing (header padding vertical)
- **p-6**: 24px - Comfortable spacing (card padding, form padding)
- **p-8**: 32px - Spacious (large section padding, login/register form containers)
- **p-12**: 48px - Extra spacious (gradient panel padding)

#### Margin Scale
- **mb-1**: 4px - Minimal gap
- **mb-2**: 8px - Small gap (between label and input, title and subtitle)
- **mb-4**: 16px - Medium gap (between form fields)
- **mb-6**: 24px - Large gap (between sections, after section title)
- **mb-8**: 32px - Extra large gap (after logo, major section separation)

#### Gap Scale (for flexbox/grid)
- **gap-1**: 4px - Very tight (icon + text in small elements)
- **gap-2**: 8px - Normal (logo icon + text, tab icon + text)
- **gap-4**: 16px - Comfortable (between buttons, form rows)
- **gap-6**: 24px - Spacious (between major sections)
- **gap-8**: 32px - Wide (navigation tabs)

#### Space-y (vertical stacking)
- **space-y-1**: 4px between children
- **space-y-2**: 8px between children
- **space-y-4**: 16px between children - Standard form field spacing
- **space-y-6**: 24px between children - Section spacing

---

### Border & Shadow System

#### Border Radius
- **rounded-sm**: 4px - Small elements
- **rounded-md**: 6px - Inputs, small buttons, cards
- **rounded-lg**: 8px - Large buttons, logo container, cards
- **rounded-full**: 50% - Circular elements (checkmark circle, avatar)

#### Border Widths
- **border**: 1px - Default borders (inputs, cards, tabs)
- **border-2**: 2px - Active tab indicator, focus states, dashed upload borders
- **border-b**: 1px bottom only - Tab bottom border
- **border-b-2**: 2px bottom only - Active tab indicator

#### Box Shadows
- **shadow-sm**: `0 1px 2px 0 rgba(0, 0, 0, 0.05)` - Cards, elevated elements
- **shadow-md**: `0 4px 6px -1px rgba(0, 0, 0, 0.1)` - Dropdowns, popovers
- **shadow-lg**: `0 10px 15px -3px rgba(0, 0, 0, 0.1)` - Modals, dialogs
- **Focus ring**: `0 0 0 2px hsl(225, 73%, 57%, 0.2)` - Focus indicator

---

### Icon System (Lucide React)

#### Icon Sizes
- **w-4 h-4**: 16px - Small icons (input prefix/suffix icons, mail icon, link icon)
- **w-5 h-5**: 20px - Regular icons (tab icons: User, Briefcase, Globe, Mail)
- **w-6 h-6**: 24px - Large icons (logo briefcase icon, upload icon)
- **w-10 h-10**: 40px - Container size for logo
- **w-16 h-16**: 64px - Large feature icons (CheckCheck on completion)
- **w-32 h-32**: 128px - Container for success icon circle

#### Icon Colors
- **text-primary**: Primary blue icons (active tabs, links, checkmarks)
- **text-primary-foreground**: White icons (logo icon on blue background)
- **text-muted-foreground**: Gray icons (inactive tabs, helper icons)
- **text-foreground**: Dark icons (default state)
- **text-destructive**: Red icons (error states)
- **text-success**: Green icons (success states)

#### Icon Library (Lucide Icons Used)
- **Briefcase**: Company/business icon (logo, Founding Info tab)
- **User**: Company Info tab
- **Globe**: Social Media Profile tab
- **Mail**: Contact tab, email input icon
- **Link**: Website URL input icon
- **CheckCheck**: Double checkmark (completion page)
- **Upload**: File upload areas
- **Calendar**: Date picker trigger
- **ChevronDown**: Dropdown indicators
- **X**: Close buttons, remove social link
- **ArrowRight**: Next button arrows

---

### Form Input Components

#### Text Input (Default State)
```
Height: h-12 (48px)
Width: w-full
Padding: px-3 (12px horizontal)
Background: bg-background (white hsl(0, 0%, 100%))
Border: 1px solid hsl(214, 32%, 91%)
Border radius: rounded-md (6px)
Font size: text-base (16px)
Font weight: font-normal (400)
Text color: text-foreground
Placeholder: text-muted-foreground
Transition: transition-colors duration-200
```

#### Text Input (Focus State)
```
Border: 2px solid hsl(225, 73%, 57%)
Box shadow: 0 0 0 2px hsl(225, 73%, 57%, 0.2)
Outline: none
```

#### Text Input (Error State)
```
Border: 2px solid hsl(0, 84%, 60%)
Box shadow: 0 0 0 2px hsl(0, 84%, 60%, 0.2)
```

#### Select/Dropdown
```
Height: h-12 (48px)
Same styling as text input
Chevron icon: w-4 h-4, positioned right with pr-3
Dropdown menu: bg-card, border, rounded-md, shadow-md
Dropdown item: py-2 px-3, hover:bg-secondary
```

#### Textarea
```
Width: w-full
Min-height: varies (min-h-24, min-h-32)
Padding: p-3 (12px all sides)
Same border/focus states as text input
Resize: vertical only or none
```

#### Checkbox
```
Size: w-4 h-4 (16px)
Border: 2px solid hsl(214, 32%, 91%)
Border radius: rounded-sm (4px)
Checked background: bg-primary
Checkmark: white, centered
Transition: all 200ms
```

#### Radio Button
```
Size: w-5 h-5 (20px)
Border: 2px solid hsl(214, 32%, 91%)
Border radius: rounded-full
Selected: Inner dot with primary color
```

---

## BUTTON SYSTEM (Comprehensive)

### Primary Button
```
Background: bg-primary hsl(225, 73%, 57%)
Text: text-primary-foreground (white)
Height: h-10 (40px) or h-12 (48px) for large
Padding: px-4 (16px) or px-8 (32px) for large
Border radius: rounded-md (6px)
Font size: text-sm (14px) or text-base (16px) for large
Font weight: font-medium (500)
Transition: all 200ms
Hover: bg-primary/90 (90% opacity)
Active: bg-primary/80 (80% opacity)
Focus: ring-2 ring-primary/20
Disabled: opacity-50, cursor-not-allowed
Icon spacing: gap-2 (8px between icon and text)
```

### Secondary/Outline Button
```
Background: bg-background (transparent/white)
Text: text-foreground
Border: 1px solid hsl(214, 32%, 91%)
Height: h-10 or h-12
Padding: px-4 or px-8
Border radius: rounded-md
Font size: text-sm or text-base
Font weight: font-medium
Hover: bg-secondary hsl(210, 17%, 95%)
Focus: ring-2 ring-primary/20
Icon color: text-muted-foreground
```

### Ghost Button (for "Add New Social Link")
```
Background: transparent
Text: text-foreground or text-primary
Height: h-10
Padding: px-4
Border: none
Hover: bg-secondary
Font weight: font-medium
Icon: w-4 h-4, positioned before text
```

### Button with Icon
```
Right arrow icon: <ArrowRight className="w-4 h-4 ml-2" />
Icon only button: w-8 h-8, p-0, flex items-center justify-center
Close button: w-8 h-8, rounded-full, hover:bg-secondary
```

---

## COMPREHENSIVE PAGE SPECIFICATIONS

---

## PAGE 1: LANDING PAGE (Index)

### Layout Structure
```
Container: min-h-screen flex items-center justify-center
Background: bg-background hsl(0, 0%, 98%)
Content wrapper: max-w-md mx-auto px-6
Vertical centering: flex flex-col items-center justify-center
```

### Logo Section (Top, Centered)
```
Container: flex items-center gap-2 justify-center mb-8
Logo icon container:
  - Width/Height: w-10 h-10 (40px)
  - Background: bg-primary hsl(225, 73%, 57%)
  - Border radius: rounded-lg (8px)
  - Display: flex items-center justify-center
Logo icon (Briefcase):
  - Size: w-6 h-6 (24px)
  - Color: text-primary-foreground (white)
Logo text:
  - Text: "Jobpilot"
  - Font size: text-2xl (24px)
  - Font weight: font-bold (700)
  - Color: text-foreground
```

### Main Content
```
Heading:
  - Text: "Welcome to Jobpilot"
  - Font size: text-3xl (30px)
  - Font weight: font-bold (700)
  - Color: text-foreground
  - Alignment: text-center
  - Margin: mb-4 (16px)

Subtext:
  - Text: "Your gateway to amazing career opportunities"
  - Font size: text-base (16px)
  - Color: text-muted-foreground hsl(215, 16%, 47%)
  - Alignment: text-center
  - Margin: mb-8 (32px)
```

### Action Buttons
```
Container: flex gap-4 justify-center
Login Button:
  - Variant: Primary
  - Size: Large (h-12, px-8)
  - Text: "Login"
  - Width: auto (not full width)
Register Button:
  - Variant: Outline
  - Size: Large (h-12, px-8)
  - Text: "Register"
  - Width: auto
```

---

## PAGE 2: COMPANY LOGIN

### Overall Layout
```
Display: flex min-h-screen
Background: white or light gray
Responsive:
  - Mobile: flex-col (stacked)
  - Desktop: flex-row (side by side)
```

### Left Side Panel (Gradient)
```
Width: lg:w-1/2 (50% on desktop)
Display: hidden lg:flex (hidden on mobile, visible on desktop)
Background: linear-gradient(180deg, hsl(270, 60%, 80%) 0%, hsl(250, 70%, 60%) 100%)
Padding: p-12 (48px)
Content alignment: flex items-center justify-center

Placeholder text:
  - Text: "IMG Placeholder"
  - Font size: text-6xl (60px)
  - Font weight: font-light (300)
  - Color: text-white/80 (white at 80% opacity)
  - Centered
```

### Right Side Panel (Login Form)
```
Width: w-full lg:w-1/2 (full on mobile, 50% on desktop)
Background: bg-background hsl(0, 0%, 98%)
Padding: p-8 (32px)
Display: flex items-center justify-center

Form container:
  - Max width: max-w-md (448px)
  - Width: w-full
  - Padding: none (contained in parent)
```

### Logo Section
```
Container: flex items-center gap-2 mb-8
Same specifications as landing page logo
```

### Form Title
```
Text: "Login as a Company"
Font size: text-3xl (30px)
Font weight: font-bold (700)
Color: text-foreground hsl(222, 47%, 11%)
Margin bottom: mb-2 (8px)
```

### Form Structure
```
Form wrapper: space-y-6 (24px between fields)
```

#### Email Field Group
```
Label:
  - Text: "Email ID"
  - Font size: text-sm (14px)
  - Font weight: font-medium (500)
  - Color: text-foreground
  - Margin bottom: mb-2 (8px)

Input:
  - Type: email
  - Height: h-12 (48px)
  - Width: w-full
  - Placeholder: "Enter your email"
  - Required: true
  - All default input styles apply
```

#### OTP Link (Right-aligned)
```
Container: text-right mb-4
Link:
  - Text: "Login with OTP"
  - Font size: text-sm (14px)
  - Color: text-primary hsl(225, 73%, 57%)
  - Font weight: font-medium (500)
  - Hover: underline
```

#### Password Field Group
```
Label:
  - Text: "Enter your password"
  - Styling same as Email label

Input:
  - Type: password
  - Height: h-12 (48px)
  - Placeholder: "Enter your password"
  - Required: true
```

#### Forgot Password Link
```
Container: text-right mb-6
Link:
  - Display: inline-flex items-center gap-1
  - Icon: 🔑 emoji (or Key icon)
  - Text: "Forgot Password ?"
  - Font size: text-sm (14px)
  - Color: text-primary
  - Font weight: font-medium
  - Hover: underline
```

#### Submit Button
```
Variant: Primary
Width: w-full
Height: h-12 (48px)
Text: "Login"
Font size: text-base (16px)
Font weight: font-medium (500)
Margin top: mt-6
```

#### Footer Text
```
Container: text-center mt-6
Text: "Don't have an account ?" (muted) + "Sign up" (primary)
Font size: text-sm (14px)
Spacing: gap-1

"Don't have an account ?" part:
  - Color: text-muted-foreground

"Sign up" part:
  - Color: text-primary
  - Font weight: font-medium (500)
  - Hover: underline
```

---

## PAGE 3: COMPANY REGISTER

### Layout
Same split layout as Login page (left gradient, right form)

### Form Title
```
Text: "Register as a Company"
Font size: text-3xl (30px)
Font weight: font-bold (700)
Margin bottom: mb-2 (8px)
```

### Form Structure
```
Form wrapper: space-y-4 (16px between fields)
```

#### Full Name Field
```
Label: "Full Name"
Input:
  - Placeholder: "Enter Your Full Name"
  - Height: h-12
  - Required: true
```

#### Mobile Number Field
```
Label: "Mobile No"
Container: flex gap-2
Country selector:
  - Width: w-24 (96px)
  - Height: h-12
  - Display: Country flag emoji + dropdown chevron
  - Example: 🇮🇳 +91
  - Background: white
  - Border: same as input
Phone input:
  - Flex: flex-1 (takes remaining width)
  - Height: h-12
  - Type: tel
  - Placeholder: "Phone number"
```

#### Organization Email Field
```
Label: "Organization Email"
Input:
  - Type: email
  - Placeholder: "Official Email"
  - Height: h-12
  - Required: true
```

#### Gender Selection
```
Label: "Gender"
Container: flex gap-4 mt-2
Radio buttons: Three options - "Male", "Male" (typo in design, should be "Female"), "Other"
Each radio:
  - Display: flex items-center gap-2
  - Radio size: w-5 h-5
  - Label font size: text-sm
  - Label color: text-foreground
```

#### Password Fields (Side by Side)
```
Container: grid grid-cols-2 gap-4

Password field:
  - Label: "Password"
  - Input type: password
  - Height: h-12
  - Placeholder: "Password"

Confirm Password field:
  - Label: "Confim Password"
  - Input type: password
  - Height: h-12
  - Placeholder: "Confirm password"
```

#### Terms Checkbox
```
Container: flex items-start gap-2 my-4
Checkbox: w-4 h-4, margin-top: mt-0.5
Label text:
  - Font size: text-xs (12px)
  - Color: text-foreground
  - Text: "All your information is collected, stored and processed as per our data processing guidelines, by signing on Internet, you agree to our "
  - Links: "privacy Policy" and "terms of use" in text-primary with underline on hover
```

#### Submit Button
```
Variant: Primary
Width: w-full
Height: h-12
Text: "Register"
Font size: text-base
Font weight: font-medium
Margin top: mt-6
Border radius: rounded-full or rounded-lg (check design - looks more rounded)
```

#### Footer Text
```
Container: text-center mt-6
Text: "Already have an account ?" + "Login"
Same styling as login page footer
```

---

## PAGE 4: OTP VERIFICATION MODAL

### Modal Container
```
Background overlay: bg-black/50 (50% opacity)
Position: fixed inset-0 (full screen)
Z-index: z-50
Display: flex items-center justify-center
Padding: p-4 (for mobile spacing)
```

### Modal Card
```
Background: bg-card (white)
Width: max-w-lg (512px)
Border radius: rounded-lg (8px)
Box shadow: shadow-lg
Padding: p-6 (24px) or p-8 (32px)
```

### Modal Header
```
Title: "Great Almost done! Please verify your mobile no"
Font size: text-xl (20px) or text-2xl (24px)
Font weight: font-bold (700)
Color: text-foreground
Margin bottom: mb-4
Border bottom: border-b, padding-bottom pb-4
```

### Success Message (Green)
```
Background: hsl(142, 76%, 95%) - light green
Border: 1px solid hsl(142, 76%, 36%) - success green
Border radius: rounded-md
Padding: p-3 (12px)
Margin bottom: mb-4

Text:
  - "A verification link has been sent to your email. Please check your inbox and verify."
  - Font size: text-sm (14px)
  - Color: text-foreground or darker green
  - Font weight: font-medium (500)
```

### Error/Info Message (Pink)
```
Background: hsl(0, 84%, 97%) - light pink/red
Border: 1px solid hsl(0, 84%, 60%) - error red
Border radius: rounded-md
Padding: p-3
Margin bottom: mb-4

Text:
  - "Enter the One Time Password (OTP) which has been sent to (+91 92222*****442)"
  - Font size: text-sm
  - Color: text-foreground or darker red
  - Font weight: font-medium
```

### OTP Input Field
```
Width: w-full
Height: h-12 (48px) or h-14 (56px) - larger for emphasis
Border: 2px solid hsl(214, 32%, 91%)
Border radius: rounded-md
Padding: px-4
Placeholder: "Enter Your OTP Here"
Font size: text-base
Text align: center (optional)
Margin bottom: mb-4
```

### Helper Links
```
Container: space-y-2 mb-6

"Didn't receive OTP ?" line:
  - Font size: text-sm
  - Color: text-foreground
  - "Resend OTP" link in text-primary, font-medium, hover:underline

"Having Trouble?" line:
  - Font size: text-sm
  - Color: text-muted-foreground
  - "Report Issue!" link in text-muted-foreground, hover:underline
```

### Modal Action Buttons
```
Container: flex gap-4 justify-end pt-4 border-t border-border

Close Button:
  - Variant: Outline
  - Size: Large (h-12, px-8)
  - Text: "Close"
  - Width: auto

Verify Button:
  - Variant: Primary
  - Size: Large (h-12, px-8)
  - Text: "Verify Mobile"
  - Width: auto
  - Icon: ArrowRight (optional)
```

---

## PAGE 5: ACCOUNT SETUP (Multi-Step Form)

### Overall Page Layout
```
Min height: min-h-screen
Background: bg-background hsl(0, 0%, 98%)
Display: flex flex-col (header, nav, content, footer)
```

### Header Section
```
Background: bg-card (white)
Border bottom: border-b border-border
Padding: px-6 py-4 (24px horizontal, 16px vertical)
Position: sticky top-0 (optional, for scroll)
Z-index: z-10

Container: container mx-auto (max-w-screen-xl)
```

#### Header Top Row
```
Display: flex items-center justify-between
Margin bottom: mb-4 (before progress bar)

Left side - Logo:
  - Same logo component as other pages
  - Display: flex items-center gap-2

Right side - Progress Info:
  - Display: flex items-center gap-2
  - "Setup Progress" label:
    * Font size: text-sm (14px)
    * Color: text-muted-foreground
  - Percentage display:
    * Font size: text-sm
    * Font weight: font-medium (500)
    * Color: text-primary hsl(225, 73%, 57%)
    * Examples: "25% Completed", "50% Completed", "75% Completed", "100% Completed"
```

#### Progress Bar
```
Container: mt-4 h-1 (4px height) bg-secondary rounded-full overflow-hidden
Active bar:
  - Height: h-full
  - Background: bg-primary
  - Width: Dynamic based on step (25%, 50%, 75%, 100%)
  - Transition: transition-all duration-300 ease-in-out
  - Border radius: inherited from container (rounded-full)
```

### Navigation Tabs Section
```
Background: bg-card (white)
Border bottom: border-b border-border
Padding: px-6 (24px horizontal, no vertical)
Container: container mx-auto
Overflow: Auto horizontal scroll on mobile (overflow-x-auto)
```

#### Tab Container
```
Display: flex gap-8 (32px between tabs)
Minimum width: min-w-max (prevents wrapping)
```

#### Individual Tab Button
```
Display: flex items-center gap-2 py-4 px-2
Border bottom: border-b-2
Background: transparent
Cursor: pointer
Transition: all 200ms
White space: nowrap

Icon:
  - Size: w-5 h-5 (20px)
  - Margin right: built into gap-2

Text:
  - Font size: text-sm (14px)
  - Font weight: font-medium (500)
  - White space: nowrap
```

#### Tab States

**Active Tab**:
```
Border bottom: border-primary (2px solid hsl(225, 73%, 57%))
Text color: text-primary
Icon color: text-primary
```

**Completed Tab** (steps before current):
```
Border bottom: border-transparent
Text color: text-foreground
Icon color: text-foreground
Hover: text-primary (both text and icon)
```

**Inactive Tab** (steps after current):
```
Border bottom: border-transparent
Text color: text-muted-foreground hsl(215, 16%, 47%)
Icon color: text-muted-foreground
Cursor: not-allowed or default
Opacity: potentially reduced (opacity-60)
```

#### Tab Labels and Icons
```
Tab 1: Company Info
  - Icon: User (w-5 h-5)
  - Label: "Company Info"

Tab 2: Founding Info
  - Icon: Briefcase (w-5 h-5)
  - Label: "Founding Info"

Tab 3: Social Media Profile
  - Icon: Globe (w-5 h-5)
  - Label: "Social Media Profile"

Tab 4: Contact
  - Icon: Mail (w-5 h-5)
  - Label: "Contact"
```

### Content Area
```
Container: px-6 py-8 (24px horizontal, 32px vertical)
Max width: max-w-4xl mx-auto (896px centered)
Min height: min-h-[calc(100vh-200px)] (ensures content fills viewport)
```

### Footer Section
```
Background: bg-card or bg-background
Border top: border-t border-border
Padding: py-4 (16px vertical)
Text align: text-center
Margin top: mt-auto (pushes to bottom)

Text:
  - "© 2021 Jobpilot - Job Board. All rights Reserved"
  - Font size: text-sm (14px)
  - Color: text-muted-foreground
```

---

## STEP 1: COMPANY INFO

### Card Container
```
Background: bg-card (white)
Border: border border-border
Border radius: rounded-lg (8px)
Padding: p-6 (24px) or p-8 (32px on desktop)
Box shadow: shadow-sm (optional)
```

### Section Title
```
Text: "Logo & Banner Image"
Font size: text-xl (20px)
Font weight: font-semibold (600)
Color: text-foreground
Margin bottom: mb-6 (24px)
```

### Upload Section Layout
```
Container: grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6
Two columns on desktop, stacked on mobile
```

#### Logo Upload Area
```
Label: "Upload Logo"
  - Font size: text-sm
  - Font weight: font-medium
  - Margin bottom: mb-2

Upload container:
  - Width: w-full
  - Aspect ratio: aspect-square or fixed height h-48 (192px)
  - Border: border-2 border-dashed border-border
  - Border radius: rounded-lg
  - Background: bg-secondary/50 or bg-gray-50
  - Padding: p-8
  - Display: flex flex-col items-center justify-center
  - Cursor: pointer
  - Hover: bg-secondary or border-primary
  - Transition: all 200ms

Upload icon:
  - Icon: Upload or CloudUpload from Lucide
  - Size: w-8 h-8 or w-10 h-10
  - Color: text-muted-foreground
  - Margin bottom: mb-3

Primary text:
  - "Browse photo" (text-primary, font-medium) + " or drop here"
  - Font size: text-sm
  - Display: inline flex with gap

Helper text:
  - "A photo larger than 400 pixels work best. Max photo size 5 MB."
  - Font size: text-xs (12px)
  - Color: text-muted-foreground
  - Text align: center
  - Margin top: mt-2
  - Max width: max-w-xs
```

#### Banner Upload Area
```
Label: "Banner Image"
Same structure as Logo Upload but:
  - Width: full width if single column, wider aspect if two columns
  - Aspect ratio: aspect-video (16:9) or h-48
  - Helper text: "Banner images optical dimension 1520×400. Supported format JPEG, PNG. Max photo size 5 MB."
```

### Company Name Field
```
Label: "Company name"
  - Font size: text-sm
  - Font weight: font-medium
  - Margin bottom: mb-2

Input:
  - Height: h-12 (48px)
  - Width: w-full
  - Placeholder: "Company name" or blank
  - All default input styles
  - Margin bottom: mb-4
```

### About Us Field
```
Label: "About Us"
  - Same label styling
  - Margin bottom: mb-2

Textarea:
  - Min height: min-h-32 (128px)
  - Width: w-full
  - Padding: p-3 (12px)
  - Placeholder: "Write down about your company here. Let the candidate know who we are..."
  - Resize: vertical or none
  - All default textarea styles

Formatting toolbar (above textarea):
  - Container: flex gap-2 mb-2 p-2 border border-border rounded-md bg-secondary/30
  - Buttons: Small icon buttons (w-8 h-8)
  - Icons: Bold (B), Italic (I), Underline (U), Strikethrough (S), Link, BulletList, NumberedList
  - Each button:
    * Size: w-8 h-8
    * Padding: p-0
    * Display: flex items-center justify-center
    * Background: transparent
    * Hover: bg-secondary
    * Active/Selected: bg-primary text-white
    * Border radius: rounded-sm
```

### Action Button
```
Container: flex justify-end mt-6
Button:
  - Variant: Primary
  - Size: Large (h-12, px-8)
  - Text: "Save & Next"
  - Icon: ArrowRight (w-4 h-4, ml-2)
  - Width: auto (not full width on desktop), w-full on mobile
```

---

## STEP 2: FOUNDING INFO

### Section Title
```
Text: "Founding Info"
Same styling as Step 1 section title
```

### Three-Column Layout (Top Row)
```
Container: grid grid-cols-1 md:grid-cols-3 gap-4 mb-4
Responsive: 1 column mobile, 3 columns tablet+
```

#### Organization Type Field
```
Label: "Organization Type"
  - Font size: text-sm
  - Font weight: font-medium
  - Margin bottom: mb-2

Select dropdown:
  - Height: h-12
  - Width: w-full
  - Placeholder: "Select..."
  - Options: Government, Private, Public
  - Chevron icon: right side, w-4 h-4
```

#### Industry Types Field
```
Label: "Industry Types"
Same structure as Organization Type
Options: Technology, Healthcare, Finance, Education, etc.
```

#### Team Size Field
```
Label: "Team Size"
Same structure
Options: 1-10, 11-50, 51-200, 201-500, 500+, etc.
```

### Two-Column Layout (Second Row)
```
Container: grid grid-cols-1 md:grid-cols-2 gap-4 mb-4
```

#### Year of Establishment Field
```
Label: "Year of Establishment"
  - Same label styling

Date picker input:
  - Height: h-12
  - Width: w-full
  - Placeholder: "dd/mm/yyyy"
  - Calendar icon: positioned right, w-4 h-4
  - Opens calendar popover on click
  - Date format: DD/MM/YYYY or MM/DD/YYYY
```

#### Company Website Field
```
Label: "Company Website"
  - Same label styling

Input with icon:
  - Container: relative
  - Input: height h-12, padding-left pl-10 (for icon)
  - Link icon: 
    * Icon: Link from Lucide
    * Size: w-4 h-4
    * Position: absolute left-3 top-1/2 -translate-y-1/2
    * Color: text-muted-foreground
  - Placeholder: "Website url..."
  - Type: url
```

### Company Vision Field
```
Label: "Company Vision"
Same label styling

Textarea with formatting toolbar:
  - Min height: min-h-32 (128px)
  - Placeholder: "Tell us about your company vision..."
  - Same formatting toolbar as Step 1
  - Width: w-full
  - Margin bottom: mb-6
```

### Action Buttons
```
Container: flex justify-between items-center mt-6
Gap: gap-4

Previous Button:
  - Variant: Outline/Secondary
  - Size: Large (h-12, px-8)
  - Text: "Previous"
  - Position: Left side

Save & Next Button:
  - Variant: Primary
  - Size: Large (h-12, px-8)
  - Text: "Save & Next"
  - Icon: ArrowRight
  - Position: Right side
```

---

## STEP 3: SOCIAL MEDIA PROFILE

### Section Title
```
Text: "Social Media Profile"
Same styling as previous steps
Margin bottom: mb-6
```

### Social Link Item (Repeated for each link)
```
Container: space-y-4 (16px between each social link row)
Each row: flex gap-2 items-end
Responsive: stack on very small screens
```

#### Social Link Row Structure
```
Label (above row):
  - Text: "Social Link 1", "Social Link 2", etc.
  - Font size: text-sm
  - Font weight: font-medium
  - Color: text-foreground
  - Margin bottom: mb-2

Row container:
  - Display: flex gap-2
  - Align items: items-end (aligns to bottom of inputs)

Platform Selector (left):
  - Width: w-48 or w-1/3 (approximately 192px or 33%)
  - Height: h-12
  - Select dropdown with icon
  - Options display: Icon + Platform name
    * Facebook: Blue Facebook icon + "Facebook"
    * Twitter: Blue Twitter icon + "Twitter"
    * Instagram: Instagram gradient icon + "Instagram"
    * Youtube: Red Youtube icon + "Youtube"
    * LinkedIn: Blue LinkedIn icon
  - Icon size in dropdown: w-5 h-5
  - Icon positioned left with gap-2

URL Input (middle):
  - Flex: flex-1 (takes remaining space)
  - Height: h-12
  - Placeholder: "Profile link/url..."
  - Type: url

Remove Button (right):
  - Width: w-10 h-10
  - Background: bg-secondary or transparent
  - Border: 1px solid border or none
  - Border radius: rounded-md or rounded-full
  - Icon: X (close icon)
  - Icon size: w-4 h-4
  - Hover: bg-destructive/10, text-destructive
  - Display: flex items-center justify-center
```

### Default Social Links (Pre-populated)
```
Link 1: Facebook dropdown selected, empty URL input
Link 2: Twitter dropdown selected, empty URL input
Link 3: Instagram dropdown selected, empty URL input
Link 4: Youtube dropdown selected, empty URL input
```

### Add New Link Button
```
Container: mt-4 mb-6
Button:
  - Variant: Ghost or Outline
  - Width: w-full
  - Height: h-10 or h-12
  - Background: bg-secondary/50
  - Border: 1px dashed border-border (optional)
  - Display: flex items-center justify-center gap-2
  - Icon: Plus or PlusCircle
  - Icon size: w-4 h-4
  - Text: "Add New Social Link"
  - Font size: text-sm
  - Font weight: font-medium
  - Color: text-foreground or text-primary
  - Hover: bg-secondary
```

### Action Buttons
```
Same as Step 2: Previous (left) and Save & Next (right)
```

---

## STEP 4: CONTACT

### Section Title
```
Text: "Contact"
Same styling as previous steps
Margin bottom: mb-6
```

### Map Location Field
```
Label: "Map Location"
  - Font size: text-sm
  - Font weight: font-medium
  - Margin bottom: mb-2

Input:
  - Height: h-12
  - Width: w-full
  - Placeholder: "Enter location or click map"
  - Background: white
  - Note: This is a text input placeholder for map integration
  - Could be replaced with actual map embed later
  - Margin bottom: mb-4
```

### Phone Field
```
Label: "Phone"
  - Same label styling
  - Margin bottom: mb-2

Container: flex gap-2

Country Code Selector:
  - Width: w-32 (128px)
  - Height: h-12
  - Display: Country flag + code
  - Example: 🇧🇩 +880
  - Border: same as input
  - Background: white
  - Dropdown with country list

Phone Number Input:
  - Flex: flex-1 (remaining width)
  - Height: h-12
  - Type: tel
  - Placeholder: "Phone number.."
  - Margin bottom: mb-4
```

### Email Field
```
Label: "Email"
  - Same label styling

Input with icon:
  - Container: relative
  - Input: height h-12, padding-left pl-10
  - Mail icon:
    * Icon: Mail from Lucide
    * Size: w-4 h-4
    * Position: absolute left-3 top-1/2 -translate-y-1/2
    * Color: text-primary hsl(225, 73%, 57%)
  - Placeholder: "Email address"
  - Type: email
  - Margin bottom: mb-6
```

### Action Buttons
```
Container: flex justify-between items-center mt-6

Previous Button:
  - Same as other steps

Finish Editing Button:
  - Variant: Primary
  - Size: Large (h-12, px-8)
  - Text: "Finish Editing"
  - Icon: ArrowRight
  - Note: Different text than "Save & Next"
```

---

## PAGE 6: COMPLETION PAGE

### Overall Layout
```
Min height: min-h-screen
Background: bg-background hsl(0, 0%, 98%)
Display: flex flex-col (header at top, content center, footer bottom)
```

### Header (Same as Account Setup)
```
Logo section: Same as account setup header
Progress info: "Setup Progress" + "100% Completed"
Progress bar: w-full (100% filled with primary color)
```

### Main Content Area
```
Container: flex items-center justify-center min-h-[calc(100vh-200px)]
Padding: px-6 (24px horizontal)
```

### Content Card (Centered)
```
Max width: max-w-2xl (672px)
Padding: px-6
Text align: text-center
Space: space-y-6 (24px between elements)
```

#### Success Icon
```
Container: flex justify-center mb-8

Icon circle:
  - Width/Height: w-32 h-32 (128px)
  - Background: bg-primary/10 or hsl(225, 73%, 57%, 0.1)
  - Border radius: rounded-full
  - Display: flex items-center justify-center

Icon:
  - Icon: CheckCheck (double checkmark) from Lucide
  - Size: w-16 h-16 (64px)
  - Color: text-primary hsl(225, 73%, 57%)
  - Stroke width: 2 or 3 (thicker for emphasis)
```

#### Success Title
```
Text: "🎉 Congratulations, Your profile is 100% complete!"
Font size: text-3xl (30px)
Font weight: font-bold (700)
Color: text-foreground
Text align: text-center
Includes: Party emoji 🎉 at the beginning
Margin bottom: mb-4 or built into space-y-6
```

#### Description Text
```
Text: "Donec hendrerit, ante mattis pellentesque eleifend, tortor urna malesuada ante, eget aliquam nulla augue hendrerit ligula. Nunc mauris arcu, mattis sed sem vitae."
Font size: text-base (16px)
Color: text-muted-foreground hsl(215, 16%, 47%)
Line height: leading-relaxed (1.625)
Max width: max-w-xl mx-auto (640px centered)
Text align: text-center
Margin bottom: built into space-y-6
```

#### Action Buttons
```
Container: flex gap-4 justify-center mt-8
Flex wrap: flex-wrap (stack on very small screens)

View Dashboard Button:
  - Variant: Outline
  - Size: Large (h-12, px-8)
  - Text: "View Dashboard"
  - Width: auto

View Profile Button:
  - Variant: Primary
  - Size: Large (h-12, px-8)
  - Text: "View Profile"
  - Width: auto
```

### Footer (Same as Account Setup)
```
Border top: border-t border-border
Padding: py-4
Text: "© 2021 Jobpilot - Job Board. All rights Reserved"
Text align: center
Font size: text-sm
Color: text-muted-foreground
Margin top: mt-auto (pushed to bottom)
```

---

## RESPONSIVE BREAKPOINTS & BEHAVIOR

### Breakpoint Definitions
```
sm: 640px   - Small tablets
md: 768px   - Tablets
lg: 1024px  - Small laptops
xl: 1280px  - Desktops
2xl: 1536px - Large desktops
```

### Login/Register Pages
```
Mobile (< lg:1024px):
  - Left gradient panel: hidden
  - Right form panel: w-full, centered
  - Form max-width: max-w-md (448px)
  - Padding: p-6 or p-8

Desktop (lg:1024px+):
  - Split layout: flex-row
  - Left panel: w-1/2, gradient background visible
  - Right panel: w-1/2
  - Both panels: min-h-screen
```

### Account Setup Navigation Tabs
```
Mobile:
  - Horizontal scroll: overflow-x-auto
  - Tabs: min-w-max (no wrapping)
  - Scrollbar: hidden or thin
  - Padding: pb-2 for scrollbar clearance

Tablet/Desktop:
  - Full horizontal layout
  - No scrolling needed
  - Tabs: distributed evenly or with gap-8
```

### Account Setup Form Layouts
```
Mobile (< md:768px):
  - All grids: grid-cols-1 (single column)
  - Buttons: w-full (full width)
  - Upload areas: stacked vertically

Tablet (md:768px - lg:1024px):
  - Some grids: grid-cols-2
  - Buttons: auto width
  - Upload areas: side by side if space permits

Desktop (lg:1024px+):
  - Full multi-column layouts
  - Grid-cols-2 or grid-cols-3 as designed
  - Buttons: auto width, positioned as designed
  - Maximum content width: max-w-4xl
```

### Social Media Step
```
Mobile:
  - Platform selector: full width or w-32
  - URL input: full width on next line
  - Remove button: absolute right or next line

Desktop:
  - Row layout: selector w-48, input flex-1, button w-10
  - All in one line
```

---

## INTERACTIVE STATES & TRANSITIONS

### Hover States
```
Links:
  - Underline appears: transition-all duration-200
  - Color may intensify slightly

Buttons:
  - Primary: opacity-90 or darken by 10%
  - Outline: bg-secondary
  - Ghost: bg-secondary
  - Transition: all 200ms ease

Inputs:
  - Border color: border-muted-foreground or slight darken
  - Transition: border-color 200ms

Tab buttons:
  - Completed tabs: text-primary (color change)
  - Inactive tabs: no hover effect
```

### Focus States
```
All inputs, textareas, selects:
  - Border: 2px solid primary
  - Box shadow: 0 0 0 2px hsl(225, 73%, 57%, 0.2)
  - Outline: none
  - Transition: all 200ms

Buttons:
  - Ring: ring-2 ring-primary/20
  - Outline: none
  - Transition: all 200ms

Keyboard focus indicator:
  - Visible focus ring on all interactive elements
  - Tab order: logical top-to-bottom, left-to-right
```

### Active States
```
Buttons:
  - Slightly darker or scale-95
  - Transition: transform 100ms

Tabs:
  - Border-bottom: 2px solid primary
  - Text and icon: text-primary
  - Maintains state (not just momentary)

Radio/Checkbox:
  - Inner fill or checkmark appears
  - Border thickens or changes color
```

### Disabled States
```
Inputs, buttons, selects:
  - Opacity: opacity-50
  - Cursor: cursor-not-allowed
  - Pointer events: none (sometimes)
  - Background: may be grayed out further

Tabs (future steps):
  - Opacity: opacity-60
  - Cursor: not-allowed
  - No interaction
```

### Loading States
```
Buttons:
  - Disabled during loading
  - Spinner icon: w-4 h-4, animate-spin
  - Text: "Loading..." or keep original
  - Cursor: cursor-wait or cursor-not-allowed

Form submission:
  - All inputs: disabled
  - Submit button: loading state
  - Prevent multiple submissions
```

---

## ANIMATIONS & TRANSITIONS

### Progress Bar Animation
```
Property: width
Duration: 300ms
Easing: ease-in-out
Trigger: On step change
Class: transition-all duration-300
```

### Tab Transitions
```
Property: color, border-color
Duration: 200ms
Easing: ease
Class: transition-colors duration-200
```

### Button Interactions
```
Property: background-color, opacity, transform
Duration: 200ms
Easing: ease
Hover: Smooth color change
Active: scale-95 (slight press effect)
```

### Input Focus
```
Property: border-color, box-shadow
Duration: 200ms
Easing: ease
```

### Modal Animations
```
Backdrop: fade-in (opacity 0 to 1), duration 200ms
Modal card: scale-in (scale-95 to scale-100) + fade-in, duration 200ms, easing ease-out
Exit: reverse of enter
```

### Page Transitions (Optional)
```
Can add route transitions:
  - Fade between pages
  - Slide transitions
  - Duration: 300ms
```

---

## ACCESSIBILITY REQUIREMENTS

### Required Field Indicators
```
Red asterisk:
  - Color: text-destructive hsl(0, 84%, 60%)
  - Position: After label text
  - Font size: Same as label
  - Example: "Email ID *"
  - All required fields must have asterisk

HTML required attribute:
  - Add required attribute to input element
  - Enables browser validation
```

### Focus Management
```
Focus rings:
  - Visible on all interactive elements
  - Never use outline-none without replacement
  - Ring width: 2px
  - Ring color: primary with opacity

Tab order:
  - Logical: top to bottom, left to right
  - Skip navigation link (optional)
  - No keyboard traps

Focus trapping:
  - Modal dialogs: trap focus within modal
  - Return focus to trigger element on close
```

### Color Contrast (WCAG AA)
```
Text on background:
  - Primary text on white: hsl(222, 47%, 11%) - High contrast
  - Secondary text: hsl(215, 16%, 47%) - Sufficient contrast
  - Links: hsl(225, 73%, 57%) - Good contrast

Text on primary:
  - White text on primary blue: Excellent contrast
  - Check: 4.5:1 minimum for normal text
  - Check: 3:1 minimum for large text (18px+)

Disabled elements:
  - Must still be perceivable
  - Minimum contrast: 3:1 for UI components
```

### Form Validation & Errors
```
Error messages:
  - Color: text-destructive
  - Icon: AlertCircle or X icon
  - Position: Below input field
  - Font size: text-sm
  - Margin: mt-1
  - Aria-describedby: Link input to error message

Error input state:
  - Border: 2px solid destructive
  - Ring: destructive color
  - Aria-invalid: true

Success state:
  - Border: success green (optional)
  - Checkmark icon (optional)
  - Aria-invalid: false
```

### ARIA Labels & Roles
```
Buttons:
  - Aria-label for icon-only buttons
  - Example: "Close modal", "Remove social link"

Form fields:
  - Label element with for attribute
  - Or aria-label if no visible label

Tabs:
  - Role: tablist (container)
  - Role: tab (each tab button)
  - Aria-selected: true/false
  - Aria-controls: links tab to panel

Progress bar:
  - Role: progressbar
  - Aria-valuenow: current percentage
  - Aria-valuemin: 0
  - Aria-valuemax: 100
```

---

## ERROR HANDLING UI

### Form Field Errors
```
Error message container:
  - Display: flex items-center gap-1
  - Margin: mt-1
  - Font size: text-sm
  - Color: text-destructive

Error icon:
  - Icon: AlertCircle
  - Size: w-4 h-4
  - Color: text-destructive

Error text examples:
  - "This field is required"
  - "Please enter a valid email address"
  - "Password must be at least 8 characters"
  - "Passwords do not match"
```

### Invalid Input Styling
```
Input border: 2px solid hsl(0, 84%, 60%)
Box shadow: 0 0 0 2px hsl(0, 84%, 60%, 0.2)
Focus ring: Same destructive color
Transition: all 200ms
```

### Success Messages (in modals, etc.)
```
Container:
  - Background: hsl(142, 76%, 95%)
  - Border: 1px solid hsl(142, 76%, 36%)
  - Border radius: rounded-md
  - Padding: p-3 or p-4

Icon (optional):
  - Icon: CheckCircle
  - Size: w-5 h-5
  - Color: hsl(142, 76%, 36%)

Text:
  - Color: hsl(142, 76%, 30%) or text-foreground
  - Font size: text-sm
  - Font weight: font-medium
```

### Warning Messages
```
Background: hsl(38, 92%, 95%)
Border: 1px solid hsl(38, 92%, 50%)
Text color: hsl(38, 92%, 30%)
Icon: AlertTriangle
```

---

## LOADING STATES

### Button Loading
```
Disabled state: opacity-50, cursor-not-allowed
Spinner: 
  - Icon: Loader2 or similar
  - Size: w-4 h-4
  - Animation: animate-spin
  - Position: Before or replace text
Text: "Loading..." or original text with spinner
```

### Form Submission Loading
```
All inputs: disabled
Submit button: loading state
Optional overlay: semi-transparent layer over form
Prevent clicks: pointer-events-none
```

### Page Loading (Optional)
```
Skeleton screens:
  - Use skeleton components
  - Animate: pulse or shimmer
  - Match approximate layout

Loading spinner:
  - Center of page
  - Size: w-8 h-8 or larger
  - Color: text-primary
  - Animation: animate-spin
```

---

## Z-INDEX HIERARCHY

```
Base content: z-0
Sticky header: z-10
Dropdown menus: z-20
Popovers, tooltips: z-30
Modals, dialogs: z-40
Toasts, notifications: z-50
```

---

## FILE UPLOAD COMPONENT DETAILS

### Visual Design
```
Container:
  - Border: border-2 border-dashed border-border hsl(214, 32%, 91%)
  - Background: bg-secondary/50 or hsl(210, 17%, 98%)
  - Padding: p-8 (32px) or p-6 on mobile
  - Border radius: rounded-lg (8px)
  - Display: flex flex-col items-center justify-center
  - Min height: min-h-48 or aspect-square
  - Cursor: cursor-pointer
  - Transition: all 200ms
```

### Upload States

**Default:**
```
Border: 2px dashed hsl(214, 32%, 91%)
Background: bg-secondary/50
```

**Hover:**
```
Border: 2px dashed hsl(225, 73%, 57%) - primary
Background: bg-primary/5 or hsl(225, 73%, 57%, 0.05)
```

**Drag Over:**
```
Border: 2px dashed hsl(225, 73%, 57%)
Background: bg-primary/10
Scale: scale-102 (slightly larger)
```

**Error:**
```
Border: 2px dashed hsl(0, 84%, 60%)
Background: bg-destructive/5
```

**Success/Uploaded:**
```
Border: 2px solid hsl(142, 76%, 36%)
Background: bg-success/5
Checkmark icon: visible
```

### Upload Content
```
Upload icon:
  - Icon: Upload, CloudUpload, or Image
  - Size: w-10 h-10
  - Color: text-muted-foreground
  - Margin bottom: mb-4

Primary text:
  - "Browse photo" in text-primary, font-medium, hover:underline
  - " or drop here" in text-foreground
  - Font size: text-sm or text-base

Helper text:
  - Font size: text-xs (12px)
  - Color: text-muted-foreground
  - Text align: center
  - Max width: max-w-xs
  - Margin top: mt-2
  - Line height: leading-relaxed

Browse button (optional):
  - Variant: Secondary
  - Size: Small (h-8, px-4)
  - Text: "Browse"
  - Position: Below text or replace text
```

---

## DESIGN PRINCIPLES SUMMARY

1. **Consistency**: Same spacing, colors, patterns throughout all pages
2. **Clarity**: Clear labels, helpful text, obvious actions, no ambiguity
3. **Visual Hierarchy**: Font sizes, weights, colors guide user attention
4. **Feedback**: Clear states for hover, focus, active, error, success
5. **Accessibility**: Keyboard navigation, sufficient contrast, screen reader support, ARIA labels
6. **Responsiveness**: Adapts gracefully to all screen sizes (mobile-first approach)
7. **Performance**: Smooth transitions (200-300ms), optimized rendering
8. **Simplicity**: Clean, uncluttered interface, focused content
9. **Professionalism**: Business-appropriate color scheme, typography, and tone
10. **User-Focused**: Easy to understand, minimal cognitive load, clear progress indication

---

## COMPONENT LIBRARY MAPPING

### Shadcn/UI Components Used
```
- Button: All buttons throughout
- Input: Text inputs, email, password, url, tel
- Label: All form labels
- Textarea: About Us, Company Vision fields
- Select: Dropdowns for Organization Type, Industry, Team Size, Country codes, Social platforms
- Checkbox: Terms acceptance
- RadioGroup: Gender selection
- Card: Main form containers
- Progress: Progress bar in header
- Tabs: Navigation tabs (custom styled)
- Dialog/Modal: OTP verification modal
- Popover: Date picker calendar
- Calendar: Date selection for Year of Establishment
```

### Custom Components to Create
```
- FileUpload: Logo and banner upload areas
- RichTextEditor: Textarea with formatting toolbar
- SocialLinkRow: Platform selector + URL input + Remove button
- StepIndicator: Progress bar with percentage
- TabNavigation: Custom styled tabs with icons
- PhoneInput: Country code selector + phone number input
- CountrySelect: Flag + country code dropdown
```

---

## ADDITIONAL IMPLEMENTATION NOTES

### Form Validation
```
Real-time validation:
  - On blur: Validate individual fields
  - On submit: Validate entire form
  - Show errors immediately after blur or submit attempt

Validation rules:
  - Email: Must be valid email format
  - Password: Minimum 8 characters, potentially complexity requirements
  - Phone: Valid phone number format for selected country
  - URL: Valid URL format (http:// or https://)
  - Required fields: Cannot be empty
  - Confirm password: Must match password field
```

### Data Persistence
```
Local storage:
  - Save form data on each change
  - Restore on page reload
  - Clear on successful submission

Draft saving:
  - Auto-save every 30 seconds (optional)
  - Save on step navigation
  - Toast notification: "Draft saved"

Navigation warnings:
  - Warn before leaving page with unsaved changes
  - "You have unsaved changes. Are you sure you want to leave?"
```

### Navigation Flow
```
Linear flow:
  - Login → Register → Account Setup (4 steps) → Completion
  - Cannot skip steps in account setup
  - Can navigate backward with "Previous" button
  - Forward navigation only after validation passes

Progress tracking:
  - Step 1: 25% complete
  - Step 2: 50% complete
  - Step 3: 75% complete
  - Step 4: 100% complete (shown on completion page)
```

### Browser Support
```
Modern browsers:
  - Chrome 90+
  - Firefox 88+
  - Safari 14+
  - Edge 90+

Mobile browsers:
  - iOS Safari 14+
  - Chrome Mobile 90+
  - Samsung Internet 14+

Graceful degradation:
  - Fallbacks for CSS features
  - Polyfills for JS features if needed
  - Progressive enhancement approach
```

---

This ultra-detailed design system guide provides pixel-perfect specifications for implementing the Jobpilot company registration and account setup flow. Every color, spacing, font size, and interaction state is documented for precise implementation.

---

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