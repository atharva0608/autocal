#!/bin/bash

# AutoCal Website ngrok Setup Script
echo "🚀 Starting AutoCal Website with ngrok..."

# Check if ngrok is installed
if ! command -v ngrok &> /dev/null; then
    echo "❌ ngrok is not installed. Please install it first:"
    echo "   brew install ngrok"
    exit 1
fi

# Check if development server is running
if ! curl -s http://localhost:3000 > /dev/null; then
    echo "⚠️  Development server is not running on port 3000"
    echo "   Starting development server..."
    npm run dev &
    sleep 5
fi

# Kill any existing ngrok processes
pkill ngrok 2>/dev/null || true

# Start ngrok
echo "🌐 Starting ngrok tunnel..."
ngrok http 3000

echo "✅ ngrok tunnel started!"
echo "📱 Your website is now accessible via the ngrok URL above"
echo "🔗 Share this URL with others to access your website from anywhere"
