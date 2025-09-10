# Workflow Manager Frontend

A modern Next.js application for managing and executing AI-powered workflows. This frontend provides an intuitive interface for creating workflows, configuring AI prompts, and executing them with user input.

## 🚀 Features

- **Workflow Management**: Browse and select from available workflows
- **Dynamic Workflow Builder**: Create custom workflows with multiple fields
- **AI Integration**: Execute workflows with user input and get AI-generated results
- **Real-time Feedback**: Loading states and error handling for better UX
- **Responsive Design**: Mobile-friendly interface built with Tailwind CSS

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Deployment**: Vercel

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (version 18.0 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- A running FastAPI backend (see backend repository for setup)

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd mvp-frontend
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Environment Configuration

Create a `.env.local` file in the root directory:

```bash
# Next.js Environment Variables
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

**Note**: Update the `NEXT_PUBLIC_API_BASE_URL` to match your FastAPI backend URL.

### 4. Start the Development Server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## 📁 Project Structure

```
mvp-frontend/
├── app/
│   ├── builder/
│   │   └── page.tsx          # Workflow builder page
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout component
│   └── page.tsx              # Main workflow manager page
├── lib/
│   ├── api-client.ts         # Axios configuration
│   └── types.ts              # TypeScript interfaces
├── public/                   # Static assets
├── .env.local               # Environment variables
├── next.config.ts           # Next.js configuration
├── package.json             # Dependencies and scripts
├── tailwind.config.ts       # Tailwind CSS configuration
└── vercel.json              # Vercel deployment configuration
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## 🌐 API Integration

The frontend communicates with a FastAPI backend through the following endpoints:

### Workflow Endpoints
- `GET /workflows/` - Fetch all available workflows
- `GET /workflows/{id}` - Fetch specific workflow details
- `POST /workflows/` - Create a new workflow
- `POST /workflows/{id}/fields` - Add fields to a workflow
- `POST /workflows/{id}/execute` - Execute a workflow

### API Client Configuration

The `lib/api-client.ts` file contains a pre-configured Axios instance with:
- Base URL from environment variables
- Request/response interceptors
- Error handling
- Timeout configuration

## 🎨 UI Components

### Main Page (`app/page.tsx`)
- Workflow selection interface
- User input form
- Results display
- Loading states and error handling

### Builder Page (`app/builder/page.tsx`)
- Workflow creation form
- Dynamic field management
- Data type selection
- Prompt template configuration

## 🚀 Deployment to Vercel

### Method 1: Vercel CLI (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy from project directory**
   ```bash
   vercel
   ```

4. **Follow the prompts**:
   - Link to existing project or create new
   - Set up environment variables
   - Deploy

### Method 2: GitHub Integration

1. **Push your code to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "New Project"
   - Import your repository
   - Configure build settings (auto-detected for Next.js)

3. **Set Environment Variables**:
   - In Vercel dashboard, go to Project Settings
   - Navigate to Environment Variables
   - Add `NEXT_PUBLIC_API_BASE_URL` with your production API URL

### Method 3: Vercel Dashboard

1. **Manual Upload**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Upload your project folder
   - Configure settings and deploy

## 🔧 Environment Variables

### Development (`.env.local`)
```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

### Production (Vercel Dashboard)
```bash
NEXT_PUBLIC_API_BASE_URL=https://your-api-domain.com
```

## 📱 Features Overview

### Workflow Manager
- **Browse Workflows**: View all available workflows
- **Select Workflow**: Choose a workflow to configure
- **Input Processing**: Enter user input for workflow execution
- **Results Display**: View AI-generated outputs for each field

### Workflow Builder
- **Create Workflows**: Build custom workflows with multiple fields
- **Field Configuration**: Set field names, data types, and prompt templates
- **Data Types**: Support for text, number, email, URL, date, boolean, JSON, and markdown
- **Real-time Preview**: See workflow structure as you build

## 🛡️ Security Features

- **Environment Variables**: Sensitive data stored in environment variables
- **API Error Handling**: Comprehensive error handling for API calls
- **Input Validation**: Client-side validation for form inputs
- **Security Headers**: Configured in `vercel.json` for production

## 🐛 Troubleshooting

### Common Issues

1. **API Connection Errors**
   - Verify `NEXT_PUBLIC_API_BASE_URL` is correct
   - Ensure FastAPI backend is running
   - Check CORS configuration on backend

2. **Build Errors**
   - Run `npm run type-check` to identify TypeScript errors
   - Ensure all dependencies are installed
   - Check for missing environment variables

3. **Deployment Issues**
   - Verify environment variables are set in Vercel
   - Check build logs in Vercel dashboard
   - Ensure all required files are committed

### Development Tips

- Use browser dev tools to inspect network requests
- Check console for error messages
- Verify API responses in Network tab
- Use React DevTools for component debugging

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the troubleshooting section above
- Review the FastAPI backend documentation

## 🔄 Version History

- **v1.0.0** - Initial release with workflow management and builder
- **v1.1.0** - Added loading states and error handling
- **v1.2.0** - Enhanced UI with responsive design

---

**Happy coding! 🚀**