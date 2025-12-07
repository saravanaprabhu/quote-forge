# Design Guidelines: Indian SMB Quote Generator

## Design Approach
**Selected Framework:** Fluent Design System (productivity-focused)
**Justification:** This is a utility-first B2B application requiring clarity, efficiency, and professional output. The design prioritizes data legibility, form usability, and document quality over visual flair.

**Key Principles:**
- Efficiency first: Minimize clicks, maximize productivity
- Professional output: Quote documents must inspire trust
- Data clarity: Financial information must be immediately scannable
- Indian business context: Reflect GST compliance and local business norms

---

## Typography System

**Font Stack:** Inter (via Google Fonts CDN)
- **Headings:** font-semibold, tracking-tight
  - Page titles: text-2xl
  - Section headers: text-xl
  - Card headers: text-lg
- **Body text:** text-sm to text-base, font-normal
- **Data/Numbers:** font-medium for emphasis, tabular-nums for alignment
- **Labels:** text-xs uppercase tracking-wide text-gray-600 for form labels

---

## Layout & Spacing System

**Spacing Units:** Tailwind units of 2, 4, 6, and 8 (p-2, m-4, gap-6, py-8)
- Component padding: p-4 to p-6
- Section spacing: py-8 to py-12
- Form field gaps: gap-4
- Card spacing: space-y-6

**Grid Structure:**
- Main app: Sidebar navigation (w-64) + Content area (flex-1)
- Quote creation: Two-column layout on desktop (md:grid-cols-2) - Form inputs (left) + Live preview (right)
- Price Book: Three-column grid for product cards (lg:grid-cols-3 md:grid-cols-2)

**Container Widths:**
- App content: max-w-7xl mx-auto
- Forms: max-w-2xl
- Quote preview: max-w-4xl (A4 proportions)

---

## Component Library

### Navigation
- **Sidebar:** Fixed left navigation with company logo at top, main menu items with icons (Home, Quotes, Price Book, Settings)
- **Top Bar:** Breadcrumbs + user profile dropdown on right

### Forms & Inputs
- **Text inputs:** Bordered (border-2), rounded-lg, px-4 py-2.5, clear focus states
- **Labels:** Positioned above inputs with mb-2
- **Select dropdowns:** Match input styling with chevron indicator
- **Number inputs:** Right-aligned text for financial fields
- **Validation:** Inline error messages below fields in red

### Quote Creation Interface
- **Company/Customer Sections:** Card-based (rounded-lg border p-6) with clear section headers
- **Line Items Table:** 
  - Headers: Sticky with border-b-2
  - Columns: Item Name (flex-1), Description (flex-1), Qty (w-20), Unit Price (w-32), Amount (w-32)
  - Add Row button: Prominent, positioned below table
- **Price Book Modal:** Full-screen overlay (md:max-w-4xl centered), searchable product grid
- **Financial Summary:** Right-aligned card with clear hierarchy (larger text for Grand Total)

### Quote Document Layout
- **Header Section:** 
  - Company logo (left, max-h-20)
  - "QUOTATION" title (right, large bold)
  - Seller details below logo (3-line address format)
- **Customer Section:** Clear "Bill To:" label, bordered box
- **Quote Metadata:** Quote number, date, validity in grid format
- **Line Items Table:** 
  - Full-width, alternating row backgrounds
  - Bold column headers, right-aligned numbers
- **Summary Box:** Bottom-right, bordered, with line-by-line breakdown (Subtotal → Discount → Taxable → GST → Total)
- **Footer:** Terms & conditions, bank details in smaller text

### Data Display
- **Price Book Cards:** 
  - Vertical cards with product name (heading), description (2 lines), unit price (prominent)
  - Action buttons in footer (Edit, Delete, Add to Quote)
- **Status Badges:** Pill-shaped for quote status (Draft, Sent, Accepted)
- **Empty States:** Centered icon + message + CTA button

### Buttons
- **Primary:** Solid background, rounded-lg, px-6 py-2.5, font-medium
- **Secondary:** Border-2, transparent background, same padding
- **Icon buttons:** Square (w-10 h-10), centered icon
- **Sizes:** Small (px-3 py-1.5), Default (px-6 py-2.5), Large (px-8 py-3)

### Icons
**Library:** Heroicons via CDN
- Navigation icons: 24px
- Button icons: 20px
- Form field icons: 16px

---

## Print Stylesheet Specifications
- Hide navigation, breadcrumbs, action buttons when printing
- Use print-friendly fonts and spacing (slightly larger line-height)
- Ensure tables don't break across pages (page-break-inside: avoid)
- Add page margins for professional appearance

---

## Responsive Behavior
- **Desktop (lg:):** Full sidebar + two-column layouts
- **Tablet (md:):** Collapsible sidebar, single-column forms with preview below
- **Mobile (base):** Hamburger menu, stacked layouts, horizontal scroll for tables

---

## Accessibility
- All form inputs have associated labels (for/id matching)
- Tab order follows logical flow
- ARIA labels for icon-only buttons
- Keyboard navigation for modal dialogs
- Sufficient color contrast for text and borders (handled in implementation)