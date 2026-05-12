# Premium URL Shortener with Analytics

A full-stack, production-ready URL shortener built with Next.js, MongoDB, and Vanilla CSS. Features include rate limiting, custom aliases, click tracking, and a premium dark mode UI.

## Features
- **Short URL Generation:** Create collision-safe short URLs.
- **Custom Aliases:** Allow users to define their own short codes.
- **Analytics Dashboard:** Track total clicks, unique visitors, recent activity, and referrers.
- **Rate Limiting:** Built-in IP-based token bucket rate limiting to prevent abuse.
- **Clean UI:** Responsive, fast, and sleek dark mode design using pure Vanilla CSS.

## Getting Started

### Prerequisites
- Node.js 18+ installed
- MongoDB database (local or cloud like MongoDB Atlas)

### Local Development

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables**
   Create a `.env.local` file in the root directory (you can copy from `.env.example`):
   ```env
   MONGODB_URI=mongodb://127.0.0.1:27017/url-shortener
   ```

3. **Start the Development Server**
   ```bash
   npm run dev
   ```

4. **Open the App**
   Visit `http://localhost:3000` to start shortening URLs!

## Deployment to Vercel

This application is fully optimized for Vercel deployment.

1. Push your code to a GitHub repository.
2. Go to [Vercel](https://vercel.com/) and create a new project.
3. Import your GitHub repository.
4. Set the `MONGODB_URI` environment variable in the Vercel project settings to your production MongoDB Atlas connection string.
5. Deploy!

Vercel will automatically detect that this is a Next.js App Router project and configure the build settings.

## Architecture & Design
- **Next.js (App Router):** Fast, SEO-friendly framework for both frontend and backend APIs.
- **MongoDB + Mongoose:** Flexible and scalable NoSQL database with strict schema validation.
- **Vanilla CSS Modules:** Lightweight, fast, and component-scoped styling. No bloated tailwind classes.
