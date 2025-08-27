# Dynamic Contact Details Page (JSON-Based UI)

A modern, dynamic CRM contact details page built with React, TypeScript, and Tailwind CSS. This application demonstrates config-driven UI rendering where the layout and field structure are determined by JSON configuration files.

## 📱 Screenshots

### Mobile View
![Mobile View](src/assets/Vite%20_%20React%20_%20TS.jpeg)

### Desktop View
![Desktop View](src/assets/image.png)

The application features a responsive design that adapts seamlessly between mobile and desktop views:
- **Mobile**: Single-column layout with natural body scrolling
- **Desktop**: Three-panel layout with independent internal scrolling

## 🚀 Features

- **Dynamic Layout Rendering**: Page layout is controlled by `layout.json` configuration
- **Configurable Contact Fields**: Contact fields and folders are defined in `contactFields.json`
- **Real-time Data**: Contact data is managed through `contactData.json`
- **Responsive Design**: Built with Tailwind CSS for modern, responsive UI
- **Atomic Design Pattern**: Components organized following atomic design principles
- **TypeScript**: Full type safety throughout the application
- **Mock API Simulation**: Custom hooks simulate API calls with caching

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **State Management**: React Hooks
- **Component Architecture**: Atomic Design Pattern
- **Development**: Hot Module Replacement (HMR)

## 📁 Project Structure

```
src/
├── components/
│   ├── atoms/           # Basic building blocks
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Tag.tsx
│   │   ├── Icon.tsx
│   │   └── LoadingSpinner.tsx
│   ├── molecules/       # Simple combinations of atoms
│   │   ├── ContactField.tsx
│   │   ├── ContactFolder.tsx
│   │   ├── ConversationItem.tsx
│   │   └── NoteItem.tsx
│   ├── organisms/       # Complex UI components
│   │   ├── ContactDetailsPanel.tsx
│   │   ├── ConversationsPanel.tsx
│   │   └── NotesPanel.tsx
│   └── templates/       # Page-level components
│       └── ContactDetailsTemplate.tsx
├── data/               # JSON configuration files
│   ├── layout.json
│   ├── contactFields.json
│   ├── contactData.json
│   ├── conversations.json
│   └── notes.json
├── hooks/              # Custom React hooks
│   └── useData.ts
├── types/              # TypeScript type definitions
│   └── index.ts
└── utils/              # Utility functions
```

## 🎯 How Each JSON Config is Used

### 1. `layout.json`
- **Purpose**: Determines which sections appear on the page and their order
- **Usage**: The template component reads this configuration to render panels in the correct order
- **Example**: `["contactDetails", "conversations", "notes"]` renders three panels side by side

### 2. `contactFields.json`
- **Purpose**: Defines folders and fields within the Contact Details panel
- **Usage**: The ContactDetailsPanel component dynamically renders folders and fields based on this configuration
- **Features**: Supports different field types (string, phone, email, radio, multi-select)

### 3. `contactData.json`
- **Purpose**: Contains the actual values for fields listed in the folders
- **Usage**: Populates the contact fields with real data
- **Features**: Supports both string and array values for multi-select fields

### 4. `conversations.json` & `notes.json`
- **Purpose**: Mock data for conversations and notes sections
- **Usage**: Provides realistic data for the conversations and notes panels

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd crm-contact-details
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Component Architecture

### Atomic Design Pattern

1. **Atoms**: Basic building blocks (Button, Input, Tag, Icon)
2. **Molecules**: Simple combinations of atoms (ContactField, ConversationItem)
3. **Organisms**: Complex UI components (ContactDetailsPanel, ConversationsPanel)
4. **Templates**: Page-level components that orchestrate organisms

### Key Components

- **ContactDetailsTemplate**: Main template that orchestrates the layout
- **ContactDetailsPanel**: Renders contact information with dynamic fields
- **ConversationsPanel**: Displays conversations with messaging capability
- **NotesPanel**: Shows notes with add/edit functionality

## 🔧 Customization

### Adding New Field Types
1. Update the `ContactField` type in `src/types/index.ts`
2. Modify the `ContactField` component to handle the new type
3. Add the field type to your `contactFields.json`

### Modifying Layout
1. Edit `src/data/layout.json` to change panel order
2. Update the `getPanelWidth` function in `ContactDetailsTemplate.tsx` for custom widths

### Styling
- All styling is done with Tailwind CSS classes
- Custom styles can be added to `src/index.css`
- Component-specific styles are applied through className props

## 🧪 Development Features

- **Hot Module Replacement**: Instant updates during development
- **TypeScript**: Full type safety and IntelliSense
- **ESLint**: Code quality and consistency
- **Responsive Design**: Works on desktop and mobile devices

## 📱 Responsive Design

The application is built with responsive design principles:
- Uses CSS Grid for layout
- Tailwind's responsive utilities
- Mobile-first approach
- Flexible panel widths

### Responsive Behavior
- **Mobile & Tablet (< 1024px)**: Single-column layout with natural body scrolling
- **Desktop (≥ 1024px)**: Three-panel layout with fixed height and independent internal scrolling
- **Touch-friendly**: Optimized for mobile interaction
- **Professional desktop experience**: Fixed height layout with panel-specific scrolling

## 🔄 State Management

- Uses React hooks for local state management
- Custom `useData` hook for API simulation
- Caching mechanism for better performance
- Optimistic updates for better UX

## 🚀 Performance Optimizations

- Component memoization where appropriate
- Efficient re-rendering with proper dependency arrays
- Lazy loading of components (if needed)
- Optimized bundle size with Vite

## 🐛 Known Issues

- Currently no backend integration (uses mock data)
- Form validation is basic (can be enhanced)
- No persistent storage (data resets on refresh)

## 🔮 Future Enhancements

- [ ] Add form validation
- [ ] Implement persistent storage
- [ ] Add more field types
- [ ] Enhance responsive design
- [ ] Add unit tests
- [ ] Implement real API integration

## 📄 License

This project is created for demonstration purposes as part of a take-home assignment.

---

**Note**: This application is designed to showcase modern React development practices, component architecture, and config-driven UI rendering. The JSON-based approach allows for easy customization and demonstrates how real-world CRMs handle dynamic field definitions and page layouts. 