# ngrok Setup Guide - Share Your Resume Builder

**Date**: November 18, 2025, 8:28 PM IST  
**Status**: ✅ COMPLETE GUIDE

---

## 📋 What is ngrok?

**ngrok** creates a secure tunnel from a public URL to your local server.

**Benefits**:
- ✅ Share your resume builder with others
- ✅ Access from any device (phone, tablet)
- ✅ Test on different networks
- ✅ Demo to clients/recruiters
- ✅ No deployment needed

---

## 🚀 Quick Start

### Step 1: Install ngrok

**On Mac** (using Homebrew):
```bash
brew install ngrok/ngrok/ngrok
```

**On Mac/Linux** (manual):
```bash
# Download
curl -s https://ngrok-agent.s3.amazonaws.com/ngrok.asc | \
  sudo tee /etc/apt/trusted.gpg.d/ngrok.asc >/dev/null && \
  echo "deb https://ngrok-agent.s3.amazonaws.com buster main" | \
  sudo tee /etc/apt/sources.list.d/ngrok.list && \
  sudo apt update && sudo apt install ngrok

# Or download directly
wget https://bin.equinox.io/c/bNyj1mQVY4c/ngrok-v3-stable-darwin-amd64.zip
unzip ngrok-v3-stable-darwin-amd64.zip
sudo mv ngrok /usr/local/bin/
```

**On Windows**:
```bash
# Download from: https://ngrok.com/download
# Extract and add to PATH
```

**Verify Installation**:
```bash
ngrok version
# Should show: ngrok version 3.x.x
```

---

### Step 2: Sign Up (Free)

1. Go to: https://dashboard.ngrok.com/signup
2. Sign up (free account)
3. Get your authtoken
4. Copy the token

---

### Step 3: Configure ngrok

```bash
# Add your authtoken (one-time setup)
ngrok config add-authtoken YOUR_AUTH_TOKEN_HERE

# Example:
# ngrok config add-authtoken 2abc123def456ghi789jkl
```

---

### Step 4: Start Your Server

```bash
# Terminal 1: Start local server
cd /Users/ujjwal.kumarbhuwania1@onetrust.com/test-project
python3 -m http.server 8000
```

---

### Step 5: Start ngrok

```bash
# Terminal 2: Start ngrok tunnel
ngrok http 8000
```

---

### Step 6: Get Your Public URL

**ngrok will display**:
```
ngrok

Session Status                online
Account                       Your Name (Plan: Free)
Version                       3.5.0
Region                        United States (us)
Latency                       -
Web Interface                 http://127.0.0.1:4040
Forwarding                    https://abc123def.ngrok-free.app -> http://localhost:8000

Connections                   ttl     opn     rt1     rt5     p50     p90
                              0       0       0.00    0.00    0.00    0.00
```

**Your public URL**: `https://abc123def.ngrok-free.app`

---

## 🎯 Using Your Public URL

### Share with Others

```bash
# Send this URL to anyone:
https://abc123def.ngrok-free.app

# They can:
- Open in any browser
- Use on any device
- Access from anywhere
- No installation needed
```

### Access from Phone

```bash
1. Open phone browser
2. Go to: https://abc123def.ngrok-free.app
3. Use resume builder on phone!
```

### Access from Another Computer

```bash
1. Open any browser
2. Go to: https://abc123def.ngrok-free.app
3. Full access to resume builder
```

---

## 📝 Complete Workflow

### Daily Usage

```bash
# Terminal 1: Start server
cd ~/test-project
source venv/bin/activate
python3 -m http.server 8000

# Terminal 2: Start ngrok
ngrok http 8000

# Copy the https URL (e.g., https://abc123.ngrok-free.app)
# Share with others or use on other devices

# When done:
# Ctrl+C in both terminals
```

---

## 🔧 Advanced Configuration

### Custom Subdomain (Paid Plan)

```bash
ngrok http 8000 --subdomain=my-resume-builder
# URL: https://my-resume-builder.ngrok.io
```

### Custom Domain (Paid Plan)

```bash
ngrok http 8000 --hostname=resume.yourdomain.com
```

### Basic Auth (Add Password)

```bash
ngrok http 8000 --basic-auth="username:password"
# Visitors need username/password to access
```

### Regional Server

```bash
# Use server closer to you
ngrok http 8000 --region=us  # United States
ngrok http 8000 --region=eu  # Europe
ngrok http 8000 --region=ap  # Asia Pacific
ngrok http 8000 --region=au  # Australia
ngrok http 8000 --region=sa  # South America
ngrok http 8000 --region=jp  # Japan
ngrok http 8000 --region=in  # India
```

---

## 🛠️ Automation Scripts

### Script 1: Start Everything

Create `start-ngrok.sh`:

```bash
#!/bin/bash

echo "🚀 Starting Resume Builder with ngrok..."
echo ""

# Navigate to project
cd /Users/ujjwal.kumarbhuwania1@onetrust.com/test-project

# Activate virtual environment
source venv/bin/activate

# Start server in background
echo "📡 Starting local server on port 8000..."
python3 -m http.server 8000 > /dev/null 2>&1 &
SERVER_PID=$!
echo "✅ Server started (PID: $SERVER_PID)"

# Wait for server to start
sleep 2

# Start ngrok
echo ""
echo "🌐 Starting ngrok tunnel..."
echo ""
ngrok http 8000

# Cleanup on exit
kill $SERVER_PID
deactivate
```

**Make executable**:
```bash
chmod +x start-ngrok.sh
```

**Run**:
```bash
./start-ngrok.sh
```

---

### Script 2: Start with Custom Region

Create `start-ngrok-india.sh`:

```bash
#!/bin/bash

cd /Users/ujjwal.kumarbhuwania1@onetrust.com/test-project
source venv/bin/activate
python3 -m http.server 8000 > /dev/null 2>&1 &
SERVER_PID=$!
sleep 2
echo "🇮🇳 Starting ngrok with India region..."
ngrok http 8000 --region=in
kill $SERVER_PID
deactivate
```

---

## 📊 ngrok Web Interface

### Monitor Traffic

**Open**: http://127.0.0.1:4040

**Features**:
- See all requests
- Inspect request/response
- Replay requests
- View status codes
- Monitor performance

---

## 🔒 Security Considerations

### Free Plan Limitations

- ✅ HTTPS encryption
- ✅ Random URL each time
- ⚠️ URL changes when restarted
- ⚠️ No custom domain
- ⚠️ Session timeout after 2 hours

### Best Practices

1. **Don't share sensitive data** - This is a demo app
2. **Use strong passwords** - If using basic auth
3. **Monitor access** - Check ngrok web interface
4. **Stop when done** - Don't leave running
5. **Use paid plan** - For production use

---

## 💡 Use Cases

### 1. Demo to Recruiter

```bash
# Start ngrok
ngrok http 8000

# Send URL to recruiter
"Check out my resume builder: https://abc123.ngrok-free.app"

# They can:
- See your project live
- Test all features
- View on any device
```

### 2. Test on Mobile

```bash
# Start ngrok
ngrok http 8000

# Open URL on phone
# Test mobile responsiveness
# Check touch interactions
```

### 3. Share with Team

```bash
# Start ngrok
ngrok http 8000

# Share URL with team
# Everyone can access
# Collaborate in real-time
```

### 4. Client Presentation

```bash
# Start ngrok with auth
ngrok http 8000 --basic-auth="client:demo123"

# Share URL and credentials
# Professional presentation
# Secure access
```

---

## 🧪 Testing

### Test 1: Local Access

```bash
# Start server and ngrok
# Open: http://localhost:8000
# Should work ✅
```

### Test 2: Public Access

```bash
# Copy ngrok URL
# Open in incognito/private window
# Should work ✅
```

### Test 3: Mobile Access

```bash
# Copy ngrok URL
# Open on phone browser
# Should work ✅
```

### Test 4: Different Network

```bash
# Copy ngrok URL
# Open on different WiFi/mobile data
# Should work ✅
```

---

## 🐛 Troubleshooting

### Issue 1: ngrok not found

```bash
# Check installation
which ngrok

# If not found, install:
brew install ngrok/ngrok/ngrok
```

### Issue 2: Authtoken error

```bash
# Add authtoken again
ngrok config add-authtoken YOUR_TOKEN

# Verify config
cat ~/.ngrok2/ngrok.yml
```

### Issue 3: Port already in use

```bash
# Find process using port 8000
lsof -i :8000

# Kill it
kill -9 <PID>

# Or use different port
python3 -m http.server 8001
ngrok http 8001
```

### Issue 4: Tunnel not working

```bash
# Check ngrok status
curl http://127.0.0.1:4040/api/tunnels

# Restart ngrok
# Ctrl+C and start again
```

### Issue 5: Session expired

```bash
# Free plan: 2 hour limit
# Solution: Restart ngrok
# Or: Upgrade to paid plan
```

---

## 📦 ngrok Plans

### Free Plan

- ✅ HTTPS tunnels
- ✅ Random URLs
- ✅ 1 online ngrok process
- ✅ 40 connections/minute
- ⚠️ 2 hour session limit

### Personal Plan ($8/month)

- ✅ Everything in Free
- ✅ Custom subdomains
- ✅ 3 online processes
- ✅ No session limits
- ✅ 120 connections/minute

### Pro Plan ($20/month)

- ✅ Everything in Personal
- ✅ Custom domains
- ✅ IP whitelisting
- ✅ More processes
- ✅ More connections

**For this project, Free plan is sufficient!**

---

## ✅ Quick Reference

### Start Server + ngrok

```bash
# Terminal 1
cd ~/test-project
python3 -m http.server 8000

# Terminal 2
ngrok http 8000
```

### Common Commands

```bash
# Start ngrok
ngrok http 8000

# With region
ngrok http 8000 --region=in

# With auth
ngrok http 8000 --basic-auth="user:pass"

# Check version
ngrok version

# View config
ngrok config check

# View help
ngrok http --help
```

---

## 🎯 Summary

**What ngrok does**:
- ✅ Creates public URL for your local server
- ✅ Enables sharing with anyone
- ✅ Works on any device/network
- ✅ Secure HTTPS connection
- ✅ Easy to use

**How to use**:
1. Install ngrok
2. Add authtoken
3. Start local server
4. Start ngrok
5. Share public URL
6. Done! ✅

**Cost**: Free for basic use

---

## 🚀 Try It Now

```bash
# 1. Install ngrok
brew install ngrok/ngrok/ngrok

# 2. Sign up and get token
# Visit: https://dashboard.ngrok.com/signup

# 3. Add token
ngrok config add-authtoken YOUR_TOKEN

# 4. Start server
cd ~/test-project
python3 -m http.server 8000

# 5. Start ngrok (in new terminal)
ngrok http 8000

# 6. Copy the https URL
# Example: https://abc123.ngrok-free.app

# 7. Share with anyone!
```

---

**Your resume builder is now accessible from anywhere in the world!** 🌍

**Documentation**: [NGROK_SETUP.md](NGROK_SETUP.md)
