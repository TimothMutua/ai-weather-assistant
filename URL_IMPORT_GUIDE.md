# 🚀 AI Weather Assistant - Import from URL Guide

## 📥 One-Click Import URL

Since I cannot create a live GitHub URL without access to your GitHub account, here's how you can set this up:

### Option 1: Upload to GitHub Gist (Recommended)

1. **Go to GitHub Gist:** https://gist.github.com
2. **Create a new Gist:**
   - **Filename:** `ai-weather-assistant.json`
   - **Content:** Copy the entire content from `complete-weather-assistant.json`
   - Make it **Public**
   - Click **"Create public gist"**

3. **Get Raw URL:**
   - Click **"Raw"** button in your gist
   - Copy the URL (it will look like: `https://gist.githubusercontent.com/[username]/[id]/raw/[hash]/ai-weather-assistant.json`)

4. **Import to n8n:**
   - Go to n8n: https://app.n8n.cloud/dashboard
   - Click **"+ Add Workflow"** → **"Import from URL"**
   - Paste your Raw GitHub Gist URL
   - Click **"Import"**

### Option 2: Direct Copy-Paste

1. **Copy the workflow:**
   - Open `complete-weather-assistant.json`
   - Copy all content (Ctrl+A, Ctrl+C)

2. **Import to n8n:**
   - Go to n8n: https://app.n8n.cloud/dashboard
   - Click **"+ Add Workflow"** → **"Import from clipboard"**
   - Paste the content
   - Click **"Import"**

## ⚙️ Quick Setup (Required)

### 1. Get OpenWeather API Key
- Sign up at: https://openweathermap.org/api
- Go to API Keys section
- Copy your API key

### 2. Configure the Workflow
In the **"Initialize User Data & Locations"** node:
- Replace `'YOUR_OPENWEATHER_API_KEY'` with your actual API key
- Update coordinates to your actual locations:
  ```javascript
  // Example: Update these coordinates
  lat: 40.7128,  // Your home latitude
  lon: -74.0060, // Your home longitude
  ```

### 3. Set up Email Credentials
In n8n Settings → Credentials:
- **Type:** SMTP
- **Host:** smtp.gmail.com
- **Port:** 587
- **Security:** STARTTLS
- **Username:** Your email address
- **Password:** Your Gmail app password

### 4. Test the Workflow
- Click **"Test workflow"** button
- Check that email is sent to: **qualityexpertwriter@gmail.com**

## 🎯 What This Workflow Does

### Daily Automation (6 AM)
1. ✅ **Analyzes your location patterns** (home, office, gym)
2. ✅ **Fetches weather for each location**
3. ✅ **Generates AI clothing recommendations**
4. ✅ **Sends beautiful HTML email**

### Email Sample
```
🌤️ Your Weather-Smart Outfit Guide
Monday, September 30th, 2025

🏠 HOME (6:00-9:00): 55°F, 20% rain
👕 Clothing Recommendations:
• Base Layer: Long sleeve shirt, Jeans or trousers
• Outerwear: Light sweater or cardigan

🏢 OFFICE (9:00-17:00): 70°F, 60% rain
👕 Clothing Recommendations:
• Accessories: Umbrella (recommended)
• Special: Business appropriate attire, Extra layer for AC

💡 Today's Insights:
• Temperature varies by 15°F today - dress in layers!

Have a wonderful day! 🌈
- Your AI Weather Assistant
```

## 🔧 Customization Options

### Update Your Locations
In the **"Initialize User Data & Locations"** node, modify:

```javascript
weekday: [
  {
    name: "Home",
    lat: YOUR_HOME_LAT,
    lon: YOUR_HOME_LON,
    timeRange: "6:00-9:00"
  },
  {
    name: "Office",
    lat: YOUR_OFFICE_LAT,
    lon: YOUR_OFFICE_LON,
    timeRange: "9:00-17:00"
  }
  // Add more locations as needed
]
```

### Adjust User Preferences
```javascript
const userConfig = {
  email: 'qualityexpertwriter@gmail.com',
  timezone: 'America/New_York',
  temperatureSensitivity: 'normal', // 'cold', 'normal', 'warm'
  workFromHome: false,
  gymFrequency: 'medium'
};
```

## 🎉 Success!

Once imported and configured:
- The workflow runs **automatically every day at 6 AM**
- Sends personalized weather and clothing recommendations
- Email goes to: **qualityexpertwriter@gmail.com**
- Click **"Execute Workflow"** to test immediately

## 🆘 Troubleshooting

- **No email received:** Check spam folder, verify SMTP credentials
- **Weather errors:** Ensure OpenWeather API key is correct
- **Location issues:** Verify latitude/longitude coordinates

**Dashboard Link:** https://app.n8n.cloud/dashboard