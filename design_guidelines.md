# Design Guidelines: Pathology Reporting Tool

## Design Approach: Material Design System
**Justification**: Medical productivity tool requiring clarity, efficiency, and professional credibility. Material Design provides excellent form patterns, data display components, and proven usability for information-dense applications.

## Core Design Principles
1. **Clinical Professionalism**: Clean, trustworthy interface appropriate for medical context
2. **Efficiency First**: Minimize clicks, streamline report generation workflow
3. **Data Clarity**: Clear hierarchy for patient information and test parameters
4. **Print-Optimized**: Ensure generated reports translate perfectly to PDF/print

## Color Palette

### Light Mode
- **Primary**: 199 89% 48% (Medical blue - trustworthy, professional)
- **Primary Variant**: 199 89% 38%
- **Surface**: 0 0% 98% (Off-white for reduced eye strain)
- **Background**: 0 0% 100%
- **Text Primary**: 220 13% 18%
- **Text Secondary**: 220 9% 46%
- **Border**: 220 13% 91%
- **Success**: 142 71% 45% (For completed reports)
- **Warning**: 38 92% 50% (For incomplete data)

### Dark Mode
- **Primary**: 199 84% 55%
- **Surface**: 220 13% 14%
- **Background**: 220 13% 10%
- **Text Primary**: 0 0% 98%
- **Text Secondary**: 220 9% 65%
- **Border**: 220 13% 23%

## Typography
**Fonts**: Inter (primary), Roboto Mono (data/measurements)

### Hierarchy
- **Page Headers**: text-2xl font-semibold (24px)
- **Section Headers**: text-lg font-medium (18px)
- **Form Labels**: text-sm font-medium (14px)
- **Body Text**: text-base (16px)
- **Data Fields**: text-base font-mono (measurements, IDs)
- **Helper Text**: text-sm text-secondary (14px)

## Layout System
**Spacing Units**: Consistent use of 4, 6, 8, 12, 16, 24 (p-4, gap-6, mb-8, etc.)

### Grid Structure
- **Max Width**: max-w-7xl for dashboard, max-w-4xl for forms
- **Section Padding**: px-6 py-8 on desktop, px-4 py-6 on mobile
- **Card Spacing**: gap-6 between cards
- **Form Spacing**: space-y-6 for form sections, space-y-4 for field groups

## Component Library

### Navigation
- **Top Bar**: Fixed header with pathology name/logo, user profile, settings
- **Sidebar**: Collapsible navigation (Dashboard, New Report, Report History, Templates, Settings)
- **Active State**: Primary color background with white text
- **Icons**: Material Icons via CDN

### Dashboard
- **Stats Cards**: Grid of 3-4 cards showing: Total Reports, Pending Reports, Recent Templates, Quick Actions
- **Recent Reports Table**: Sortable table with patient name, report type, date, status, actions
- **Quick Actions**: Prominent "Create New Report" button (Primary, large size)

### Report Creation Form
**Multi-Step Layout**:
1. **Step 1 - Patient Information**: Name, Age, Gender, Patient ID, Sample ID, Collection Date (2-column grid on desktop)
2. **Step 2 - Report Type Selection**: Radio cards with icons for report categories (Histopathology, Hematology, Clinical Chemistry, Microbiology, etc.)
3. **Step 3 - Test Parameters**: Dynamic form based on selected report type (organized in logical sections)
4. **Step 4 - Review & Generate**: Summary view with edit capability, pathology header preview

**Form Components**:
- **Text Inputs**: Outlined style with floating labels, helper text below
- **Select Dropdowns**: Material-style with search capability for long lists
- **Date Pickers**: Calendar overlay, DD/MM/YYYY format (India standard)
- **Radio Groups**: Cards with icon, title, description for report types
- **Validation**: Inline error states with red text and border
- **Progress Indicator**: Stepper component showing 4 steps at top

### Report Templates
- **Template Library**: Card grid (2-3 columns) showing saved templates
- **Template Cards**: Report type icon, template name, last modified, use count, action buttons
- **Template Editor**: Similar to report creation but with save/update options

### Generated Reports (Print/PDF View)
- **Header Section**: Pathology name, address, contact, logo (fixed at top)
- **Patient Details Box**: Bordered section with all patient information
- **Test Results Table**: Clean, bordered table with parameter name, result, reference range, unit columns
- **Footer**: Doctor signature line, report date, disclaimer text
- **Styling**: Minimal colors (black text, subtle borders), optimized for print

### Buttons & Actions
- **Primary**: Solid primary color, white text (Create Report, Generate PDF)
- **Secondary**: Outlined primary color (Cancel, Back, Save Draft)
- **Destructive**: Red color (Delete Report)
- **Size Variants**: Large (px-6 py-3), Medium (px-4 py-2), Small (px-3 py-1.5)

### Data Display
- **Tables**: Alternating row colors (subtle), hover highlight, sortable headers with icons
- **Cards**: Elevated (shadow-sm), rounded-lg, p-6
- **Status Badges**: Rounded-full with appropriate colors (Green: Completed, Yellow: Draft, Gray: Archived)

### Modals & Overlays
- **Confirmation Dialogs**: Centered modal for delete/discard actions
- **Report Preview**: Full-screen modal with close button, download/print actions
- **Settings Panel**: Slide-in panel from right for user preferences

## Responsive Behavior
- **Desktop (≥1024px)**: Sidebar visible, 2-3 column layouts, expanded forms
- **Tablet (768-1023px)**: Collapsible sidebar, 2-column forms, stacked stats
- **Mobile (<768px)**: Bottom navigation, single column, stacked components, hamburger menu

## Accessibility
- Maintain WCAG AA contrast ratios (4.5:1 for text)
- Form inputs have visible focus states with primary color ring
- Screen reader labels for all interactive elements
- Keyboard navigation support throughout
- Dark mode with consistent contrast maintained

## Images
**Logo Placeholder**: Top-left of header (150x60px recommended). Use generic medical cross or microscope icon if no logo provided.

**No Hero Image**: This is a utility application - dashboard view on load, not a marketing page.